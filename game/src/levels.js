// The three Twin Nooks levels: scene names, par times, and every planted difference.
// A difference is a circle in scene coordinates (640 by 440) plus the words the game
// says when it is found. The painters read the same ids to change the twin picture.

export const SCENE_W = 640;
export const SCENE_H = 440;

export const LEVELS = [
  {
    id: 'kitchen',
    name: 'Cozy Kitchen',
    tagline: 'Warm toast, one cat, eight quiet changes.',
    parSeconds: 90,
    differences: [
      { id: 'clock-time', x: 522, y: 92, r: 44, label: 'the wall clock tells a different time' },
      { id: 'picture-sun', x: 356, y: 96, r: 44, label: 'the framed picture swaps its sun for a moon' },
      { id: 'curtain-colour', x: 76, y: 122, r: 42, label: 'the left curtain changed colour' },
      { id: 'window-bird', x: 132, y: 188, r: 36, label: 'a little bird left the windowsill' },
      { id: 'plant-flower', x: 222, y: 196, r: 34, label: 'the sill plant lost its pink flower' },
      { id: 'fruit-count', x: 318, y: 290, r: 42, label: 'one apple is missing from the bowl' },
      { id: 'cup-colour', x: 412, y: 302, r: 36, label: 'the mug on the table changed colour' },
      { id: 'cat-bow', x: 508, y: 368, r: 42, label: 'the cat lost its red bow' },
    ],
  },
  {
    id: 'garden',
    name: 'Garden Tea Party',
    tagline: 'Nine changes hiding among the flowers.',
    parSeconds: 120,
    differences: [
      { id: 'sun-cloud', x: 548, y: 68, r: 44, label: 'a cloud drifted in front of the sun' },
      { id: 'tree-apples', x: 118, y: 138, r: 46, label: 'two apples vanished from the tree' },
      { id: 'butterfly-colour', x: 302, y: 108, r: 38, label: 'the butterfly changed colour' },
      { id: 'birdhouse-door', x: 548, y: 196, r: 40, label: 'the birdhouse door changed shape' },
      { id: 'fence-plank', x: 252, y: 238, r: 38, label: 'one fence plank shrank' },
      { id: 'flower-count', x: 176, y: 344, r: 42, label: 'a tulip went missing from the bed' },
      { id: 'blanket-pattern', x: 318, y: 368, r: 46, label: 'the picnic blanket changed its pattern' },
      { id: 'lemonade-glasses', x: 436, y: 330, r: 38, label: 'an extra glass of lemonade appeared' },
      { id: 'watering-can', x: 544, y: 352, r: 40, label: 'the watering can changed colour' },
    ],
  },
  {
    id: 'studio',
    name: 'The Artist Studio',
    tagline: 'Ten small changes for sharp eyes.',
    parSeconds: 150,
    differences: [
      { id: 'clock-minute', x: 96, y: 84, r: 38, label: 'the studio clock crept forward' },
      { id: 'sketch-heart', x: 252, y: 82, r: 38, label: 'a pinned sketch lost its heart' },
      { id: 'book-spine', x: 468, y: 96, r: 40, label: 'one book spine changed colour' },
      { id: 'painting-stars', x: 322, y: 152, r: 44, label: 'a star faded from the painting' },
      { id: 'lamp-glow', x: 548, y: 216, r: 44, label: 'the desk lamp went out' },
      { id: 'brush-count', x: 148, y: 282, r: 40, label: 'a brush left the jar' },
      { id: 'tube-cap', x: 208, y: 318, r: 34, label: 'a paint tube got a different cap' },
      { id: 'mug-handle', x: 428, y: 322, r: 36, label: 'the mug handle flipped sides' },
      { id: 'plant-leaves', x: 74, y: 362, r: 40, label: 'the floor plant lost a leaf' },
      { id: 'cat-stripes', x: 522, y: 382, r: 42, label: 'the sleeping cat lost a tail stripe' },
    ],
  },
];

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function differenceById(level, id) {
  return level.differences.find((d) => d.id === id) ?? null;
}
