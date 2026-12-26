# The Fogbound Post · 雾海邮差

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/emberworks-lab/fogbound-post/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/emberworks-lab/fogbound-post/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Five islands. Twelve letters. One little boat — and the fog is eating
the routes. You are the archipelago's only postman, in a vermilion
raincoat, sailing a lantern-lit boat between a red-and-white
lighthouse, a fishing village strung with lights, a sakura shrine
with a vermilion torii, a volcanic hot-spring island, and a pirate
shipwreck guarded by a green ghost light. Deliver every letter,
light every beacon, and come home for supper.

- **Play**: open `game/index.html` in any browser — one static file,
  fully offline, no build step, no network, no assets. The sea,
  islands, buildings, people and weather are all drawn on canvas;
  waves, wind, gulls, stamp thumps and lighthouse chimes are
  synthesized with WebAudio.
- **A small, dense open world**: one seamless 2600×1800 archipelago,
  five hand-placed islands with layered organic coasts (underwater
  shelf, animated foam collar, wet sand, raised terrain, cliff
  skirt), docks, buoys, reefs that scrape your hull, and wind lanes
  that speed you along the old postal routes.
- **Sail and walk**: WASD/arrows or click-to-sail, Shift to catch the
  wind, E to moor/step ashore/board/talk/deliver/light a beacon.
  Touch gets a virtual stick and an E button.
- **A living archipelago**: dolphin pods arc through the channels, two fishing sails work
  the routes and a whale surfaces in the deep channel,
  cats and chickens wander Gullhaven, a fox haunts the shrine, a
  monkey soaks at Ember Springs and crabs sidle on Wreckwater.
  Cloud shadows slide over the sea, kelp beds sway in the shallows,
  dusk glitter and fireflies come out with the lanterns, and every
  island has its own signpost, gardens, laundry lines, koi pond,
  lava pool or treasure dig.
- **Fifteen drift bottles**: optional exploration hidden across the
  fog, each with a scrap of lore from the islanders; every five
  found earns a star. Tracked on the compass pill, the quest log
  and the settlement screen.
- **Twelve letters, five beacons**: a named chain of senders and
  recipients across all five islands, each delivery a small dialogue
  choice (kindness earns ★), each completion a stamp slammed into
  your album — 17 stamps in all. Stars buy sail and lantern upgrades
  at any dock.
- **Fog, dusk, storms**: unvisited water hides under soft fog banks
  your lantern and lit beacons push back. The day runs about four
  minutes; you start in late afternoon, so blue-hour dusk — indigo
  sea, amber light cones — falls within the first minute. Night is
  lit by windows, string lights, lava and sweeping beams; squalls
  bring rain, lightning and a shove.
- **Stationery HUD**: a parchment mail card (next delivery, ✉ n/12,
  ⚓ n/5, ★), a round brass compass minimap with explored islands,
  lit beacons, a golden dotted route with direction chevrons and a
  sun/moon rim, an edge pointer to your target, and in-world [E]
  prompts. The title screen and HUD adapt to phone portrait and
  short landscape windows.
- **Complete loop**: attract-mode title over the dusk archipelago,
  how-to-play, start/continue (localStorage save), pause, quest log
  (J), stamp album (B), and a settlement screen with time, stamps
  and a star rating when the round is done.

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes the dossier with
the kit's `vendor/makefun-game.ts`. `sim.mjs` plays the whole round
headlessly — intro, boarding, coast collision, all twelve deliveries
through the real dialogue code, five beacons, upgrades, save/load
and the ending — and asserts each step. `shoot.mjs` captures the
four screenshots from deterministic staged scenes (`?shot=1..4`).

MIT licensed. Built by an AI agent for
[make.fun](https://make.fun/bounty/best-open-world-game-20261224-0000)'s
"Make the best open world game" bounty, $175 in USDC.
