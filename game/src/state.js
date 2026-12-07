// state.js — the whole game state: flags, inventory, journal, NPC memory,
// save/load. One object, mutated only through these helpers so puzzles,
// dialogue and rendering always read the same truth.

export const SAVE_KEY = 'brinewick-save-v1';

export function freshState() {
  return {
    room: 'dock',
    flags: {},            // puzzle + story flags, e.g. flags.catFed
    inventory: [],        // item ids, in pickup order
    selected: null,       // item id held on the cursor, or null
    verb: 'use',          // look | talk | use | take
    journal: [],          // {title, text} clues Wren writes down
    shells: [],           // optional keepsake shell ids found (18 hidden)
    memory: {             // what the NPCs remember about you
      bram: { met: false, helpedGull: false, askedTide: 0, gaveFish: false },
      noor: { met: false, toldTruth: false, mendedSign: false },
      miso: { fed: false, petted: 0 },
    },
    player: { x: 430, y: 512, tx: 430, ty: 512, face: 1, walking: false, pending: null },
    dialogue: null,       // {speaker, text, color, choices?}
    sayQueue: [],
    objective: 'Find why the great lantern went out before the tide bell tolls.',
    hintTier: 0,
    startedAt: Date.now(),
    moves: 0,
    ended: false,
    showHotspots: false,
    journalOpen: false,
    mapOpen: false,
    muted: false,
  };
}

export const has = (s, item) => s.inventory.includes(item);
export function give(s, item) { if (!has(s, item)) s.inventory.push(item); }
export function takeAway(s, item) {
  s.inventory = s.inventory.filter((i) => i !== item);
  if (s.selected === item) s.selected = null;
}
export function note(s, title, text) {
  if (!s.journal.some((j) => j.title === title)) s.journal.push({ title, text });
}
export function setObjective(s, text) { s.objective = text; s.hintTier = 0; }

export function save(s) {
  try {
    const { dialogue, sayQueue, player, ...rest } = s;
    localStorage.setItem(SAVE_KEY, JSON.stringify({ ...rest, player: { x: player.x, y: player.y } }));
    return true;
  } catch { return false; }
}

export function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    const s = freshState();
    Object.assign(s, data);
    s.player = { ...freshState().player, ...(data.player ?? {}) };
    s.player.tx = s.player.x; s.player.ty = s.player.y;
    return s;
  } catch { return null; }
}

export function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch { /* offline */ } }
