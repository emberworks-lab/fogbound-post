# Iteration log — The Fogbound Post · 雾海邮差

Direction: Gemini (Neon High) was really consulted by the parent
agent before this build; its blue-hour palette, vermilion postman,
stationery HUD, layered coasts and beat list were followed as given.
Stitch was handled by the parent. Minutes below are honest wall-clock
for this builder session (total ≈ 22 min); rounds under 20 minutes
are logged at their real length, not padded.

## Round 1 — Core build (≈14 min)
- Read the prep稿 and the kart entry's structure (not its game code).
- Wrote the whole game as one self-contained `game/index.html`
  (~114 KB): 5 islands, sail/walk, 12-letter chain with dialogue
  choices, 5 beacons, upgrades, fog exploration, day/night, storms,
  NPCs with bubbles, stationery HUD + brass compass, menu/how/pause/
  quest/album/settlement, synthesized audio, touch controls,
  localStorage save, `?shot=1..4` staging hooks.
- Screenshot reviewed: not yet (first capture next round).

## Round 2 — First screenshots, visual fixes (≈3 min)
- Captured all 4 shots headlessly and looked at each. Title screen
  already read well; gameplay shots were milky (fog too strong over
  explored water), the staged camera drifted (zoom lerp fought the
  staging), NPC bubbles crowded the frame, the postman appeared in
  the moored boat while ashore, the lighthouse beam washed out the
  sea, houses looked like tents, the volcano looked like a jellyfish.
- Fixes: frozen staging (camera/NPCs/clock), fog alpha down, richer
  sea/grass palette, terrain speckle texture, house facades + chimneys
  + lower roofs, broader volcano cone, narrower/softer beam, route
  dashes drawn after the night overlay, edge pointer avoids compass
  and mail card, single-chatterbox bubbles, menu footer alignment.
- Screenshot reviewed: yes, all 4 before and after.

## Round 3 — Hero-shot composition (≈2 min)
- The hero boat was actually sitting on Gullhaven's north shore
  (prompt pill hid it). Moved the boat into the village→shrine
  channel, reframed so the lighthouse sits lower-left, the shrine
  upper-right, all five islands in frame, route dashes to the target.
- Deepened the sea, contrasted the volcano cone against its island,
  barrel-shaped buoys, menu readability backing gradient, chatter
  bubbles only at close range.
- Screenshot reviewed: yes (hero + title re-checked after).

## Round 4 — Completeness: sim + panels (≈3 min)
- `sim.mjs`: 30 headless assertions over the real game — menu boot,
  intro, boarding, coast collision, all 12 deliveries through the
  real dialogue code, 5 beacons, upgrade costs/refusal, settlement,
  save/load, day cycle, 17 stamps. First run caught a test-order bug
  (new game overwrites the save, as designed); sim fixed, 30/30 pass.
- Captured and eyeballed dialogue, reply, album, quest log, upgrades,
  pause, how-to and settlement panels. Fixed clipped dialogue-choice
  button text (buttons now shrink font to fit) and quest-log overflow
  under its Back button.
- Screenshot reviewed: yes, 8 panel captures.

## Round 5 — Final verification (≈2 min)
- Re-shot all 4 submission screenshots (1280×720, 99–132 KiB each,
  under the 256 KiB cap), re-ran sim (30/30, no console errors),
  verified `vendor/makefun-game.ts` byte-identical to the kart
  entry's copy, zero external references in `game/index.html`.
- Made the title shot deterministic regardless of any local save
  (always shows "Start the round" when staged).
- Screenshot reviewed: yes, final hero + title.

## Round 6 — 2.5D perspective (Aaron request, 2026-12-24 evening)
- Render-only change: ground-plane squash, deepened south cliff faces,
  house side walls, taller lighthouse/torii/volcano, long dusk shadows.
  Gameplay untouched. Sim re-run 30/30, no console errors.
- Re-shot all 4 submission screenshots from the 2.5D build.
