// Level 1 painter: a cozy kitchen. `changed` holds the difference ids the twin
// picture applies; the original is painted with an empty set.

import { rect, circle, ellipse, line, path, poly, text, shadow, star, apple, cat } from './svg-helpers.js';

export function paintKitchen(svg, changed) {
  const has = (id) => changed.has(id);

  // Wall, wainscot and plank floor.
  rect(svg, 0, 0, 640, 440, '#f7e3bd');
  rect(svg, 0, 250, 640, 90, '#f3d3a1');
  rect(svg, 0, 338, 640, 102, '#c98d5e');
  for (let x = 20; x < 640; x += 62) line(svg, x, 340, x - 12, 440, '#b5794c', 3);
  line(svg, 0, 338, 640, 338, '#a9713f', 4);

  // Bunting across the top.
  path(svg, 'M 0 18 Q 320 58 640 14', 'none', { stroke: '#b3541e', 'stroke-width': 3 });
  const flagColours = ['#ff5d73', '#f4a259', '#2a9d8f', '#6d597a', '#ffd166'];
  for (let i = 0; i < 9; i += 1) {
    const x = 42 + i * 68;
    const y = 24 + Math.sin(i * 0.9) * 5;
    poly(svg, `${x},${y} ${x + 26},${y + 2} ${x + 13},${y + 24}`, flagColours[i % flagColours.length]);
  }

  // Window with sky, sun, hills and curtains.
  rect(svg, 56, 44, 196, 168, '#fffdf7', 10);
  rect(svg, 66, 54, 176, 148, '#bfe7f5', 6);
  circle(svg, 106, 88, 17, '#ffd166');
  ellipse(svg, 176, 84, 30, 12, '#ffffff');
  ellipse(svg, 196, 76, 20, 10, '#ffffff');
  path(svg, 'M 66 202 Q 120 150 170 186 Q 210 160 242 202 Z', '#8ecb8f');
  line(svg, 154, 54, 154, 202, '#fffdf7', 7);
  line(svg, 66, 128, 242, 128, '#fffdf7', 7);
  const curtain = has('curtain-colour') ? '#2a9d8f' : '#ff5d73';
  path(svg, 'M 56 40 h 44 q -6 84 4 150 l -26 0 q -14 -70 -22 -150 z', curtain);
  path(svg, 'M 252 40 h -44 q 6 84 -4 150 l 26 0 q 14 -70 22 -150 z', '#ff5d73');
  for (let i = 0; i < 4; i += 1) circle(svg, 74, 74 + i * 30, 4.5, 'rgba(255,255,255,0.75)');
  rect(svg, 48, 206, 212, 12, '#e8b07d', 5);

  // A bird on the sill (gone in the twin).
  if (!has('window-bird')) {
    ellipse(svg, 132, 192, 15, 11, '#4f86c6');
    circle(svg, 145, 184, 8.5, '#4f86c6');
    poly(svg, '152,184 161,187 152,190', '#f4a259');
    circle(svg, 147, 182, 2, '#22303c');
    path(svg, 'M 120 188 q -12 -8 -16 2 q 8 6 16 2 z', '#35618f');
    line(svg, 130, 202, 130, 208, '#7a4a21', 2.4);
    line(svg, 138, 202, 138, 208, '#7a4a21', 2.4);
  }

  // Sill plant, with its pink flower in the original only.
  path(svg, 'M 206 206 h 34 l -5 22 h -24 z', '#c96f4a');
  for (let i = 0; i < 5; i += 1) {
    const a = -0.9 + i * 0.45;
    line(svg, 223, 206, 223 + Math.sin(a) * 22, 206 - Math.cos(a) * 24, '#3e7c4f', 4);
    ellipse(svg, 223 + Math.sin(a) * 24, 204 - Math.cos(a) * 26, 8, 4.5, '#57a773', { transform: `rotate(${a * 40} ${223 + Math.sin(a) * 24} ${204 - Math.cos(a) * 26})` });
  }
  if (!has('plant-flower')) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i * Math.PI * 2) / 5;
      circle(svg, 223 + Math.cos(a) * 7, 176 + Math.sin(a) * 7, 5.5, '#ff8fab');
    }
    circle(svg, 223, 176, 4.5, '#ffd166');
  }

  // Framed picture: sun over hills, or a moon in the twin.
  rect(svg, 306, 46, 100, 100, '#8a5a33', 6);
  rect(svg, 314, 54, 84, 84, has('picture-sun') ? '#2e3a5c' : '#bfe7f5', 3);
  if (has('picture-sun')) {
    path(svg, 'M 368 66 a 17 17 0 1 0 10 26 a 13 13 0 1 1 -10 -26 z', '#ffe9a8');
    star(svg, 334, 78, 6, '#ffe9a8');
    star(svg, 384, 108, 5, '#ffe9a8');
    path(svg, 'M 314 138 Q 356 104 398 138 Z', '#3f5a44');
  } else {
    circle(svg, 356, 82, 14, '#ffd166');
    path(svg, 'M 314 138 Q 340 108 366 126 Q 386 112 398 138 Z', '#8ecb8f');
    ellipse(svg, 382, 72, 13, 5.5, '#ffffff');
  }

  // Wall clock: ten-ten in the original, twenty-five past three in the twin.
  circle(svg, 522, 92, 40, '#fffdf7', { stroke: '#8a5a33', 'stroke-width': 7 });
  for (let i = 0; i < 12; i += 1) {
    const a = (i * Math.PI) / 6;
    line(svg, 522 + Math.cos(a) * 29, 92 + Math.sin(a) * 29, 522 + Math.cos(a) * 34, 92 + Math.sin(a) * 34, '#8a5a33', 3);
  }
  if (has('clock-time')) {
    line(svg, 522, 92, 540, 104, '#3d2c29', 5);
    line(svg, 522, 92, 540, 76, '#3d2c29', 3.4);
  } else {
    line(svg, 522, 92, 508, 78, '#3d2c29', 5);
    line(svg, 522, 92, 538, 76, '#3d2c29', 3.4);
  }
  circle(svg, 522, 92, 4.5, '#ff5d73');

  // Shelf with jars, hanging pans and a kettle corner.
  rect(svg, 430, 158, 180, 10, '#b5794c', 4);
  rect(svg, 448, 128, 24, 30, '#ffd166', 4); rect(svg, 448, 122, 24, 8, '#c96f4a', 3);
  rect(svg, 484, 134, 20, 24, '#a8dadc', 4); rect(svg, 484, 128, 20, 8, '#457b9d', 3);
  rect(svg, 516, 126, 26, 32, '#ffb3c1', 4); rect(svg, 516, 120, 26, 8, '#e56b8c', 3);
  circle(svg, 578, 140, 15, '#e9e4da', { stroke: '#8a5a33', 'stroke-width': 3 });
  line(svg, 452, 196, 452, 178, '#8a5a33', 4); circle(svg, 452, 208, 13, '#5a6b7a');
  line(svg, 492, 196, 492, 178, '#8a5a33', 4); circle(svg, 492, 210, 15, '#7d8fa3');
  text(svg, 520, 196, 'TEA', 13, '#8a5a33');

  // Counter and stove on the right.
  rect(svg, 470, 252, 160, 14, '#e8b07d', 5);
  rect(svg, 478, 266, 144, 74, '#f3d3a1');
  rect(svg, 492, 282, 52, 44, '#5a6b7a', 6);
  circle(svg, 518, 262, 10, '#3d2c29');
  path(svg, 'M 566 252 q -4 -26 14 -30 q 18 4 14 30 z', '#d64550');
  path(svg, 'M 580 222 q 12 -10 16 2', 'none', { stroke: '#d64550', 'stroke-width': 5, 'stroke-linecap': 'round' });
  path(svg, 'M 574 214 q -4 -10 2 -16 M 586 214 q 4 -10 -2 -16', 'none', { stroke: 'rgba(90,107,122,0.55)', 'stroke-width': 3.4, 'stroke-linecap': 'round' });

  // Table with cloth, fruit bowl, mug and teapot.
  shadow(svg, 320, 352, 170);
  rect(svg, 176, 300, 292, 16, '#fffdf7', 6);
  path(svg, 'M 176 316 h 292 l -14 34 h -264 z', '#ffd9c0');
  rect(svg, 196, 316, 14, 40, '#8a5a33');
  rect(svg, 434, 316, 14, 40, '#8a5a33');
  for (let i = 0; i < 6; i += 1) circle(svg, 210 + i * 44, 328, 4, '#ff8fab');
  // Fruit bowl: three apples, or two in the twin.
  path(svg, 'M 278 300 a 42 20 0 0 0 84 0 z', '#2a9d8f');
  rect(svg, 306, 298, 28, 5, '#1f7a6e', 2);
  apple(svg, 298, 288, 13);
  apple(svg, 322, 282, 14, '#f4a259');
  if (!has('fruit-count')) apple(svg, 344, 290, 12, '#ffd166');
  // Mug.
  const mug = has('cup-colour') ? '#6d597a' : '#ffd166';
  rect(svg, 398, 288, 30, 24, mug, 5);
  path(svg, 'M 428 294 q 14 6 0 13', 'none', { stroke: mug, 'stroke-width': 5 });
  ellipse(svg, 413, 289, 14, 3.6, '#8a5a33');
  // Teapot and plate of toast.
  ellipse(svg, 244, 296, 22, 15, '#457b9d');
  circle(svg, 244, 282, 5, '#457b9d');
  path(svg, 'M 224 292 q -12 -2 -14 8', 'none', { stroke: '#457b9d', 'stroke-width': 5, 'stroke-linecap': 'round' });
  ellipse(svg, 356, 306, 20, 5, '#e9e4da');
  rect(svg, 344, 294, 24, 12, '#f2c078', 5);

  // Rug and the cat, bowed in the original only.
  ellipse(svg, 400, 402, 190, 30, '#ff8fab');
  ellipse(svg, 400, 402, 150, 21, '#ffb3c1');
  ellipse(svg, 400, 402, 104, 13, '#ffd9e2');
  cat(svg, 508, 362, 1.05);
  if (!has('cat-bow')) {
    poly(svg, '490,324 472,314 474,336', '#e63946');
    poly(svg, '490,324 508,314 506,336', '#e63946');
    circle(svg, 490, 324, 5.5, '#b91c2e');
  }

  // Left corner: stool, basket of bread, hanging plant.
  rect(svg, 66, 330, 74, 12, '#8a5a33', 5);
  rect(svg, 76, 342, 10, 42, '#8a5a33'); rect(svg, 120, 342, 10, 42, '#8a5a33');
  path(svg, 'M 150 372 h 66 l -8 30 h -50 z', '#c98d5e');
  ellipse(svg, 168, 370, 13, 9, '#f2c078'); ellipse(svg, 190, 368, 13, 9, '#eab676'); ellipse(svg, 180, 360, 12, 8, '#f7cf8f');
  line(svg, 312, 40, 312, 66, '#7a4a21', 3);
  path(svg, 'M 292 66 h 40 l -6 20 h -28 z', '#2a9d8f');
  path(svg, 'M 300 86 q -6 22 2 34 M 312 88 q 0 24 -4 36 M 324 86 q 8 20 2 34', 'none', { stroke: '#57a773', 'stroke-width': 4, 'stroke-linecap': 'round' });
}
