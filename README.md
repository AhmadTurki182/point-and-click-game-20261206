# Warung Lentera — Best Point and Click Game

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/AhmadTurki182/point-and-click-game-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/AhmadTurki182/point-and-click-game-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point and click game that runs offline in a desktop
browser from static files. Built for the make.fun bounty
**best-point-and-click-game-20261206-2000** ("Make the best point and click
game").

## The game

A roadside coffee warung on a quiet Indonesian night. The paper lanterns are
dark, the old radio is silent, and Pak Darno — the warung's owner for thirty
years — is waiting behind the counter. Somewhere in his locked drawer lies a
letter that has waited years to be read.

You arrive with a coin and a lighter in your bag. What the night becomes is
up to you.

- **A painted scene, drawn in code** — night sky, moon, rooftops, a wet
  road, fireflies, and Pak Darno himself. No borrowed image anywhere.
- **Three hotspots that look usable** — the paper lantern, the coffee pot,
  and the old radio — plus Pak Darno and his locked drawer to talk to and
  open.
- **A dialogue line in every moment** — Pak Darno remembers what you did:
  he never thanks you twice for the same coffee.
- **An inventory strip with two objects** — a coin and a lighter at first,
  then hot coffee, then a drawer key as the story moves.
- **A puzzle solved from the story, not by combining everything** — light
  the lantern, buy a coffee, give it to Pak Darno, take his key, open the
  drawer, read the letter.

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with
`node serve.ts` and open http://localhost:8080). Click the glowing hotspots.
Click an item in your bag to pick it up, then click a place in the warung to
use it there. Keyboard: `1`–`4` pick items, `Esc` puts an item down,
`R` restarts after the ending.

The old radio plays an original tune made with the Web Audio API — no audio
file is loaded, and the game makes no network request at all.

## Layout

- `game/index.html` — the page: canvas, hotspot buttons, dialogue box,
  inventory strip, ending letter.
- `game/style.css` — the stage layout, hotspot glow, dialogue and inventory.
- `game/src/main.js` — bootstrap: wiring, animation loop, keyboard.
- `game/src/scene.js` — the painted night scene, all drawn with canvas.
- `game/src/state.js` — the single source of truth for one play-through.
- `game/src/dialogue.js` — every line anyone says; the NPC remembers.
- `game/src/puzzle.js` — what every click does; the puzzle chain.
- `game/src/audio.js` — every sound, made with the Web Audio API.
- `game/src/shots.js` — the `?shot=` scenes for the screenshots.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with `vendor/makefun-game.ts`.
- `screenshots/` — four real renders of the game's own code in a browser.

## Entry

This repository is an entry for the make.fun competition
`best-point-and-click-game-20261206-2000`. The game is original: its idea,
art, sounds and names are all its own.
