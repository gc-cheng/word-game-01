// Rhyme & Reason — keyboard and mouse.
//
// One physical keyboard and one on-screen keyboard drive the same moves:
// letters type, Enter submits, Backspace takes a letter back, Escape clears
// the typed word. Buttons do the rest. Nothing here touches the rules.

import { backspace, clearTyped, skipTarget, startRun, submitAnswer, tick, typeLetter } from './game.js';
import { buildKeyboard, render, renderClock } from './render.js';

/**
 * Wire every control to a live game. `state` is the game from game.js;
 * `after` runs after each move (a full repaint). The clock runs on its own
 * timer and repaints only itself, so the page never flickers.
 */
export function bindInput(state, after) {
  const $ = (id) => document.getElementById(id);
  let clockTimer = null;

  const stopClock = () => {
    if (clockTimer !== null) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
  const startClock = () => {
    stopClock();
    let last = Date.now();
    clockTimer = setInterval(() => {
      const now = Date.now();
      tick(state, (now - last) / 1000);
      last = now;
      if (state.screen === 'play') {
        renderClock(state);
      } else {
        stopClock();
        after();
      }
    }, 100);
  };

  const begin = () => {
    startRun(state);
    startClock();
    after();
  };

  buildKeyboard($('keyboard'), (key) => {
    if (state.screen !== 'play') return;
    if (key === 'enter') submitAnswer(state);
    else if (key === 'back') backspace(state);
    else typeLetter(state, key);
    after();
  });

  document.addEventListener('keydown', (event) => {
    if (!$('help-overlay').hidden) {
      if (event.key === 'Escape') $('help-overlay').hidden = true;
      return;
    }
    if (state.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      begin();
      return;
    }
    if (state.screen === 'over' && event.key === 'Enter') {
      begin();
      return;
    }
    if (state.screen !== 'play') return;
    if (/^[a-zA-Z]$/.test(event.key)) {
      typeLetter(state, event.key.toLowerCase());
      after();
    } else if (event.key === 'Enter') {
      submitAnswer(state);
      after();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      backspace(state);
      after();
    } else if (event.key === 'Escape') {
      clearTyped(state);
      after();
    }
  });

  $('btn-start').addEventListener('click', begin);
  $('btn-again').addEventListener('click', begin);
  $('btn-restart-play').addEventListener('click', begin);
  $('btn-submit').addEventListener('click', () => {
    if (state.screen !== 'play') return;
    submitAnswer(state);
    after();
  });
  $('btn-skip').addEventListener('click', () => {
    if (state.screen !== 'play') return;
    skipTarget(state);
    after();
  });
  $('btn-help').addEventListener('click', () => {
    $('help-overlay').hidden = false;
  });
  $('btn-close-help').addEventListener('click', () => {
    $('help-overlay').hidden = true;
  });
  $('help-overlay').addEventListener('click', (event) => {
    if (event.target === $('help-overlay')) $('help-overlay').hidden = true;
  });
}
