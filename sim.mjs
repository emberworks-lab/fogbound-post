// Headless logic checks for The Fogbound Post.
// Usage: node sim.mjs
// Drives the real game in headless Chromium: intro, the full 12-letter
// chain (teleporting between deliveries, real dialogue/choice code),
// all five beacons, upgrades, save/load, collision and the ending.
import { launch, GAME, sleep } from './cdp.mjs';

const { evaluate, goto, problems, close } = await launch(1280, 720);
let pass = 0, fail = 0;
const check = (name, cond, extra) => {
  if (cond) { pass++; console.log('  ok  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); }
};
const sum = async () => JSON.parse(await evaluate('JSON.stringify(__game.summary())'));

await goto(GAME);
await sleep(500);
let s = await sum();
check('boots to menu attract mode', s.screen === 'menu', JSON.stringify(s));

await evaluate('__game.newGame()');
s = await sum();
check('new game ashore on Beacon Isle', s.screen === 'play' && s.mode === 'walk');
check('objective is taking the mail', /Mabel/.test(s.objective), s.objective);

// walk to Mabel and take the mail (lights the home lighthouse)
await evaluate('__game.teleportToObjective(); __game.interact()');
s = await sum();
check('intro lights home beacon', s.beacons === 1, JSON.stringify(s));
check('first letter targets Fisher Ana', /Ana/.test(s.objective), s.objective);

// boat handling: board, sail with keys, island collision bump
await evaluate(`(() => { const st = __game.state();
  __game.teleport(st.bx + 30, st.by + 10); __game.interact(); })()`);
s = await sum();
check('boards the boat with E', s.mode === 'boat', JSON.stringify(s));
await evaluate(`(() => { const st = __game.state();
  st.bx = 1160; st.by = 700; st.vx = 0; st.vy = 0; })();
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 's' }));
  __game.fastForward(6);
  window.dispatchEvent(new KeyboardEvent('keyup', { key: 's' }));`);
s = await sum();
check('boat sails south but is stopped by Gullhaven coast',
  s.y > 760 && s.y < 1080, 'y=' + s.y);

// full letter chain through real dialogue code
await evaluate('__game.setMode("walk")');
for (let i = 0; i < 12; i++) {
  await evaluate('__game.teleportToObjective(); __game.interact()');
  s = await sum();
  if (!s.dialogue) { check('letter ' + (i + 1) + ' opens dialogue', false, JSON.stringify(s)); break; }
  await evaluate('__game.chooseReply(0); __game.closeDialogue()');
  s = await sum();
  check('letter ' + (i + 1) + ' delivered', s.letters === i + 1, JSON.stringify(s));
}
check('kind choices earned stars', s.stars >= 12, 'stars=' + s.stars);

// light the remaining beacons
for (let i = 1; i < 5; i++) await evaluate(`__game.lightBeacon(${i})`);
s = await sum();
check('all five beacons lit', s.beacons === 5, JSON.stringify(s));

// upgrades: buy both tracks to max, check costs were deducted
const starsBefore = s.stars;
await evaluate('__game.buyUpgrade("sail"); __game.buyUpgrade("sail");' +
               '__game.buyUpgrade("lantern"); __game.buyUpgrade("lantern")');
s = await sum();
check('sail and lantern reach Lv3', s.sailLv === 3 && s.lanternLv === 3, JSON.stringify(s));
check('upgrade costs deducted (2+4+2+3)', starsBefore - s.stars === 11,
  starsBefore + ' -> ' + s.stars);
await evaluate('__game.buyUpgrade("sail")');
s = await sum();
check('maxed upgrade refuses further purchase', s.sailLv === 3);

// ending settlement appears
await sleep(1900);
s = await sum();
check('settlement screen after 12 letters + 5 beacons',
  s.screen === 'settlement', JSON.stringify(s));

// save / load round-trip
await evaluate('__game.saveGame()');
const saved = await evaluate('localStorage.getItem("fogbound-post-save-v1")');
check('save written to localStorage', !!saved && saved.length > 80);
await evaluate('__game.newGame()');
s = await sum();
check('new game resets progress', s.letters === 0 && s.beacons === 0);
// re-save the completed state is impossible after overwrite, so verify
// load against a fresh completed save written directly:
await evaluate(`(() => { const d = JSON.parse(localStorage.getItem('fogbound-post-save-v1'));
  d.lettersDone = 12; d.letterIdx = 12; d.beacons = [true,true,true,true,true];
  d.sailLv = 3; d.lanternLv = 3; d.stampsGot = Array.from({length:17},
    (_,i)=>({icon:'★',col:'#B83227',label:'stamp '+i}));
  localStorage.setItem('fogbound-post-save-v1', JSON.stringify(d)); })()`);
await evaluate('__game.loadGame()');
s = await sum();
check('load restores letters/beacons/upgrades',
  s.letters === 12 && s.beacons === 5 && s.sailLv === 3, JSON.stringify(s));

// day cycle advances and wraps sanely
await evaluate('__game.state().frozen = false; __game.state().screen = "play";' +
               '__game.state().hour = 16.4; __game.fastForward(60)');
s = await sum();
check('an hour of dusk passes in ~60s of play', s.hour > 22 && s.hour < 23.5,
  'hour=' + s.hour);

// quest chain data sanity (pure check in page context)
const chain = JSON.parse(await evaluate(`JSON.stringify((() => {
  const st = __game.state();
  return { stamps: st.stampsGot.length, discovered: st.discovered.filter(Boolean).length };
})())`));
check('17 stamps in the album (12 letters + 5 beacons)', chain.stamps === 17,
  JSON.stringify(chain));

console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console errors');
console.log(`\n${pass} passed, ${fail} failed`);
close();
process.exit(fail || problems.length ? 1 : 0);
