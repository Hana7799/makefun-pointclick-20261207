// story.js — Brinewick as data: 5 painted rooms, 62 hotspots, 14 inventory
// items, 3 NPCs who remember, a 7-puzzle chain (+1 optional pigeon puzzle),
// 18 keepsake shells and 8 Keeper's Marks.
// The puzzle logic lives in puzzles.js; this file only names the world.

export const TITLE = 'THE LAST LANTERN OF BRINEWICK';

export const ITEMS = {
  fish:        { name: 'silver fish',        icon: 'fish',    blurb: 'Still flapping. Miso the cat would commit crimes for this.' },
  'brass-key': { name: 'brass lantern key',  icon: 'key',     blurb: 'Warm from under the rug. It smells faintly of cat.' },
  'oil-can':   { name: 'oil can',            icon: 'oilcan',  blurb: 'The keeper\u2019s can. Check the journal for whether it is full.' },
  matches:     { name: 'matches',            icon: 'matches', blurb: 'Dry, thank the stove. One good strike is all a lantern asks.' },
  spoon:       { name: 'bent spoon',         icon: 'spoon',   blurb: 'Bent from years of prying paint tins. A tool, if you squint.' },
  rope:        { name: 'coil of rope',       icon: 'rope',    blurb: 'Good harbour rope. Fixes signs, fishes cogs, ties boats.' },
  magnet:      { name: 'horseshoe magnet',   icon: 'magnet',  blurb: 'Noor\u2019s stall magnet. It hums near iron like it remembers.' },
  'rope-magnet': { name: 'magnet on a rope', icon: 'magnet',  blurb: 'A fishing rod for things that sank. Very Brinewick.' },
  moonpetal:   { name: 'moonpetal',          icon: 'petal',   blurb: 'Opens only at night. Smells of rain and, oddly, butter.' },
  cog:         { name: 'brass cog',          icon: 'cog',     blurb: 'Twelve teeth, one chipped. The lens gear\u2019s missing heart.' },
  prism:       { name: 'fallen-star prism',  icon: 'prism',   blurb: 'Cold glass that splits moonlight into a small, private rainbow.' },
  clapper:     { name: 'bell clapper',       icon: 'clapper', blurb: 'The tide bell\u2019s voice, kept safe in Bram\u2019s coat pocket.' },
  crumbs:      { name: 'pocketful of crumbs', icon: 'crumbs', blurb: 'Yesterday\u2019s crust, crumbled. Clock Square pigeons would riot for these.' },
  seaglass:    { name: 'seaglass charm',     icon: 'seaglass', blurb: 'Green glass the sea spent fifty years sanding. The pigeons were sitting on it.' },
};

export const ROOMS = {
  dock:    { name: 'Brinewick Harbour', sub: 'the tide has forgotten to come in' },
  cottage: { name: 'Keeper\u2019s Cottage', sub: 'stove-warm, cat-ruled' },
  square:  { name: 'Clock Square', sub: 'the clock stopped at lantern-out' },
  cave:    { name: 'Tide Cave', sub: 'where the fallen star sleeps' },
  lantern: { name: 'The Lantern Room', sub: 'the great lens, dark' },
};

// x,y,w,h = hotspot box in the 1280x600 scene; walk = where Wren stands.
const H = (id, room, name, x, y, w, h, walk, verb = 'use') =>
  ({ id, room, name, x, y, w, h, walk, verb });

export const HOTSPOTS = [
  // ---- Harbour dock (11) ----
  H('bram', 'dock', 'Bram the ferryman', 742, 300, 120, 210, [700, 520], 'talk'),
  H('tide-bell', 'dock', 'tide bell', 588, 238, 92, 150, [610, 520]),
  H('crates', 'dock', 'fish crates', 238, 402, 170, 110, [330, 540]),
  H('gull', 'dock', 'tangled gull', 452, 300, 96, 92, [470, 520]),
  H('rowboat', 'dock', 'rowboat', 84, 420, 210, 96, [220, 548]),
  H('lantern-post', 'dock', 'harbour lantern', 1120, 300, 70, 190, [1080, 530]),
  H('lighthouse-door', 'dock', 'lighthouse door', 958, 356, 86, 154, [950, 532]),
  H('cottage-path', 'dock', 'path to the cottage', 8, 330, 120, 180, [120, 530]),
  H('square-sign', 'dock', 'signpost to Clock Square', 1170, 380, 102, 140, [1140, 535]),
  H('cave-mouth', 'dock', 'tide cave mouth', 1052, 452, 110, 86, [1040, 545]),
  H('sea', 'dock', 'the sleeping sea', 300, 300, 260, 84, [430, 530], 'look'),
  H('moon', 'dock', 'the harbour moon', 178, 52, 176, 168, [430, 530], 'look'),
  H('moored-boats', 'dock', 'moored fishing boats', 300, 344, 230, 66, [400, 540], 'look'),
  H('tidepools', 'dock', 'tide pools in the planks', 36, 522, 190, 58, [160, 562], 'look'),

  // ---- Keeper's cottage (10) ----
  H('miso', 'cottage', 'Miso the cat', 520, 448, 150, 76, [520, 552], 'talk'),
  H('rug', 'cottage', 'braided rug', 470, 492, 260, 56, [560, 560]),
  H('stove', 'cottage', 'iron stove', 120, 330, 150, 180, [240, 545]),
  H('shelf', 'cottage', 'pantry shelf', 860, 238, 250, 96, [940, 540]),
  H('mantel', 'cottage', 'mantelpiece', 108, 272, 180, 60, [220, 535]),
  H('bookshelf', 'cottage', 'keeper\u2019s logbooks', 330, 232, 170, 210, [410, 545], 'look'),
  H('window', 'cottage', 'window over the harbour', 620, 190, 190, 190, [700, 540], 'look'),
  H('table', 'cottage', 'kitchen table', 880, 420, 250, 104, [960, 552]),
  H('clock', 'cottage', 'stopped clock', 540, 196, 86, 110, [580, 535], 'look'),
  H('cottage-door', 'cottage', 'door to the harbour', 1146, 300, 110, 220, [1120, 550]),
  H('portrait', 'cottage', 'grandmother\u2019s portrait', 108, 196, 184, 66, [220, 535], 'look'),
  H('breadbox', 'cottage', 'breadbox', 1006, 352, 116, 64, [1020, 552]),
  H('kettle', 'cottage', 'singing kettle', 148, 286, 96, 46, [240, 545], 'look'),

  // ---- Clock Square (10) ----
  H('noor', 'square', 'Noor the oil-seller', 842, 302, 116, 208, [800, 528], 'talk'),
  H('stall', 'square', 'Noor\u2019s oil stall', 920, 300, 280, 214, [980, 540]),
  H('stall-sign', 'square', 'crooked stall sign', 952, 232, 220, 66, [1020, 535]),
  H('fountain', 'square', 'fountain', 430, 392, 330, 132, [590, 555]),
  H('clocktower', 'square', 'clocktower', 120, 90, 210, 330, [260, 540], 'look'),
  H('noticeboard', 'square', 'noticeboard', 352, 300, 130, 130, [400, 540], 'look'),
  H('planter', 'square', 'moonpetal planter', 108, 452, 190, 80, [240, 552]),
  H('barrels', 'square', 'lamp-oil barrels', 1058, 452, 160, 84, [1060, 552]),
  H('square-exit', 'square', 'lane to the harbour', 0, 400, 96, 140, [110, 545]),
  H('pigeons', 'square', 'clock-square pigeons', 700, 478, 130, 56, [720, 555], 'look'),
  H('statue', 'square', 'statue of the first keeper', 556, 292, 168, 104, [620, 552], 'look'),
  H('bunting', 'square', 'festival bunting', 330, 108, 470, 58, [560, 540], 'look'),
  H('square-lamps', 'square', 'square lamps', 1036, 168, 170, 116, [1080, 540], 'look'),

  // ---- Tide Cave (8) ----
  H('crab', 'cave', 'gatekeeper crab', 700, 428, 150, 96, [680, 552], 'talk'),
  H('pool', 'cave', 'star pool', 760, 452, 330, 104, [880, 560]),
  H('prism-glint', 'cave', 'glint in the pool', 902, 470, 84, 52, [900, 562]),
  H('mural', 'cave', 'tide mural', 120, 220, 330, 220, [300, 545], 'look'),
  H('crystals', 'cave', 'singing crystals', 1010, 250, 190, 220, [1030, 545], 'look'),
  H('cave-petals', 'cave', 'wild moonpetals', 470, 470, 150, 66, [520, 558]),
  H('tide-gate', 'cave', 'tide gate', 560, 250, 170, 240, [620, 550]),
  H('cave-exit', 'cave', 'cave mouth', 0, 330, 110, 190, [120, 545]),
  H('fossil', 'cave', 'fossil in the cave wall', 462, 288, 84, 128, [500, 552], 'look'),
  H('stalactites', 'cave', 'dripping stalactites', 690, 66, 320, 118, [840, 545], 'look'),
  H('rock-pools', 'cave', 'glowing rock pools', 170, 466, 230, 72, [290, 560], 'look'),

  // ---- Lantern Room (8) ----
  H('great-lens', 'lantern', 'the great lens', 470, 120, 340, 320, [640, 552]),
  H('gear-housing', 'lantern', 'gear housing', 820, 360, 170, 150, [850, 552]),
  H('oil-tank', 'lantern', 'oil tank', 250, 360, 160, 150, [380, 552]),
  H('crank', 'lantern', 'rotation crank', 1000, 410, 110, 110, [1020, 555]),
  H('logbook', 'lantern', 'keeper\u2019s logbook', 120, 430, 180, 84, [240, 555], 'look'),
  H('lantern-window', 'lantern', 'window over the sea', 930, 130, 240, 210, [1020, 545], 'look'),
  H('wick', 'lantern', 'the great wick', 596, 356, 92, 84, [640, 558]),
  H('lantern-door', 'lantern', 'stairs down', 0, 340, 104, 190, [130, 550]),
  H('tool-bench', 'lantern', 'keeper\u2019s tool bench', 424, 468, 196, 58, [520, 560], 'look'),
  H('spare-lenses', 'lantern', 'spare lens panes', 1076, 356, 146, 92, [1100, 552], 'look'),
  H('sea-charts', 'lantern', 'pinned sea charts', 118, 332, 186, 84, [220, 552], 'look'),
];

// 18 keepsake shells, small sparkles a re-reading player collects.
export const SHELLS = [
  ['dock', 392, 556], ['dock', 1148, 562], ['cottage', 306, 560],
  ['cottage', 812, 392], ['square', 782, 566], ['square', 340, 470],
  ['cave', 1086, 556], ['cave', 452, 392], ['lantern', 452, 500],
  ['lantern', 1120, 520], ['dock', 176, 380], ['square', 1180, 392],
  ['dock', 906, 566], ['cottage', 1160, 560], ['square', 150, 566],
  ['cave', 640, 392], ['lantern', 700, 512], ['cottage', 660, 566],
].map(([room, x, y], i) => ({ id: `shell-${i + 1}`, room, x, y }));

// 8 Keeper's Marks: the night's kindnesses and triumphs, shown in the
// journal and on the ending card. Pure functions of flags/memory.
export const MARKS = [
  ['Gull-friend', (s) => s.flags.gullFreed],
  ['Cat-negotiator', (s) => s.memory.miso.fed],
  ['Sign-mender', (s) => s.flags.signFixed],
  ['Pigeon-patron', (s) => s.flags.pigeonsFed],
  ['Crab-diplomat', (s) => s.flags.crabFed],
  ['Fault-fixer', (s) => s.flags.oilIn && s.flags.cogIn && s.flags.prismIn],
  ['Lantern-lighter', (s) => s.flags.lit],
  ['Tide-caller', (s) => s.flags.bellRung],
];

export const VERBS = [
  { id: 'look', label: 'Look', key: 'L' },
  { id: 'talk', label: 'Talk', key: 'T' },
  { id: 'use', label: 'Use', key: 'U' },
  { id: 'take', label: 'Take', key: 'K' },
];

export const HINTS = [
  'Bram by the tide bell knows this harbour. Ask him about the lantern, then look in the fish crates.',
  'Miso the cat sleeps on something important. Cats trade secrets for fish.',
  'The brass key opens the lighthouse. Inside, read the logbook: it lists every fault.',
  'Noor\u2019s stall sign hangs by one nail. Harbour rope fixes more than boats.',
  'Something brass glints in the fountain. A magnet on a rope fishes without wet sleeves.',
  'Read the tide mural in the cave. The gatekeeper crab has a sweet tooth for moonpetals.',
  'Noor fills oil cans for people who mend her sign. Matches live on the cottage mantel.',
  'Cog in the gear housing, prism in the lens, oil in the tank, then light the wick — and ring the tide bell home.',
  'Optional: crumbs from the cottage breadbox make Clock Square pigeons your friends. They sit on treasure.',
];
