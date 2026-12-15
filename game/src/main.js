// Twin Nooks boot: wires the state, painters, input and sound together and
// runs the clock. Open game/index.html in a browser and play — no build step.

import { createGame, startLevel, guess, useHint, remainingCount, formatTime, elapsedSeconds } from './game.js';
import { grabElements, buildPanels, drawMarks, updateHud, setMessage, shakePanel, showStartOverlay, showCompleteOverlay, hideOverlay, element } from './render.js';
import { attachPanelInput, attachKeyboard } from './input.js';
import { playFound, playMiss, playHint, playWin, setSoundEnabled, soundEnabled } from './sound.js';
import { stageShot, shotNameFromUrl } from './shots.js';

const game = createGame();
grabElements();

let hintTimer = null;
let missTimer = null;

function refresh(message, kind) {
  drawMarks(game);
  updateHud(game);
  if (message !== undefined) setMessage(message, kind);
}

function beginLevel(index) {
  startLevel(game, index);
  const svgs = buildPanels(game);
  attachPanelInput(svgs, handleGuess);
  hideOverlay();
  refresh(`Level ${index + 1}: ${game.level.name}. ${game.level.differences.length} differences are hiding — good hunting!`);
}

function handleGuess(x, y, side) {
  const result = guess(game, x, y, side);
  if (result.kind === 'found') {
    playFound();
    const left = remainingCount(game);
    if (game.complete) {
      refresh(`Found it — ${result.difference.label}. That was the last one!`, 'good');
      playWin();
      showCompleteOverlay(game, {
        onNext: () => beginLevel(game.levelIndex + 1),
        onReplay: () => beginLevel(game.levelIndex),
        onMenu: () => openMenu(),
      });
    } else {
      refresh(`Found it — ${result.difference.label}! ${left} to go.`, 'good');
    }
  } else if (result.kind === 'miss') {
    playMiss();
    shakePanel(side);
    refresh('Not there — that spot matches. +5 seconds.', 'bad');
    clearTimeout(missTimer);
    missTimer = setTimeout(() => {
      game.lastMiss = null;
      drawMarks(game);
    }, 900);
  } else if (result.kind === 'already') {
    refresh('You already found that one — keep hunting!', '');
  }
}

function handleHint() {
  const pick = useHint(game);
  if (!pick) {
    if (game.playing && game.hintsLeft <= 0) refresh('No hints left this level — trust your eyes!', 'bad');
    return;
  }
  playHint();
  refresh('Hint: watch the pulsing ring — a difference hides inside it.', '');
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => {
    game.hintId = null;
    drawMarks(game);
  }, 2600);
}

function openMenu() {
  game.playing = false;
  showStartOverlay(game, (index) => beginLevel(index));
  updateHud(game);
}

function toggleSound() {
  const on = setSoundEnabled(!soundEnabled());
  const btn = element('sound-btn');
  btn.textContent = on ? 'Sound on' : 'Sound off';
  btn.setAttribute('aria-pressed', String(on));
  if (on) playHint();
}

element('hint-btn').addEventListener('click', handleHint);
element('restart-btn').addEventListener('click', () => beginLevel(game.levelIndex));
element('sound-btn').addEventListener('click', toggleSound);
element('menu-btn').addEventListener('click', openMenu);

attachKeyboard(game, {
  onGuess: handleGuess,
  onCursorMove: () => drawMarks(game),
  onHint: handleHint,
  onRestart: () => beginLevel(game.levelIndex),
  onSound: toggleSound,
  onNext: () => {
    if (game.complete && game.levelIndex < 2) beginLevel(game.levelIndex + 1);
  },
  onPickLevel: (index) => {
    if (index < game.unlocked) beginLevel(index);
  },
});

// The clock: HUD only, four times a second. Frozen scenes (screenshots, the
// complete screen) keep their staged time because elapsedSeconds honours it.
setInterval(() => {
  if (game.playing) updateHud(game);
}, 250);

// Boot: a ?shot= scene for screenshots, otherwise the start menu over level 1.
const shot = shotNameFromUrl();
if (shot) {
  const mode = stageShot(shot, game);
  const svgs = buildPanels(game);
  attachPanelInput(svgs, handleGuess);
  if (mode === 'start') {
    showStartOverlay(game, (index) => beginLevel(index));
    refresh('Pick a level to begin the hunt.');
  } else if (mode === 'complete') {
    refresh(`Finished in ${formatTime(elapsedSeconds(game))} — every difference found!`, 'good');
    showCompleteOverlay(game, {
      onNext: () => beginLevel(game.levelIndex + 1),
      onReplay: () => beginLevel(game.levelIndex),
      onMenu: () => openMenu(),
    });
  } else if (shot === 'garden') {
    refresh('Four found in the garden — five more hide among the flowers.');
  } else if (shot === 'studio') {
    refresh('The studio hides ten small changes. Three found — a hint ring pulses on the brush jar.');
  } else {
    refresh('Four found, four still hiding. Can you spot the rest?');
  }
} else {
  startLevel(game, 0);
  game.playing = false;
  const svgs = buildPanels(game);
  attachPanelInput(svgs, handleGuess);
  showStartOverlay(game, (index) => beginLevel(index));
  refresh('Pick a level to begin the hunt.');
}
