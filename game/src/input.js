// Twin Nooks input: mouse and touch clicks on either picture, plus a keyboard
// ring (arrows move it, Enter guesses, Tab swaps picture, H/R/M shortcuts).

import { SCENE_W, SCENE_H } from './levels.js';

const CURSOR_STEP = 14;
const CURSOR_FAST = 42;

/** Scene coordinates of a pointer event on one panel's SVG. */
export function scenePoint(svg, event) {
  const rect = svg.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * SCENE_W;
  const y = ((event.clientY - rect.top) / rect.height) * SCENE_H;
  return {
    x: Math.max(0, Math.min(SCENE_W, x)),
    y: Math.max(0, Math.min(SCENE_H, y)),
  };
}

export function attachPanelInput(svgs, onGuess) {
  for (const side of ['left', 'right']) {
    const svg = svgs[side];
    if (!svg) continue;
    svg.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      const { x, y } = scenePoint(svg, event);
      onGuess(x, y, side);
    });
  }
}

export function attachKeyboard(game, handlers) {
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    const cursor = game.cursor;
    const step = event.shiftKey ? CURSOR_FAST : CURSOR_STEP;
    const move = (dx, dy) => {
      cursor.visible = true;
      cursor.x = Math.max(8, Math.min(SCENE_W - 8, cursor.x + dx));
      cursor.y = Math.max(8, Math.min(SCENE_H - 8, cursor.y + dy));
      handlers.onCursorMove();
    };
    if (key === 'ArrowLeft') { move(-step, 0); event.preventDefault(); }
    else if (key === 'ArrowRight') { move(step, 0); event.preventDefault(); }
    else if (key === 'ArrowUp') { move(0, -step); event.preventDefault(); }
    else if (key === 'ArrowDown') { move(0, step); event.preventDefault(); }
    else if (key === 'Enter' || key === ' ') {
      if (cursor.visible && game.playing) {
        handlers.onGuess(cursor.x, cursor.y, cursor.side);
        event.preventDefault();
      }
    } else if (key === 'Tab') {
      if (game.playing) {
        cursor.visible = true;
        cursor.side = cursor.side === 'left' ? 'right' : 'left';
        handlers.onCursorMove();
        event.preventDefault();
      }
    } else if (key === 'h' || key === 'H') handlers.onHint();
    else if (key === 'r' || key === 'R') handlers.onRestart();
    else if (key === 'm' || key === 'M') handlers.onSound();
    else if (key === 'n' || key === 'N') handlers.onNext();
    else if (key === '1' || key === '2' || key === '3') handlers.onPickLevel(Number(key) - 1);
  });
}
