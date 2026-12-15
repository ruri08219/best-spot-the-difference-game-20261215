// Level 2 painter: a garden tea party. `changed` holds the twin's difference ids.

import { rect, circle, ellipse, line, path, poly, shadow, apple, tulip } from './svg-helpers.js';

export function paintGarden(svg, changed) {
  const has = (id) => changed.has(id);

  // Sky and lawn.
  rect(svg, 0, 0, 640, 440, '#bfe7f5');
  rect(svg, 0, 252, 640, 188, '#8ecb8f');
  rect(svg, 0, 252, 640, 16, '#7ab87e');
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 53) % 630 + 6;
    const y = 282 + ((i * 37) % 140);
    line(svg, x, y, x - 3, y - 9, '#5da865', 2.6);
    line(svg, x + 5, y, x + 8, y - 8, '#5da865', 2.6);
  }

  // Sun, sometimes behind a cloud; drifting clouds.
  circle(svg, 548, 66, 30, '#ffd166');
  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    line(svg, 548 + Math.cos(a) * 38, 66 + Math.sin(a) * 38, 548 + Math.cos(a) * 48, 66 + Math.sin(a) * 48, '#f4a259', 4);
  }
  if (has('sun-cloud')) {
    ellipse(svg, 540, 70, 42, 17, '#ffffff');
    ellipse(svg, 566, 60, 28, 14, '#ffffff');
    ellipse(svg, 516, 62, 24, 12, '#ffffff');
  }
  ellipse(svg, 330, 58, 40, 15, '#ffffff');
  ellipse(svg, 360, 48, 26, 12, '#ffffff');
  ellipse(svg, 120, 44, 34, 13, '#ffffff');

  // Apple tree on the left.
  path(svg, 'M 108 252 q -4 -70 6 -112 l 14 0 q 8 44 4 112 z', '#8a5a33');
  path(svg, 'M 118 168 q -30 -16 -44 -40', 'none', { stroke: '#8a5a33', 'stroke-width': 8, 'stroke-linecap': 'round' });
  path(svg, 'M 122 160 q 26 -22 30 -48', 'none', { stroke: '#8a5a33', 'stroke-width': 8, 'stroke-linecap': 'round' });
  circle(svg, 118, 112, 62, '#57a773');
  circle(svg, 74, 136, 40, '#4c9968');
  circle(svg, 164, 134, 42, '#57a773');
  circle(svg, 118, 82, 40, '#65b983');
  apple(svg, 92, 118, 10);
  apple(svg, 140, 96, 10);
  apple(svg, 120, 146, 10);
  if (!has('tree-apples')) {
    apple(svg, 70, 148, 9);
    apple(svg, 164, 128, 9);
  }

  // Butterfly drifting mid-scene.
  const wing = has('butterfly-colour') ? '#4f86c6' : '#f4842c';
  ellipse(svg, 290, 100, 15, 10, wing, { transform: 'rotate(-28 290 100)' });
  ellipse(svg, 314, 100, 15, 10, wing, { transform: 'rotate(28 290 100)' });
  ellipse(svg, 294, 116, 11, 8, wing, { transform: 'rotate(24 294 116)' });
  ellipse(svg, 310, 116, 11, 8, wing, { transform: 'rotate(-24 310 116)' });
  ellipse(svg, 302, 108, 4.5, 13, '#3d2c29');
  line(svg, 300, 96, 292, 84, '#3d2c29', 2.2);
  line(svg, 304, 96, 312, 84, '#3d2c29', 2.2);
  circle(svg, 290, 102, 3.4, '#ffffff');
  circle(svg, 314, 102, 3.4, '#ffffff');

  // Picket fence across the middle; one plank shrinks in the twin.
  rect(svg, 0, 232, 640, 8, '#e9e4da');
  rect(svg, 0, 262, 640, 8, '#e9e4da');
  for (let i = 0; i < 16; i += 1) {
    const x = 8 + i * 40;
    const short = has('fence-plank') && i === 6;
    const top = short ? 240 : 216;
    path(svg, `M ${x} 282 v ${top - 282} l 11 -10 l 11 10 v ${282 - top} z`, '#fffdf7');
  }

  // Birdhouse on its pole, round door or square.
  rect(svg, 542, 226, 9, 78, '#8a5a33');
  rect(svg, 518, 168, 58, 60, '#f4a259', 5);
  poly(svg, '510,170 547,140 584,170', '#b3541e');
  if (has('birdhouse-door')) rect(svg, 536, 184, 22, 22, '#5a3a1e', 3);
  else circle(svg, 547, 196, 12, '#5a3a1e');
  line(svg, 547, 216, 547, 224, '#8a5a33', 4);
  circle(svg, 547, 158, 6, '#ffd166');

  // Stepping-stone path.
  ellipse(svg, 300, 306, 26, 9, '#e9e4da');
  ellipse(svg, 262, 332, 24, 8, '#ddd5c4');
  ellipse(svg, 226, 358, 22, 8, '#e9e4da');
  ellipse(svg, 196, 384, 20, 7, '#ddd5c4');

  // Tulip bed, five blooms or four.
  rect(svg, 118, 356, 128, 20, '#a9713f', 8);
  const tulipColours = ['#ff5d73', '#ffd166', '#ff8fab', '#f4842c', '#c77dbb'];
  for (let i = 0; i < 5; i += 1) {
    if (has('flower-count') && i === 3) continue;
    tulip(svg, 140 + i * 22, 358, tulipColours[i]);
  }
  // Small daisies scattered on the lawn.
  for (const [x, y] of [[60, 318], [96, 392], [410, 290], [596, 318], [356, 414], [90, 290]]) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i * Math.PI * 2) / 5;
      circle(svg, x + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.6, '#ffffff');
    }
    circle(svg, x, y, 3.4, '#ffd166');
  }

  // Bush with berries on the right.
  circle(svg, 600, 402, 34, '#4c9968');
  circle(svg, 572, 414, 24, '#57a773');
  for (const [x, y] of [[590, 392], [608, 404], [578, 408], [600, 418]]) circle(svg, x, y, 4.6, '#e63946');

  // Picnic blanket: stripes in the original, spots in the twin.
  shadow(svg, 322, 402, 130);
  path(svg, 'M 222 352 L 420 352 L 446 404 L 200 404 Z', '#fffdf7');
  if (has('blanket-pattern')) {
    for (const [x, y] of [[252, 366], [292, 360], [332, 366], [372, 360], [262, 388], [310, 384], [358, 388], [398, 382]]) {
      circle(svg, x, y, 8, '#ff5d73');
    }
  } else {
    for (let i = 0; i < 5; i += 1) {
      path(svg, `M ${240 + i * 38} 352 L ${264 + i * 38} 352 L ${274 + i * 38} 404 L ${230 + i * 38} 404 Z`, '#ff5d73');
    }
  }
  path(svg, 'M 222 352 L 420 352 L 446 404 L 200 404 Z', 'none', { stroke: '#e8cfa3', 'stroke-width': 3 });

  // Lemonade jug and glasses on the blanket.
  path(svg, 'M 398 316 h 26 l -3 30 h -20 z', '#ffe9a8', { stroke: '#d9b77c', 'stroke-width': 2.4 });
  path(svg, 'M 424 322 q 12 4 4 14', 'none', { stroke: '#d9b77c', 'stroke-width': 3.4 });
  circle(svg, 411, 314, 7, '#ffd166');
  const glassCount = has('lemonade-glasses') ? 3 : 2;
  for (let i = 0; i < glassCount; i += 1) {
    const x = 430 + i * 22 - (glassCount === 3 ? 10 : 0);
    path(svg, `M ${x} 322 h 14 l -2 20 h -10 z`, '#ffe9a8', { stroke: '#d9b77c', 'stroke-width': 2 });
    line(svg, x + 7, 322, x + 11, 308, '#ff5d73', 3);
  }
  // Cake stand and sandwiches.
  ellipse(svg, 292, 360, 30, 7, '#e9e4da');
  rect(svg, 288, 360, 8, 12, '#b8ab90');
  path(svg, 'M 268 358 a 24 14 0 0 1 48 0 z', '#ffb3c1');
  circle(svg, 292, 340, 5, '#e63946');
  poly(svg, '330,392 352,392 341,378', '#f7cf8f');
  poly(svg, '356,394 378,394 367,380', '#f2c078');

  // Watering can by the bed.
  const can = has('watering-can') ? '#e63946' : '#2a9d8f';
  path(svg, 'M 524 336 h 42 l -4 34 h -34 z', can);
  path(svg, 'M 524 342 l -22 14 l 6 8 l 18 -8 z', can);
  circle(svg, 500, 362, 7, can);
  path(svg, 'M 530 336 q 16 -16 30 0', 'none', { stroke: can, 'stroke-width': 5, 'stroke-linecap': 'round' });
  path(svg, 'M 492 372 q -3 8 0 12 M 502 374 q -2 8 1 12', 'none', { stroke: '#4f86c6', 'stroke-width': 3, 'stroke-linecap': 'round' });

  // Kite string and a second small butterfly for company.
  path(svg, 'M 430 150 q 40 -60 96 -78', 'none', { stroke: 'rgba(61,44,41,0.4)', 'stroke-width': 2, 'stroke-dasharray': '5 5' });
  poly(svg, '526,52 544,72 526,92 508,72', '#ff5d73');
  poly(svg, '526,52 544,72 526,72', '#ffd166');
  ellipse(svg, 180, 190, 9, 6, '#c77dbb', { transform: 'rotate(-24 180 190)' });
  ellipse(svg, 196, 190, 9, 6, '#c77dbb', { transform: 'rotate(24 180 190)' });
  ellipse(svg, 188, 192, 3, 8, '#3d2c29');
}
