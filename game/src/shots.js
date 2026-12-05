// Rhyme & Reason — the scenes behind ?shot=start|play|end.
//
// Screenshots are real frames of the game, staged by playing it for real:
// an autopilot answers riddles through the same submitAnswer the player
// uses, from the same seeded run, so the same seed always gives the same
// frame. No scene is drawn by hand.
//
//   ?shot=start — the title screen, rules and all.
//   ?shot=play  — four answers into a chain, a word half typed, clock at 18s.
//   ?shot=end   — a six-answer chain that ran out of time, final score shown.

import { createGame, firstValidAnswer, startRun, submitAnswer, tick, typeLetter } from './game.js';

/** Play one correct answer through the real rules, then return it. */
function answerOnce(state) {
  const answer = firstValidAnswer(state);
  if (answer === '') return false;
  for (const ch of answer) typeLetter(state, ch);
  return submitAnswer(state) === 'correct';
}

/**
 * Build the state for a named scene and return it (plus the screen to show).
 * Any other name is the title screen.
 */
export function stageShot(name, seed) {
  const state = createGame(seed);
  if (name === 'play') {
    startRun(state);
    let played = 0;
    while (played < 4 && answerOnce(state)) played += 1;
    // A word half typed, so the tiles show the player's next move.
    const next = firstValidAnswer(state);
    if (next.length >= 2) {
      typeLetter(state, next[0]);
      typeLetter(state, next[1]);
    }
    state.timeLeft = 18.4;
    // The feedback line is the one the fourth answer earned; the two typed
    // letters only show the player's next move.
    return state;
  }
  if (name === 'end') {
    startRun(state);
    let played = 0;
    while (played < 6 && answerOnce(state)) played += 1;
    state.timeLeft = 0.05;
    tick(state, 0.1);
    return state;
  }
  return state;
}
