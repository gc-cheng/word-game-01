// Rhyme & Reason — everything the player sees.
//
// The page holds three screens (title, play, over) plus a help overlay.
// This file only paints state onto them: it never changes the rules, and it
// never reads the keyboard. One render call after every move keeps the page
// in step with the game.

import { MAX_SECONDS, MAX_SKIPS, MAX_TYPED } from './game.js';

const KEY_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

/** Build the on-screen keyboard once; `onKey` gets 'a'..'z', 'enter' or 'back'. */
export function buildKeyboard(container, onKey) {
  container.innerHTML = '';
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'key-row';
    for (const ch of row) {
      const key = document.createElement('button');
      key.type = 'button';
      key.className = 'key';
      key.textContent = ch.toUpperCase();
      key.addEventListener('click', () => onKey(ch));
      rowEl.appendChild(key);
    }
    if (row === 'zxcvbnm') {
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'key wide';
      back.textContent = '⌫';
      back.setAttribute('aria-label', 'Backspace');
      back.addEventListener('click', () => onKey('back'));
      rowEl.appendChild(back);
      const enter = document.createElement('button');
      enter.type = 'button';
      enter.className = 'key wide enter';
      enter.textContent = '⏎';
      enter.setAttribute('aria-label', 'Submit');
      enter.addEventListener('click', () => onKey('enter'));
      rowEl.appendChild(enter);
    }
    container.appendChild(rowEl);
  }
}

/** Paint the whole page from the game state. */
export function render(state) {
  const $ = (id) => document.getElementById(id);
  $('screen-title').hidden = state.screen !== 'title';
  $('screen-play').hidden = state.screen !== 'play';
  $('screen-over').hidden = state.screen !== 'over';

  if (state.screen === 'title') {
    const best = readBest();
    $('best-line').textContent = best.score > 0
      ? `Your best so far: ${best.score} points, longest chain ${best.chain}.`
      : 'No run yet — the first chain is yours to start.';
    return;
  }

  if (state.screen === 'play') {
    $('hud-score').textContent = state.score;
    $('hud-chain').textContent = state.chain;
    $('hud-skips').textContent = `${state.skipsLeft} left`;
    renderClock(state);
    $('target-word').textContent = state.target.toUpperCase();
    $('letter-badge').textContent = state.letter.toUpperCase();
    renderTyped(state);
    renderChain(state);
    const feedback = $('feedback');
    feedback.textContent = state.feedback.text;
    feedback.className = `feedback ${state.feedback.kind}`;
    $('btn-skip').disabled = state.skipsLeft <= 0;
    $('btn-skip').textContent = state.skipsLeft > 0 ? `Skip (${state.skipsLeft})` : 'No skips left';
    return;
  }

  // Game over.
  $('final-score').textContent = state.score;
  $('final-chain').textContent = state.bestChain;
  $('final-words').textContent = state.wordsPlayed;
  $('final-longest').textContent = state.longestWord
    ? state.longestWord.toUpperCase()
    : '—';
  const list = $('over-chain-list');
  list.innerHTML = '';
  if (state.chainWords.length === 0) {
    list.textContent = 'No chain this time — the first riddle went unanswered.';
  } else {
    for (let i = 0; i < state.chainWords.length; i += 1) {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'chain-arrow';
        arrow.textContent = '→';
        list.appendChild(arrow);
      }
      const word = document.createElement('span');
      word.className = 'chain-word';
      word.textContent = state.chainWords[i].toUpperCase();
      list.appendChild(word);
    }
  }
  saveBest(state);
}

/** Repaint only the clock (called ten times a second while playing). */
export function renderClock(state) {
  const $ = (id) => document.getElementById(id);
  const seconds = Math.max(0, state.timeLeft);
  $('hud-time-text').textContent = `${seconds.toFixed(1)}s`;
  const fill = $('hud-time-fill');
  fill.style.width = `${(seconds / MAX_SECONDS) * 100}%`;
  fill.classList.toggle('low', seconds <= 8);
}

function renderTyped(state) {
  const box = document.getElementById('typed-tiles');
  box.innerHTML = '';
  for (let i = 0; i < MAX_TYPED; i += 1) {
    const tile = document.createElement('span');
    tile.className = 'tile';
    if (i < state.typed.length) {
      tile.textContent = state.typed[i].toUpperCase();
      tile.classList.add('filled');
    } else if (i === state.typed.length) {
      tile.classList.add('cursor');
    }
    box.appendChild(tile);
  }
}

function renderChain(state) {
  const ribbon = document.getElementById('chain-ribbon');
  ribbon.innerHTML = '';
  const shown = state.chainWords.slice(-6);
  if (shown.length === 0) {
    ribbon.textContent = 'Your chain starts here — the first answer joins the ribbon.';
    ribbon.classList.add('empty');
    return;
  }
  ribbon.classList.remove('empty');
  for (let i = 0; i < shown.length; i += 1) {
    if (i > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'chain-arrow';
      arrow.textContent = '→';
      ribbon.appendChild(arrow);
    }
    const word = document.createElement('span');
    word.className = 'chain-word';
    if (i === shown.length - 1) word.classList.add('latest');
    word.textContent = shown[i].toUpperCase();
    ribbon.appendChild(word);
  }
}

function readBest() {
  try {
    const raw = localStorage.getItem('rhyme-and-reason-best');
    if (!raw) return { score: 0, chain: 0 };
    const parsed = JSON.parse(raw);
    return { score: parsed.score | 0, chain: parsed.chain | 0 };
  } catch {
    return { score: 0, chain: 0 };
  }
}

function saveBest(state) {
  try {
    const best = readBest();
    const next = {
      score: Math.max(best.score, state.score),
      chain: Math.max(best.chain, state.bestChain),
    };
    localStorage.setItem('rhyme-and-reason-best', JSON.stringify(next));
  } catch {
    // No storage (a file opened straight from disk, for example): the game
    // plays the same, it just forgets the best run.
  }
}
