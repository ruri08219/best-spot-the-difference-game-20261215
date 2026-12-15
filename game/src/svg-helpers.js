// Tiny SVG builders shared by the three scene painters. Every helper appends one
// element to a parent node and returns it, so painters read as a list of shapes.

const NS = 'http://www.w3.org/2000/svg';

export function makeSvg(width, height) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('role', 'img');
  return svg;
}

export function group(parent, attrs = {}) {
  return el(parent, 'g', attrs);
}

export function el(parent, tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

export function rect(parent, x, y, w, h, fill, rx = 0, extra = {}) {
  return el(parent, 'rect', { x, y, width: w, height: h, fill, rx, ...extra });
}

export function circle(parent, cx, cy, r, fill, extra = {}) {
  return el(parent, 'circle', { cx, cy, r, fill, ...extra });
}

export function ellipse(parent, cx, cy, rx, ry, fill, extra = {}) {
  return el(parent, 'ellipse', { cx, cy, rx, ry, fill, ...extra });
}

export function line(parent, x1, y1, x2, y2, stroke, width = 3, extra = {}) {
  return el(parent, 'line', { x1, y1, x2, y2, stroke, 'stroke-width': width, 'stroke-linecap': 'round', ...extra });
}

export function path(parent, d, fill, extra = {}) {
  return el(parent, 'path', { d, fill, ...extra });
}

export function poly(parent, points, fill, extra = {}) {
  return el(parent, 'polygon', { points, fill, ...extra });
}

export function text(parent, x, y, content, size, fill, extra = {}) {
  const node = el(parent, 'text', { x, y, 'font-size': size, fill, 'text-anchor': 'middle', 'font-weight': 'bold', ...extra });
  node.textContent = content;
  return node;
}

/** A soft drop shadow ellipse under an object, so scenes feel grounded. */
export function shadow(parent, cx, cy, rx) {
  return ellipse(parent, cx, cy, rx, rx * 0.22, 'rgba(93,58,32,0.18)');
}

/** A simple five-point star centred at (cx, cy). */
export function star(parent, cx, cy, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    pts.push(`${(cx + rad * Math.cos(angle)).toFixed(1)},${(cy + rad * Math.sin(angle)).toFixed(1)}`);
  }
  return poly(parent, pts.join(' '), fill);
}

/** A round fruit with a leaf, used for apples in bowls and on trees. */
export function apple(parent, cx, cy, r, fill = '#e63946') {
  circle(parent, cx, cy, r, fill);
  circle(parent, cx - r * 0.35, cy - r * 0.35, r * 0.32, 'rgba(255,255,255,0.45)');
  line(parent, cx, cy - r * 0.85, cx + 2, cy - r * 1.25, '#7a4a21', 3);
  ellipse(parent, cx + r * 0.45, cy - r * 1.15, r * 0.42, r * 0.2, '#57a773', { transform: `rotate(-24 ${cx + r * 0.45} ${cy - r * 1.15})` });
}

/** A tulip: green stem, two leaves, cup-shaped bloom. */
export function tulip(parent, cx, baseY, colour, h = 44) {
  line(parent, cx, baseY, cx, baseY - h, '#3e7c4f', 4);
  path(parent, `M ${cx} ${baseY - 4} q -14 -6 -16 -22 q 12 2 16 12 z`, '#57a773');
  path(parent, `M ${cx} ${baseY - 4} q 14 -6 16 -22 q -12 2 -16 12 z`, '#57a773');
  path(parent, `M ${cx - 9} ${baseY - h} q 0 16 9 18 q 9 -2 9 -18 l -5 5 l -4 -7 l -4 7 z`, colour);
}

/** A small sitting cat: body, head, ears, tail, closed happy eyes. */
export function cat(parent, cx, cy, scale = 1, fur = '#f2a65a', stripeCount = 3, stripeColour = '#c97b3f') {
  const g = group(parent, { transform: `translate(${cx} ${cy}) scale(${scale})` });
  shadow(g, 0, 34, 46);
  path(g, 'M 30 26 q 34 -4 30 -34', 'none', { stroke: fur, 'stroke-width': 11, 'stroke-linecap': 'round' });
  for (let i = 0; i < stripeCount; i += 1) {
    line(g, 44 + i * 6, 12 - i * 9, 56 + i * 5, 8 - i * 9, stripeColour, 4);
  }
  ellipse(g, 0, 16, 34, 22, fur);
  circle(g, -6, -12, 21, fur);
  poly(g, '-24,-26 -20,-40 -10,-29', fur);
  poly(g, '6,-29 14,-41 16,-25', fur);
  poly(g, '-21,-28 -19,-35 -13,-29', '#ffb3c1');
  poly(g, '9,-29 13,-36 14,-27', '#ffb3c1');
  path(g, 'M -18 -12 q 4 4 8 0', 'none', { stroke: '#3d2c29', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  path(g, 'M 0 -12 q 4 4 8 0', 'none', { stroke: '#3d2c29', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  poly(g, '-8,-4 -2,-4 -5,0', '#e56b8c');
  line(g, -26, -4, -36, -6, '#3d2c29', 1.6);
  line(g, 16, -4, 26, -6, '#3d2c29', 1.6);
  ellipse(g, -18, 34, 10, 5, fur);
  ellipse(g, 10, 34, 10, 5, fur);
  return g;
}
