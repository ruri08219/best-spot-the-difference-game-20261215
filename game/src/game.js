// Twin Nooks rules and state: levels, finds, misclicks, hints, the clock and
// the score. Rendering lives in render.js; this file only decides what happens.

import { LEVELS, levelByIndex } from './levels.js';

export const WRONG_PENALTY_SECONDS = 5;
export const HINTS_PER_LEVEL = 3;
export const POINTS_PER_FIND = 100;
export const STREAK_BONUS = 15;
export const MISS_COST = 25;
export const HINT_COST = 50;

export function createGame() {
  return {
    levelIndex: 0,
    level: LEVELS[0],
    found: new Map(), // difference id -> find order (1-based)
    misclicks: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintsUsed: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    startedAt: null,
    frozenSeconds: null, // set for screenshot staging and level-complete
    penaltySeconds: 0,
    playing: false,
    complete: false,
    hintId: null,
    lastMiss: null, // {x, y, side, at}
    cursor: { x: 320, y: 220, side: 'left', visible: false },
    unlocked: 1, // levels the player may pick from the menu
  };
}

export function startLevel(game, index, now = performance.now()) {
  game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  game.level = levelByIndex(game.levelIndex);
  game.found = new Map();
  game.misclicks = 0;
  game.hintsLeft = HINTS_PER_LEVEL;
  game.hintsUsed = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.startedAt = now;
  game.frozenSeconds = null;
  game.penaltySeconds = 0;
  game.playing = true;
  game.complete = false;
  game.hintId = null;
  game.lastMiss = null;
  game.cursor.visible = false;
  return game;
}

export function elapsedSeconds(game, now = performance.now()) {
  if (game.frozenSeconds !== null) return game.frozenSeconds;
  if (game.startedAt === null) return 0;
  return Math.max(0, (now - game.startedAt) / 1000) + game.penaltySeconds;
}

export function remainingCount(game) {
  return game.level.differences.length - game.found.size;
}

/** The nearest unfound difference within reach of (x, y), or null. */
export function differenceAt(game, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of game.level.differences) {
    if (game.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}

/**
 * One guess at scene point (x, y) on either picture.
 * Returns { kind: 'found'|'miss'|'already'|'idle', difference? }.
 */
export function guess(game, x, y, side, now = performance.now()) {
  if (!game.playing || game.complete) return { kind: 'idle' };
  for (const d of game.level.differences) {
    if (game.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r) {
      return { kind: 'already', difference: d };
    }
  }
  const hit = differenceAt(game, x, y);
  if (hit) {
    game.found.set(hit.id, game.found.size + 1);
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.score += POINTS_PER_FIND + (game.streak - 1) * STREAK_BONUS;
    if (game.hintId === hit.id) game.hintId = null;
    if (game.found.size === game.level.differences.length) {
      game.complete = true;
      game.playing = false;
      game.frozenSeconds = elapsedSeconds(game, now);
      game.unlocked = Math.max(game.unlocked, Math.min(LEVELS.length, game.levelIndex + 2));
    }
    return { kind: 'found', difference: hit };
  }
  game.misclicks += 1;
  game.streak = 0;
  game.penaltySeconds += WRONG_PENALTY_SECONDS;
  game.score = Math.max(0, game.score - MISS_COST);
  game.lastMiss = { x, y, side, at: now };
  return { kind: 'miss' };
}

/** Spend a hint on a random unfound difference. Returns it, or null. */
export function useHint(game, random = Math.random) {
  if (!game.playing || game.complete || game.hintsLeft <= 0) return null;
  const open = game.level.differences.filter((d) => !game.found.has(d.id));
  if (open.length === 0) return null;
  const pick = open[Math.floor(random() * open.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintId = pick.id;
  return pick;
}

export function accuracy(game) {
  const tries = game.found.size + game.misclicks;
  return tries === 0 ? 1 : game.found.size / tries;
}

/** 1-3 stars: speed against par, accuracy, and hints spent all count. */
export function starRating(game) {
  const time = elapsedSeconds(game);
  const acc = accuracy(game);
  let stars = 1;
  if (time <= game.level.parSeconds * 1.6 && acc >= 0.6) stars = 2;
  if (time <= game.level.parSeconds && acc >= 0.8 && game.hintsUsed <= 1) stars = 3;
  return stars;
}

export function formatTime(seconds) {
  const total = Math.floor(seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
