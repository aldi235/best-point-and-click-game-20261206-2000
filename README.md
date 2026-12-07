# Vesper Tide

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/aldi235/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/aldi235/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original painted point-and-click adventure. The Great Tide Clock stopped
at 11:47, the quay is flooding, and keeper Maren is counting on apprentice
Wren — who must find clock oil in a locked drawer, trade a ticking pocket
watch to Biscuit the cat for the stolen star gear, set the hands to 11:47,
and pull the bell rope before the tide turns. Maren remembers what you
asked, promised, or said rudely.

## How to play

Serve `game/` with any static HTTP server and open `game/index.html` in
desktop Chrome. No network needed; all art and sound are generated in code.

- Click a labelled hotspot to walk there and use it; click the floor to walk.
- LOOK / USE / TALK verbs (keys L, U, T), click an inventory item then a
  hotspot to use it there.
- Dialogue choices by click or keys 1–4. H = hint, M = mute, A/D or arrows
  to walk, Space = use what's near, R = play again after the ending.

## Layout

- `game/index.html` — page shell; `game/src/` splits the game by job:
  `scene-paint.js` (painted workshop), `characters.js` (Wren, Maren,
  Biscuit), `hotspots.js`, `dialogue.js` (NPC memory), `puzzles.js`
  (story chain), `state.js`, `ui.js` (dialogue + inventory strip),
  `input.js`, `audio.js` (WebAudio synthesis), `main.js` (boot/loop).
- `main.ts` hands the entry in: copies `game/` and `screenshots/` to
  `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`.
- `screenshots/` — four real renders of the game (`?shot=` states).

MIT licensed; see `LICENSE`.
