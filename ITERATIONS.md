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

## Round 7 — Living archipelago + drift bottles (2026-12-25, ≈15 min)
- Audit first, from the screenshots: title/village already read well;
  the weakest link was open-world aliveness and exploration depth —
  large flat empty sea, islands as static dioramas, nothing to do
  between deliveries, volcano/shrine/home sparse at walk zoom.
  Gemini was NOT consulted this round (the cloud browser was
  read-only / not signed in, two attempts stalled before login);
  direction came from this audit alone. Recorded honestly, not
  dressed up as a consultation.
- Optional exploration: 15 drift bottles hidden across the fog,
  each with a lore scrap, glass-clink sfx, spark burst, compass
  glint when near, tally pill under the compass, quest-log and
  settlement rows, save/load persistence; every five earns ★,
  the last earns ★+2. First-bottle glint toast teaches it.
  Bottle positions were verified against the island shape math —
  three first picks sat on land under the island art and one in
  the collision dead zone; all moved to verified open water.
- Sea life: three dolphin pods arcing on circuits, drifting cloud
  shadows, kelp beds in the shallows, dusk sun-glitter, far
  horizon islets, foreground fog wisps, fireflies / ember motes /
  ghost wisps at dusk and night.
- Island life: eight named critters (Miso and Biscuit the cats,
  Pecky and Dumpling the chickens, Suzu the shrine fox, Onsen
  the soaking monkey, Pinchy and Sideways the crabs) wandering
  their islands, each greetable with E; signposts naming every
  island; laundry lines, garden plots, beehives, a village well,
  koi pond, ema plaque rack, bamboo, lava channel pool with
  crust islands, obsidian shards, treasure dig, barrels and
  bones; meadow/ash patches, beach shells and starfish,
  stepping-stone paths to the beacons; volcano rock facets, ash
  streaks and a crater smoke plume; house flower boxes; fruit
  dots and scalloped shade on canopies.
- Feel: head-on coast contact now slides tangentially instead of
  sticking; click-to-sail veers around coasts (verified Beacon ->
  Shrine and Shrine -> Ember by click alone; a click straight
  across an island can still beach — click around, as before);
  sail upgrades are visible (bigger sail, stripe at Lv2, brass
  trim at Lv3); the title boat sails a lazy circuit (verified
  open water — the first ellipse crossed Gullhaven's centre);
  HUD shrinks on short screens.
- Verification: sim 30/30, no console errors; extra headless
  checks for bottle collection / 5-bottle star / reset (4/4);
  keyboard-steered route QA moored at Gullhaven, Sakura Shrine,
  Ember Springs and Wreckwater; panels eyeballed (quest — fixed
  the bottles line hiding under Back — how, settlement, pause,
  dialogue, reply, upgrades, album); close-ups of every island
  at walk zoom plus daytime, dawn, night and phone-landscape;
  submission payload assembled via main.ts (dossier 884 KB).
  Headless frame time is CPU-bound here (R6 ≈83 ms median, R7
  ≈100 ms in software rendering); static sea points are now
  pre-filtered and cloud shadows use a pre-baked sprite.
- Screenshot reviewed: yes, all 4 final shots (1280×720,
  116–148 KiB, under the 256 KiB cap) plus the panel/close-up
  captures above, before and after fixes.
