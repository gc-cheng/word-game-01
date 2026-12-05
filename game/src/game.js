// Rhyme & Reason — the rules and the state of one run.
//
// The twist: every answer becomes the next riddle. The game shows a target
// word and a letter. Type a word that rhymes with the target AND starts with
// the letter. Get it right and your word becomes the next target, the chain
// grows, and the clock gains a few seconds. Get it wrong and the clock loses
// time. When the clock runs out, the run is over.
//
// This file holds no DOM and no input: it is the rules only, so the same code
// runs the game a person plays and the scenes the screenshots stage.

import { FAMILIES, familyOf, isKnownWord, validStartLetters } from './words.js';

export const START_SECONDS = 25;
export const MAX_SECONDS = 30;
export const BONUS_SECONDS = 4;
export const WRONG_POINTS = 5;
export const WRONG_SECONDS = 2;
export const SKIP_POINTS = 15;
export const MAX_SKIPS = 3;
export const MAX_TYPED = 8;

/** A small seeded random generator, so one seed always plays the same run. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh game: title screen, no run yet. */
export function createGame(seed) {
  return {
    seed,
    rng: mulberry32(seed),
    screen: 'title',
    target: '',
    letter: '',
    typed: '',
    score: 0,
    chain: 0,
    bestChain: 0,
    wordsPlayed: 0,
    longestWord: '',
    skipsLeft: MAX_SKIPS,
    timeLeft: START_SECONDS,
    feedback: { kind: 'info', text: 'Type a word that rhymes and starts with the letter shown.' },
    chainWords: [],
    overReason: '',
  };
}

/** Pick a new target word and its required starting letter. */
export function drawTarget(state) {
  const family = FAMILIES[Math.floor(state.rng() * FAMILIES.length)];
  const word = family.words[Math.floor(state.rng() * family.words.length)];
  const letters = validStartLetters(word);
  state.target = word;
  state.letter = letters[Math.floor(state.rng() * letters.length)];
  state.typed = '';
}

/** Start (or restart) a run: fresh score, fresh clock, first riddle. */
export function startRun(state) {
  state.screen = 'play';
  state.score = 0;
  state.chain = 0;
  state.bestChain = 0;
  state.wordsPlayed = 0;
  state.longestWord = '';
  state.skipsLeft = MAX_SKIPS;
  state.timeLeft = START_SECONDS;
  state.chainWords = [];
  state.overReason = '';
  state.feedback = { kind: 'info', text: 'Type a word that rhymes and starts with the letter shown.' };
  drawTarget(state);
}

/** Add a typed letter, at most MAX_TYPED of them. */
export function typeLetter(state, ch) {
  if (state.screen !== 'play') return;
  if (state.typed.length < MAX_TYPED && ch >= 'a' && ch <= 'z') state.typed += ch;
}

/** Take the last typed letter back. */
export function backspace(state) {
  if (state.screen !== 'play') return;
  state.typed = state.typed.slice(0, -1);
}

/** Clear the typed word. */
export function clearTyped(state) {
  if (state.screen !== 'play') return;
  state.typed = '';
}

function endRun(state, reason) {
  state.screen = 'over';
  state.overReason = reason;
  state.typed = '';
}

/**
 * Judge the typed word. Returns 'correct', 'same', 'unknown', 'no-rhyme' or
 * 'wrong-letter', and updates the score, the chain, the clock and the riddle.
 */
export function submitAnswer(state) {
  if (state.screen !== 'play') return 'idle';
  const word = state.typed.trim().toLowerCase();
  if (word.length === 0) {
    state.feedback = { kind: 'info', text: 'Type a word first, then press Enter.' };
    return 'empty';
  }
  const wrong = (reason, text) => {
    state.score = Math.max(0, state.score - WRONG_POINTS);
    state.timeLeft -= WRONG_SECONDS;
    state.typed = '';
    state.feedback = { kind: 'bad', text };
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endRun(state, 'time');
    }
    return reason;
  };
  if (word === state.target) {
    return wrong('same', `“${word.toUpperCase()}” is the word itself — rhyme it with a different word!`);
  }
  if (!isKnownWord(word)) {
    return wrong('unknown', `“${word.toUpperCase()}” is not in this game's word book — try a word we know.`);
  }
  if (familyOf(word) !== familyOf(state.target)) {
    return wrong('no-rhyme', `“${word.toUpperCase()}” does not rhyme with ${state.target.toUpperCase()}.`);
  }
  if (word[0] !== state.letter) {
    return wrong('wrong-letter', `“${word.toUpperCase()}” rhymes, but it must start with “${state.letter.toUpperCase()}”.`);
  }
  // Correct: the answer becomes the next riddle and the chain grows.
  state.chain += 1;
  state.bestChain = Math.max(state.bestChain, state.chain);
  state.wordsPlayed += 1;
  if (word.length > state.longestWord.length) state.longestWord = word;
  state.score += word.length * 10 + (state.chain - 1) * 5;
  state.timeLeft = Math.min(MAX_SECONDS, state.timeLeft + BONUS_SECONDS);
  state.chainWords.push(word);
  const gained = word.length * 10 + (state.chain - 1) * 5;
  state.feedback = {
    kind: 'good',
    text: `“${word.toUpperCase()}” — yes! +${gained} points, and it becomes the next riddle.`,
  };
  drawTarget(state);
  return 'correct';
}

/** Skip this riddle: a fresh target, the chain back to zero, three per run. */
export function skipTarget(state) {
  if (state.screen !== 'play' || state.skipsLeft <= 0) return false;
  state.skipsLeft -= 1;
  state.chain = 0;
  state.score = Math.max(0, state.score - SKIP_POINTS);
  state.feedback = { kind: 'info', text: 'Skipped — a fresh riddle, but the chain is back to zero.' };
  drawTarget(state);
  return true;
}

/** Move the clock forward by dt seconds; the run ends when it hits zero. */
export function tick(state, dt) {
  if (state.screen !== 'play') return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    endRun(state, 'time');
  }
}

/** The first valid answer for the current riddle, or '' when there is none. */
export function firstValidAnswer(state) {
  const family = familyOf(state.target);
  if (family === -1) return '';
  for (const word of FAMILIES[family].words) {
    if (word !== state.target && word[0] === state.letter) return word;
  }
  return '';
}
