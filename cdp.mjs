// Minimal headless-Chromium driver (CDP over built-in WebSocket), no deps.
// Used by shoot.mjs and sim.mjs for The Fogbound Post.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const CANDIDATES = [
  process.env.CHROME,
  process.env.HOME + '/.cache/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-linux64/chrome-headless-shell',
  '/opt/meta-chromium/chrome',
].filter(Boolean);
export const CHROME = CANDIDATES.find(p => existsSync(p));
export const GAME = 'file://' + join(here, 'game', 'index.html');
export const sleep = ms => new Promise(r => setTimeout(r, ms));

export async function launch(width = 1280, height = 720) {
  if (!CHROME) throw new Error('no chromium found (set CHROME)');
  const chrome = spawn(CHROME, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--window-size=' + width + ',' + height, '--remote-debugging-port=0',
    '--user-data-dir=/tmp/fogbound-post-chrome-profile', 'about:blank',
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  const wsUrl = await new Promise((resolve, reject) => {
    let buf = '';
    chrome.stderr.on('data', d => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) resolve(m[1]);
    });
    chrome.on('exit', () => reject(new Error('chrome exited: ' + buf.slice(-300))));
    setTimeout(() => reject(new Error('no DevTools line: ' + buf.slice(-300))), 20000);
  });
  const host = new URL(wsUrl).host;
  const targets = await (await fetch(`http://${host}/json/list`)).json();
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let nextId = 1;
  const pending = new Map();
  const problems = [];
  ws.addEventListener('message', evt => {
    const msg = JSON.parse(evt.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    if (msg.method === 'Runtime.exceptionThrown')
      problems.push('exception: ' + (msg.params.exceptionDetails?.exception?.description ||
        msg.params.exceptionDetails?.text));
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error')
      problems.push('console: ' + msg.params.args.map(a => a.value ?? a.description ?? '').join(' '));
  });
  const send = (method, params = {}) => new Promise(resolve => {
    const id = nextId++;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride',
    { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  const evaluate = async expression => {
    const { result } = await send('Runtime.evaluate',
      { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails)
      throw new Error('evaluate failed: ' +
        (result.exceptionDetails.exception?.description || result.exceptionDetails.text));
    return result.result.value;
  };
  const goto = async url => { await send('Page.navigate', { url }); await sleep(700); };
  return { chrome, ws, send, evaluate, goto, problems,
           close() { try { ws.close(); } catch {} chrome.kill(); } };
}
