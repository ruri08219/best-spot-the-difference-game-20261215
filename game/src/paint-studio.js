// Level 3 painter: an artist's studio at dusk. The ten changes here are smaller:
// a cap colour, a flipped handle, one star fewer. `changed` holds the twin's ids.

import { rect, circle, ellipse, line, path, poly, star, shadow, cat } from './svg-helpers.js';

export function paintStudio(svg, changed) {
  const has = (id) => changed.has(id);

  // Dusk wall and wooden floor.
  rect(svg, 0, 0, 640, 440, '#e8d8f0');
  rect(svg, 0, 330, 640, 110, '#b5794c');
  for (let x = 30; x < 640; x += 70) line(svg, x, 332, x - 14, 440, '#9a6538', 3);
  line(svg, 0, 330, 640, 330, '#8a5a33', 4);
  // String of warm bulbs.
  path(svg, 'M 0 26 Q 320 66 640 22', 'none', { stroke: '#6d597a', 'stroke-width': 2.6 });
  for (let i = 0; i < 10; i += 1) {
    const x = 36 + i * 64;
    const y = 30 + Math.sin(i * 0.8) * 6;
    line(svg, x, y, x, y + 8, '#6d597a', 2.4);
    circle(svg, x, y + 13, 5.5, '#ffd166');
    circle(svg, x, y + 13, 9.5, 'rgba(255,209,102,0.3)');
  }

  // Small wall clock; its minute hand creeps in the twin.
  circle(svg, 96, 84, 30, '#fffdf7', { stroke: '#6d597a', 'stroke-width': 6 });
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    circle(svg, 96 + Math.cos(a) * 21, 84 + Math.sin(a) * 21, 2, '#6d597a');
  }
  line(svg, 96, 84, 86, 72, '#3d2c29', 4);
  if (has('clock-minute')) line(svg, 96, 84, 112, 84, '#3d2c29', 2.8);
  else line(svg, 96, 84, 96, 64, '#3d2c29', 2.8);
  circle(svg, 96, 84, 3.6, '#ff5d73');

  // Pinned sketches; one loses its heart.
  rect(svg, 196, 52, 46, 58, '#fffdf7', 3, { transform: 'rotate(-4 219 81)' });
  circle(svg, 219, 78, 11, 'none', { stroke: '#8a5a33', 'stroke-width': 2.4 });
  line(svg, 206, 100, 232, 100, '#8a5a33', 2.2);
  rect(svg, 252, 58, 46, 56, '#fffdf7', 3, { transform: 'rotate(3 275 86)' });
  if (!has('sketch-heart')) {
    path(svg, 'M 275 96 q -14 -12 -7 -22 q 5 -6 7 0 q 2 -6 7 0 q 7 10 -7 22 z', '#ff5d73');
  } else {
    line(svg, 264, 82, 286, 82, '#b8ab90', 2.2);
    line(svg, 264, 92, 282, 92, '#b8ab90', 2.2);
  }
  circle(svg, 219, 56, 4, '#ff5d73');
  circle(svg, 275, 62, 4, '#2a9d8f');

  // Bookshelf with a row of spines; one changes colour.
  rect(svg, 404, 118, 150, 9, '#8a5a33', 4);
  const spines = ['#e63946', '#f4a259', '#2a9d8f', '#457b9d', '#c77dbb', '#57a773'];
  for (let i = 0; i < 6; i += 1) {
    let colour = spines[i];
    if (has('book-spine') && i === 3) colour = '#ffd166';
    rect(svg, 414 + i * 21, 76 + (i % 2) * 4, 17, 42 - (i % 2) * 4, colour, 3);
    line(svg, 418 + i * 21, 88 + (i % 2) * 4, 427 + i * 21, 88 + (i % 2) * 4, 'rgba(255,255,255,0.7)', 2.4);
  }
  rect(svg, 540, 92, 12, 26, '#6d597a', 3, { transform: 'rotate(14 546 105)' });

  // Easel and canvas: a night mountain, stars five or four.
  line(svg, 282, 300, 262, 150, '#8a5a33', 7);
  line(svg, 362, 300, 382, 150, '#8a5a33', 7);
  line(svg, 322, 302, 322, 210, '#8a5a33', 6);
  rect(svg, 256, 104, 132, 108, '#fffdf7', 4, { stroke: '#8a5a33', 'stroke-width': 5 });
  rect(svg, 262, 110, 120, 96, '#2e3a5c', 2);
  path(svg, 'M 262 206 L 306 142 L 336 180 L 356 156 L 382 206 Z', '#7d8fa3');
  poly(svg, '298,154 306,142 314,154 308,150 303,156', '#ffffff');
  circle(svg, 352, 128, 10, '#ffe9a8');
  const starSpots = [[282, 126], [306, 118], [330, 132], [282, 150], [366, 148]];
  starSpots.forEach(([x, y], i) => {
    if (has('painting-stars') && i === 2) return;
    star(svg, x, y, 5.5, '#ffe9a8');
  });
  rect(svg, 250, 212, 144, 9, '#8a5a33', 4);
  circle(svg, 282, 206, 6, '#e63946'); circle(svg, 300, 206, 6, '#ffd166'); circle(svg, 318, 206, 6, '#2a9d8f');

  // Desk on the left: brush jar, paint tubes, palette.
  rect(svg, 96, 306, 190, 12, '#8a5a33', 5);
  rect(svg, 108, 318, 12, 44, '#7a4a21');
  rect(svg, 262, 318, 12, 44, '#7a4a21');
  path(svg, 'M 132 306 h 34 l -4 -30 h -26 z', '#457b9d');
  const brushCount = has('brush-count') ? 3 : 4;
  for (let i = 0; i < brushCount; i += 1) {
    const x = 138 + i * 8;
    line(svg, x, 278, x - 4 + i * 3, 248, '#c98d5e', 3.6);
    poly(svg, `${x - 6 + i * 3},248 ${x - 2 + i * 3},248 ${x - 4 + i * 3},238`, ['#e63946', '#ffd166', '#2a9d8f', '#c77dbb'][i]);
  }
  // Paint tubes in a row; one cap swaps colour.
  const tubeColours = ['#e63946', '#f4a259', '#57a773', '#457b9d'];
  for (let i = 0; i < 4; i += 1) {
    const x = 186 + i * 24;
    rect(svg, x, 290, 16, 16, '#e9e4da', 3);
    rect(svg, x, 296, 16, 5, tubeColours[i]);
    const cap = has('tube-cap') && i === 1 ? '#457b9d' : '#e63946';
    rect(svg, x + 4, 284, 8, 6, i === 1 ? cap : tubeColours[i], 2);
  }
  ellipse(svg, 250, 300, 20, 7, '#c98d5e');
  circle(svg, 242, 298, 4, '#e63946'); circle(svg, 254, 296, 4, '#ffd166'); circle(svg, 262, 300, 4, '#2a9d8f');

  // Floor plant, six leaves or five.
  path(svg, 'M 52 392 h 46 l -6 34 h -34 z', '#c96f4a');
  rect(svg, 48, 384, 54, 10, '#b3541e', 4);
  const leafCount = has('plant-leaves') ? 5 : 6;
  for (let i = 0; i < leafCount; i += 1) {
    const a = -1 + i * 0.4;
    const tipX = 75 + Math.sin(a) * 34;
    const tipY = 384 - Math.cos(a) * 44;
    line(svg, 75, 386, tipX, tipY, '#3e7c4f', 4);
    ellipse(svg, tipX, tipY, 11, 5.5, '#57a773', { transform: `rotate(${a * 46} ${tipX} ${tipY})` });
  }

  // Side table with mug (handle flips) and a small vase.
  rect(svg, 402, 330, 96, 10, '#8a5a33', 5);
  rect(svg, 412, 340, 10, 40, '#7a4a21');
  rect(svg, 478, 340, 10, 40, '#7a4a21');
  rect(svg, 414, 306, 28, 24, '#ff8fab', 5);
  if (has('mug-handle')) path(svg, 'M 414 312 q -14 6 0 13', 'none', { stroke: '#ff8fab', 'stroke-width': 5 });
  else path(svg, 'M 442 312 q 14 6 0 13', 'none', { stroke: '#ff8fab', 'stroke-width': 5 });
  ellipse(svg, 428, 307, 13, 3.4, '#8a5a33');
  path(svg, 'M 464 330 q -8 -18 2 -26 q 10 8 2 26 z', '#2a9d8f');
  line(svg, 466, 306, 460, 292, '#3e7c4f', 3);
  circle(svg, 459, 289, 5.5, '#ffd166');
  line(svg, 466, 306, 474, 294, '#3e7c4f', 3);
  circle(svg, 475, 291, 5.5, '#ff8fab');

  // Desk lamp, glowing or dark.
  rect(svg, 536, 330, 34, 8, '#5a4a6a', 4);
  line(svg, 553, 330, 544, 268, '#5a4a6a', 6);
  line(svg, 544, 268, 562, 240, '#5a4a6a', 6);
  if (!has('lamp-glow')) circle(svg, 562, 236, 34, 'rgba(255,209,102,0.35)');
  poly(svg, '540,238 584,238 574,212 550,212', '#6d597a');
  circle(svg, 562, 240, 7, has('lamp-glow') ? '#b8ab90' : '#ffe9a8');

  // Window with the moon, right of the easel.
  rect(svg, 580, 52, 52, 84, '#fffdf7', 6);
  rect(svg, 586, 58, 40, 72, '#2e3a5c', 3);
  circle(svg, 612, 80, 9, '#ffe9a8');
  star(svg, 596, 70, 4, '#ffe9a8');
  star(svg, 600, 102, 3.6, '#ffe9a8');
  line(svg, 606, 58, 606, 130, '#fffdf7', 4);

  // Rug, cushion and the sleeping cat (tail stripes three or two).
  ellipse(svg, 330, 404, 190, 26, '#c77dbb');
  ellipse(svg, 330, 404, 146, 18, '#d9a3d2');
  ellipse(svg, 522, 402, 62, 16, '#457b9d');
  ellipse(svg, 522, 396, 56, 14, '#5b93b8');
  cat(svg, 522, 366, 0.98, '#a8dadc', has('cat-stripes') ? 2 : 3, '#3f7f96');

  // Rolled canvases and a stool for clutter.
  rect(svg, 606, 356, 12, 66, '#fffdf7', 5, { transform: 'rotate(8 612 389)' });
  rect(svg, 590, 362, 11, 60, '#ffe9a8', 5, { transform: 'rotate(-6 595 392)' });
  ellipse(svg, 322, 330, 30, 8, '#c96f4a');
  line(svg, 306, 334, 300, 366, '#8a5a33', 5);
  line(svg, 338, 334, 344, 366, '#8a5a33', 5);
  shadow(svg, 322, 368, 34);
}
