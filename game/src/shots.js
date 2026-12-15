// Screenshot staging behind ?shot=cover|start|studio|complete. Each scene is a
// real game state reached by the game's own rules (finds applied through the
// same bookkeeping as clicks), with the clock frozen so frames are stable.

import { startLevel } from './game.js';

function applyFinds(game, ids, seconds, score, misclicks, hintsLeft) {
  ids.forEach((id, i) => game.found.set(id, i + 1));
  game.frozenSeconds = seconds;
  game.score = score;
  game.misclicks = misclicks;
  game.hintsLeft = hintsLeft;
  game.hintsUsed = 3 - hintsLeft;
  game.streak = Math.min(3, ids.length);
  game.bestStreak = game.streak;
  game.playing = true;
  game.complete = false;
}

/**
 * Put `game` into the named screenshot scene.
 * Returns 'start' when the start overlay should show, 'complete' for the
 * level-complete overlay, and 'play' for a plain mid-game frame.
 */
export function stageShot(name, game) {
  if (name === 'start') {
    startLevel(game, 0);
    game.playing = false;
    game.frozenSeconds = 0;
    return 'start';
  }
  if (name === 'garden') {
    startLevel(game, 1);
    applyFinds(game, ['sun-cloud', 'butterfly-colour', 'blanket-pattern', 'watering-can'], 63, 460, 1, 3);
    return 'play';
  }
  if (name === 'studio') {
    startLevel(game, 2);
    applyFinds(game, ['painting-stars', 'lamp-glow', 'mug-handle'], 96, 340, 2, 2);
    game.hintId = 'brush-count';
    return 'play';
  }
  if (name === 'complete') {
    startLevel(game, 0);
    applyFinds(game, game.level.differences.map((d) => d.id), 72, 905, 1, 2);
    game.complete = true;
    game.playing = false;
    game.unlocked = 3;
    return 'complete';
  }
  // cover: level 1 mid-hunt, four rings placed, four still hiding.
  startLevel(game, 0);
  applyFinds(game, ['clock-time', 'fruit-count', 'cat-bow', 'picture-sun'], 47, 445, 1, 3);
  return 'play';
}

export function shotNameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  return ['cover', 'start', 'garden', 'studio', 'complete'].includes(shot) ? shot : null;
}
