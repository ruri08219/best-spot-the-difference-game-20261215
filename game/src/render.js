// Twin Nooks rendering: paints both pictures, draws the found markers, hint
// ring and keyboard cursor, and keeps every HUD number in sync with the state.

import { SCENE_W, SCENE_H, LEVELS } from './levels.js';
import { elapsedSeconds, remainingCount, accuracy, starRating, formatTime } from './game.js';
import { makeSvg, circle, line, text } from './svg-helpers.js';
import { paintKitchen } from './paint-kitchen.js';
import { paintGarden } from './paint-garden.js';
import { paintStudio } from './paint-studio.js';

const PAINTERS = { kitchen: paintKitchen, garden: paintGarden, studio: paintStudio };

const els = {};
let svgs = { left: null, right: null };
let overlays = { left: null, right: null };

export function grabElements() {
  for (const id of ['level-label', 'counter', 'remaining', 'timer', 'par', 'score', 'streak', 'hints', 'misclicks', 'progress-fill', 'dots', 'message', 'panel-left', 'panel-right', 'wrap-left', 'wrap-right', 'overlay', 'overlay-card', 'confetti', 'hint-btn', 'restart-btn', 'sound-btn', 'menu-btn']) {
    els[id] = document.getElementById(id);
  }
  return els;
}

export function element(id) {
  return els[id];
}

function paintScene(svg, level, changed) {
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  PAINTERS[level.id](svg, changed);
}

function drawMarker(svg, diff, order) {
  circle(svg, diff.x, diff.y, diff.r - 6, 'none', { class: 'marker-ring-outer' });
  circle(svg, diff.x, diff.y, diff.r - 6, 'none', { class: 'marker-ring' });
  const bx = diff.x + (diff.r - 6) * 0.72;
  const by = diff.y - (diff.r - 6) * 0.72;
  circle(svg, bx, by, 12, '#ff5d73', { class: 'marker-badge' });
  text(svg, bx, by + 1, String(order), 15, '#ffffff', { class: 'marker-num' });
}

function drawHintRing(svg, diff) {
  circle(svg, diff.x, diff.y, diff.r + 12, 'none', { class: 'hint-ring' });
}

function drawMiss(svg, miss) {
  const s = 11;
  line(svg, miss.x - s, miss.y - s, miss.x + s, miss.y + s, '#d63d57', 6, { class: 'miss-x' });
  line(svg, miss.x + s, miss.y - s, miss.x - s, miss.y + s, '#d63d57', 6, { class: 'miss-x' });
}

function drawCursor(svg, cursor) {
  circle(svg, cursor.x, cursor.y, 20, 'none', { class: 'cursor-ring' });
  circle(svg, cursor.x, cursor.y, 2.6, '#3d2c29');
}

/** (Re)build both pictures for the current level. Called on level start. */
export function buildPanels(game) {
  const changed = new Set(game.level.differences.map((d) => d.id));
  svgs.left = makeSvg(SCENE_W, SCENE_H);
  svgs.right = makeSvg(SCENE_W, SCENE_H);
  svgs.left.setAttribute('aria-label', `${game.level.name}, original picture`);
  svgs.right.setAttribute('aria-label', `${game.level.name}, twin picture with differences`);
  paintScene(svgs.left, game.level, new Set());
  paintScene(svgs.right, game.level, changed);
  els['panel-left'].replaceChildren(svgs.left);
  els['panel-right'].replaceChildren(svgs.right);
  overlays.left = svgs.left;
  overlays.right = svgs.right;
  return svgs;
}

/** Remove and redraw the dynamic marks (found rings, hint, miss, cursor). */
export function drawMarks(game) {
  for (const side of ['left', 'right']) {
    const svg = svgs[side];
    if (!svg) continue;
    svg.querySelectorAll('.mark-layer').forEach((n) => n.remove());
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    layer.setAttribute('class', 'mark-layer');
    svg.appendChild(layer);
    for (const d of game.level.differences) {
      if (game.found.has(d.id)) drawMarker(layer, d, game.found.get(d.id));
    }
    if (game.hintId) {
      const hinted = game.level.differences.find((d) => d.id === game.hintId);
      if (hinted) drawHintRing(layer, hinted);
    }
    if (game.lastMiss && game.lastMiss.side === side) drawMiss(layer, game.lastMiss);
    if (game.cursor.visible && game.cursor.side === side) drawCursor(layer, game.cursor);
  }
}

export function shakePanel(side) {
  const wrap = side === 'left' ? els['wrap-left'] : els['wrap-right'];
  wrap.classList.remove('shake');
  void wrap.offsetWidth;
  wrap.classList.add('shake');
}

export function setMessage(textContent, kind = '') {
  els.message.textContent = textContent;
  els.message.className = kind;
}

export function updateHud(game) {
  const total = game.level.differences.length;
  const found = game.found.size;
  const left = remainingCount(game);
  els['level-label'].textContent = `Level ${game.levelIndex + 1} · ${game.level.name}`;
  els.counter.textContent = `${found} of ${total} found`;
  els.remaining.textContent = left === 0 ? 'all differences found!' : `${left} difference${left === 1 ? '' : 's'} to go`;
  const secs = elapsedSeconds(game);
  els.timer.textContent = formatTime(secs);
  els.timer.className = 'stat-big' + (secs > game.level.parSeconds ? ' late' : secs > game.level.parSeconds * 0.75 ? ' near' : '');
  els.par.textContent = `par ${formatTime(game.level.parSeconds)}`;
  els.score.textContent = String(game.score);
  els.streak.textContent = game.streak >= 2 ? `${game.streak} in a row!` : game.streak === 1 ? 'nice, keep going' : 'find one to start a streak';
  els.hints.textContent = String(game.hintsLeft);
  els.misclicks.textContent = `${game.misclicks} misclick${game.misclicks === 1 ? '' : 's'}`;
  els['progress-fill'].style.width = `${(found / total) * 100}%`;
  els.dots.replaceChildren(...game.level.differences.map((d) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (game.found.has(d.id) ? ' found' : '');
    return dot;
  }));
  els['hint-btn'].disabled = !game.playing || game.hintsLeft <= 0;
}

export function hideOverlay() {
  els.overlay.hidden = true;
  els.confetti.replaceChildren();
}

function levelCard(level, index, locked) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'level-card';
  btn.disabled = locked;
  btn.dataset.level = String(index);
  const name = document.createElement('span');
  name.className = 'lc-name';
  name.textContent = `${index + 1}. ${level.name}`;
  const meta = document.createElement('span');
  meta.className = 'lc-meta';
  meta.textContent = locked ? 'finish the level before to unlock' : `${level.differences.length} differences · par ${formatTime(level.parSeconds)}`;
  btn.append(name, meta);
  return btn;
}

export function showStartOverlay(game, onPick) {
  const card = els['overlay-card'];
  card.replaceChildren();
  const h = document.createElement('h2');
  h.textContent = 'Twin Nooks';
  const tag = document.createElement('p');
  tag.className = 'tagline';
  tag.textContent = 'Two pictures. A handful of sneaky changes. Find them all.';
  const ul = document.createElement('ul');
  for (const lineText of [
    'Click a changed spot on either picture — a ring marks it on both.',
    'The counter always shows how many differences remain.',
    'A wrong click adds 5 seconds. Three hints per level pulse a region.',
    'Beat the par time with clean clicking to earn three stars.',
  ]) {
    const li = document.createElement('li');
    li.textContent = lineText;
    ul.appendChild(li);
  }
  const cards = document.createElement('div');
  cards.className = 'level-cards';
  LEVELS.forEach((level, i) => {
    const btn = levelCard(level, i, i >= game.unlocked);
    btn.addEventListener('click', () => onPick(i));
    cards.appendChild(btn);
  });
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'big-btn';
  start.textContent = `Start Level ${game.levelIndex + 1}`;
  start.addEventListener('click', () => onPick(game.levelIndex));
  card.append(h, tag, ul, cards, start);
  els.overlay.hidden = false;
}

export function showCompleteOverlay(game, { onNext, onReplay, onMenu }) {
  const card = els['overlay-card'];
  card.replaceChildren();
  const stars = starRating(game);
  const h = document.createElement('h2');
  h.textContent = 'Level Complete!';
  const starRow = document.createElement('p');
  starRow.className = 'stars';
  starRow.innerHTML = '★'.repeat(stars) + '<span class="dim">' + '★'.repeat(3 - stars) + '</span>';
  const tag = document.createElement('p');
  tag.className = 'tagline';
  tag.textContent = `${game.level.name} — every difference found.`;
  const grid = document.createElement('div');
  grid.className = 'result-grid';
  const stats = [
    ['Time', formatTime(elapsedSeconds(game))],
    ['Accuracy', `${Math.round(accuracy(game) * 100)}%`],
    ['Score', String(game.score)],
    ['Hints used', String(game.hintsUsed)],
  ];
  for (const [label, value] of stats) {
    const div = document.createElement('div');
    div.className = 'stat';
    const l = document.createElement('span');
    l.className = 'stat-label';
    l.textContent = label;
    const v = document.createElement('span');
    v.className = 'stat-big';
    v.textContent = value;
    div.append(l, v);
    grid.appendChild(div);
  }
  const buttons = document.createElement('div');
  const hasNext = game.levelIndex < LEVELS.length - 1;
  if (hasNext) {
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'big-btn';
    next.textContent = `Next: ${LEVELS[game.levelIndex + 1].name}`;
    next.addEventListener('click', onNext);
    buttons.appendChild(next);
  } else {
    const done = document.createElement('p');
    done.className = 'tagline';
    done.textContent = 'You finished every nook. Sharp eyes!';
    buttons.appendChild(done);
  }
  const row = document.createElement('div');
  row.className = 'level-cards';
  const replay = document.createElement('button');
  replay.type = 'button';
  replay.textContent = 'Play this level again';
  replay.addEventListener('click', onReplay);
  const menu = document.createElement('button');
  menu.type = 'button';
  menu.textContent = 'Level menu';
  menu.addEventListener('click', onMenu);
  row.append(replay, menu);
  card.append(h, starRow, tag, grid, buttons, row);
  els.overlay.hidden = false;
  dropConfetti();
}

/** Deterministic confetti: a seeded spread of coloured slips. */
export function dropConfetti() {
  const colours = ['#ff5d73', '#f4a259', '#2a9d8f', '#ffd166', '#c77dbb', '#4f86c6'];
  let seed = 1234567;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const pieces = [];
  for (let i = 0; i < 70; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetto';
    piece.style.left = `${rand() * 100}%`;
    piece.style.background = colours[i % colours.length];
    piece.style.animationDuration = `${2.4 + rand() * 2.2}s`;
    piece.style.animationDelay = `${rand() * 0.7}s`;
    pieces.push(piece);
  }
  els.confetti.replaceChildren(...pieces);
}
