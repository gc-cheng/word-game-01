// Rhyme & Reason — the boot.
//
// A normal visit opens the title screen and waits for the player. A visit
// with ?shot=start|play|end stages one frozen scene instead (the screenshots
// are taken this way): the clock never runs, so the frame is stable.

import { createGame } from './game.js';
import { bindInput } from './input.js';
import { buildKeyboard, render } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number.parseInt(params.get('seed') ?? '1', 10) || 1;

if (shot) {
  const state = stageShot(shot, seed);
  // The staged scene is frozen (the clock never runs), but the on-screen
  // keyboard is part of the play screen, so build it — inert here — so the
  // screenshot shows the game the player actually gets.
  buildKeyboard(document.getElementById('keyboard'), () => {});
  render(state);
} else {
  const state = createGame((Date.now() % 2147483647) | 0);
  bindInput(state, () => render(state));
  render(state);
}
