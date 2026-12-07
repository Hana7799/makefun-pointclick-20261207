// playtest.mjs — headless full playthrough: drives the real puzzle logic
// from first fish to the ringing tide bell, plus the optional pigeon
// puzzle, every lore hotspot and every dialogue topic. Run: node playtest.mjs
import { freshState, has } from './game/src/state.js';
import { HOTSPOTS, ITEMS, SHELLS, MARKS } from './game/src/story.js';
import { interact, combine } from './game/src/puzzles.js';
import { advance } from './game/src/dialogue.js';

let pass = 0, fail = 0;
const ok = (cond, label) => { cond ? pass++ : (fail++, console.log('FAIL', label)); };
const s = freshState();
const api = { gotoRoom(room) { s.room = room; }, onLit() {}, onEnding() {} };
const spot = (id) => HOTSPOTS.find((h) => h.id === id);
const act = (id, verb = 'use') => { interact(s, spot(id), verb, api); drain(); };
const useItem = (item, id) => { s.selected = item; interact(s, spot(id), 'use', api); s.selected = null; drain(); };
function drain() { while (s.dialogue && !s.dialogue.choices) advance(s); }
function talk(id, topic) {
  interact(s, spot(id), 'talk', api);
  while (s.dialogue && !s.dialogue.choices) advance(s);
  const choice = s.dialogue?.choices?.[topic];
  ok(!!choice, `${id} topic ${topic} exists`);
  advance(s); choice?.run(); drain();
}

ok(HOTSPOTS.length === 62, `62 hotspots (${HOTSPOTS.length})`);
ok(Object.keys(ITEMS).length === 14, `14 items (${Object.keys(ITEMS).length})`);
ok(SHELLS.length === 18, `18 shells (${SHELLS.length})`);
ok(new Set(HOTSPOTS.map((h) => h.id)).size === 62, 'hotspot ids unique');

// every lore hotspot answers without throwing
for (const id of ['moon', 'moored-boats', 'tidepools', 'portrait', 'kettle', 'statue',
  'bunting', 'square-lamps', 'fossil', 'stalactites', 'rock-pools', 'tool-bench',
  'spare-lenses', 'sea-charts', 'sea', 'window', 'clock', 'barrels', 'pigeons']) act(id, 'look');
ok(s.journal.length >= 4, `lore writes journal (${s.journal.length})`);

// main chain: fish -> cat -> key
talk('bram', 0); talk('bram', 3); // lantern + grandmother topics
act('crates'); ok(has(s, 'fish'), 'fish taken');
act('gull'); ok(s.flags.gullFreed, 'gull freed');
talk('bram', 1); ok(has(s, 'clapper'), 'clapper earned');
act('rowboat'); ok(has(s, 'rope'), 'rope taken');
useItem('fish', 'miso'); ok(s.flags.catFed, 'cat fed');
act('rug'); ok(has(s, 'brass-key'), 'brass key taken');
act('mantel'); act('shelf'); act('table'); act('breadbox');
ok(has(s, 'matches') && has(s, 'oil-can') && has(s, 'spoon') && has(s, 'crumbs'), 'cottage items');
// optional pigeon puzzle
useItem('crumbs', 'pigeons'); ok(s.flags.pigeonsFed && has(s, 'seaglass'), 'pigeons fed, seaglass earned');
useItem('seaglass', 'noor'); useItem('seaglass', 'crab');
// sign -> magnet -> cog; oil
useItem('rope', 'stall-sign'); ok(s.flags.signFixed && has(s, 'magnet'), 'sign mended, magnet earned');
talk('noor', 3); // oil story topic
ok(combine(s, 'magnet', 'rope') && has(s, 'rope-magnet'), 'magnet+rope combine');
useItem('rope-magnet', 'fountain'); ok(has(s, 'cog'), 'cog fished');
talk('noor', 0); ok(s.flags.oilFull, 'oil can filled');
// prism
act('planter'); ok(has(s, 'moonpetal'), 'moonpetal taken');
act('mural', 'look');
useItem('moonpetal', 'crab'); ok(s.flags.crabFed, 'crab fed');
act('prism-glint'); ok(has(s, 'prism'), 'prism taken');
// lantern: unlock, logbook, three faults, light, bell
useItem('brass-key', 'lighthouse-door'); ok(s.flags.doorOpen, 'door unlocked');
act('logbook', 'look'); ok(s.flags.readLogbook, 'logbook read');
useItem('oil-can', 'oil-tank'); useItem('cog', 'gear-housing'); useItem('prism', 'great-lens');
ok(s.flags.oilIn && s.flags.cogIn && s.flags.prismIn, 'three faults fixed');
useItem('matches', 'wick'); ok(s.flags.lit, 'lantern lit');
useItem('clapper', 'tide-bell'); ok(s.flags.clapperIn, 'clapper fitted');
act('tide-bell'); ok(s.flags.bellRung && s.ended, 'tide bell rung, ending reached');
const marks = MARKS.filter(([, t]) => t(s)).length;
ok(marks === 8, `all 8 Keeper's Marks (${marks})`);
console.log(`playtest: ${pass} passed, ${fail} failed · journal ${s.journal.length} clues · marks ${marks}/8`);
process.exit(fail ? 1 : 0);
