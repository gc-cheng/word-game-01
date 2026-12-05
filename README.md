# Rhyme &amp; Reason — the rhyme-chain word game

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/gc-cheng/word-game-01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/gc-cheng/word-game-01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game a person can actually play. The game shows a word
and a letter. Type a word that **rhymes with it and starts with that letter** —
and your answer becomes the next riddle. The chain grows, the clock gains a few
seconds, and the points grow with it. When the clock runs out, the run is over.

The twist: you never pick the next word — your own answers choose it. A short
chain is easy; a long chain is a tightrope, because every answer has to rhyme
*and* start with the letter you are given. The word list holds 832 words in 83
rhyme families, written by hand for this game, with words that have two
pronunciations left out so a rhyme is never a judgement call.

## Run it

Serve `game/` with any static server and open `index.html` in desktop Chrome —
no install, no network, no build step:

```sh
python3 -m http.server --directory game 8000
# open http://localhost:8000
```

Or open `game/index.html` straight from disk. Keyboard and mouse both work:
type letters, Enter to submit, Backspace to take a letter back, Escape to
clear; the on-screen keys work with the mouse. Skip (3 per run) trades 15
points and your chain for a fresh riddle. A wrong answer costs 5 points and 2
seconds. A correct answer earns 10 points per letter plus 5 per link already
in the chain, and adds 4 seconds to the clock (capped at 30).

## Layout

- `game/index.html` — the page shell: title, play and game-over screens.
- `game/styles.css` — the paper-and-ink look (no web fonts, no images).
- `game/src/words.js` — the 832-word rhyme list: 83 families, lookups.
- `game/src/game.js` — the rules and the state of one run (no DOM, no input).
- `game/src/render.js` — everything the player sees, painted from the state.
- `game/src/input.js` — keyboard and mouse: letters, Enter, Backspace, buttons.
- `game/src/shots.js` — the scenes behind `?shot=start|play|end`, staged by
  playing the real rules from a fixed seed, for the screenshots.
- `game/src/main.js` — the boot: a normal visit plays; `?shot=` stages a scene.
- `screenshots/` — three real renders of the game: the title screen with the
  rules, a chain four answers in with a word half typed, and a finished run.
- `main.ts` — the hand-in: copies `game/` and `screenshots/` to `/output` and
  writes `/output/dossier.json` with the vendored make.fun library.
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the kit.

## Screenshots

The three screenshots are real renders of this code in a browser, taken with
`?shot=start|play|end&seed=1` at 1280×800:

- `1-start.png` — the title screen: the rules, the twist, the controls.
- `2-play.png` — a chain four answers in, a word half typed, the clock at 18s.
- `3-end.png` — a six-answer chain that ran out of time, final score shown.
