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

## Round 8 — First-frame readability + responsive panels (2026-12-26)
- Audit from the R2 screenshots (232/6,357): the hero boat and
  postman were small in frame, the golden route dashes were thin,
  and the title-screen boat sat hidden behind Gullhaven. Gemini
  was not consulted this round; direction came from Aaron's
  first-frame brief (bigger boat/postman, brighter lighthouse
  route, title button wording).
- Hero readability: hull scaled 1.3x, mast/sail 1.22x, postman
  1.1x at the tiller and 1.16x ashore, larger bow lantern, warm
  halo behind the boat, stronger wake. Route redrawn as three
  layers of dotted gold (dark halo, bright gold, cream core)
  with direction chevrons, a bigger pulsing target ring and
  envelope; the compass route, target envelope and player arrow
  grew to match, as did the off-screen edge pointer. Lighthouse
  beam lengthened and brightened; beacon glows lifted.
- Title: primary button now reads "Set sail — 12 letters"
  (continue: "Continue delivering", how: "How to sail &
  deliver"), buttons widened, and the attract boat stages in
  the open channel where it can be seen. Enter on the menu now
  continues a save instead of starting over; B opens the album.
- Responsive fixes found by shooting 393x852, 844x390, 800x600
  and 1920x1080: title stacks its buttons in one column on
  narrow screens and compresses on short ones (stamp album was
  off-screen in portrait, subtitle under the buttons in
  landscape); mail card shrinks on narrow screens; how-to,
  quest log, album, pause, settlement, dialogue and upgrades
  panels all fit phone portrait and landscape now (several
  overflowed or overlapped before).
- Verification: sim 30/30, no console errors; keyboard sailing,
  click-to-sail, walking, bottle collection, menu Enter/B keys
  exercised headlessly; day and night route readability checked;
  dialogue/upgrades/quest/album/pause/settlement eyeballed at
  desktop and phone sizes; kit check 16 passed / 0 failed with
  the existing transcript bundle. Software-render frame time
  stayed ~100 ms median in headless Chromium (same as Round 7;
  real GPUs are far faster).
- Screenshot reviewed: yes, all 4 final shots plus the panel
  and viewport captures above, before and after fixes.
- Follow-up from the intro capture: the postman spawned directly
  behind Mabel's prompt; spawn moved to open grass west of the
  post office so player, route chevrons and Mabel all read in
  the first frame. Dossier rebuilt via main.ts: 913,946 bytes,
  under the 1,572,864 cap.
- Time: about 21 minutes of editing and verification this round
  (09:51-10:12 HKT), Gemini not consulted.

## Round 9 — Final-round repair + living sea (2026-12-26)
- Diagnosis from the R3 screenshots (963/6,876 after Round 8, vs
  232/6,357 in R2): the Round 8 first-frame enlargement overshot —
  boat/postman read oversized against houses and NPCs, the route
  dots looked like a pearl necklace, and the delivery stamp disc
  (148px, text cropped to "OGBOUND POS") covered the village in
  shot 2. Pairwise variance may also have played a part; the
  visible regressions were reverted either way. Gemini was not
  consulted this round.
- Reverted halfway: hull 1.3x->1.14x, sail 1.22x->1.08x, postman
  1.1/1.16x->1.0/1.05x, softer boat halo; route dots finer
  (13/9/3.6px -> 10/6.5/2.6px), target ring and envelope smaller;
  stamp disc 74->56px radius, moved up/right, label reads
  "FOG POST" uncropped, staging shows it settled not mid-slam;
  title buttons 272->248px with a stronger subtitle backing;
  hero boat staged in open channel water, storm shot staged
  earlier (21:03) so the volcano reads. Round 8's responsive
  panel fixes kept.
- Panel audit at 1280x720, 800x600, 393x852, 844x390 and
  1920x1080 found and fixed: upgrades Close button overlapping
  the upgrade buttons; pause panel clipping its last button;
  quest log overflowing short landscape windows (now two
  columns) and crowding its Back button at 800x600; album
  staging showing 0 stamps after a delivery.
- Living sea: two ambient fishing sails work the channels
  (lanterns lit at dusk) and a whale surfaces and spouts in the
  deep channel; house windows gain a warm halo at dusk, roofs
  get tile seams, and the volcano's yellow lava core — floating
  27px below the crater — is back inside it.
- Verification: sim 30/30, no console errors; dialogue, quest,
  album, pause, how-to, upgrades and settlement panels eyeballed
  at desktop, phone portrait/landscape and 800x600; intro,
  wreck-island and daytime captures checked; kit check
  16 passed / 0 failed with the existing transcript bundle;
  zero external references. All 4 final screenshots eyeballed
  (117-148 KiB, under the 256 KiB cap).
