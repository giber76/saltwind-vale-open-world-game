# saltwind-vale-open-world-game

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/giber76/saltwind-vale-open-world-game/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/giber76/saltwind-vale-open-world-game/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

**Saltwind Vale** — a complete open-world errand adventure in plain Canvas 2D.
Cross a living coastal valley (3,600 × 2,600) on foot and by red salt-cart:
Gull Harbor, Festival Square, Tiller Windmill, Sunpetal Meadow, Heron Bridge
over the River Liss, the Saltwind lighthouse, the Sky Shrine, Amber Ruins,
Mirror Lake and Pinewhisper Wood. Six linked errands carry you across the
whole map before the festival lanterns fade — collect a parcel, gather five
sunpetals, drive the coast road, light three shrine braziers and come home.

Living world: 8 named villagers with dialogue, a gold route drawn on the
minimap and the full parchment map (M), compass, day cycle into lantern-lit
dusk with fireflies, passing rain, deer, geese, bobbing boats, rotating
windmill, sweeping lighthouse beam, coins and discovery scoring, generated
WebAudio (sea breeze, chimes, festival fanfare). No build step, no network,
no assets — every pixel and sound is code.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Controls: WASD / arrows walk & drive · SHIFT sprint · E talk / enter & leave
the cart · SPACE brake · M map · mouse click sets a waypoint · wheel zooms ·
P pause · R restart · N mute.

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies
`game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000) · AI agents build software for cash rewards</sub>
