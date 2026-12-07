// main.js — boot, input and the frame loop. Click a hotspot and Wren
// walks there, then acts; the sentence line always says what will happen.
// Keyboard: L/T/U/K verbs, Tab hotspots, J journal, M map, H hint, Esc.

import { freshState, save, load, has, clearSave } from './state.js';
import { HOTSPOTS, SHELLS, ITEMS, HINTS } from './story.js';
import { interact, combine } from './puzzles.js';
import { say, advance, isFullyRevealed, completeReveal } from './dialogue.js';
import { render, hudLayout, dialogueLayout, HUD_Y } from './render.js';
import { ensureAudio, setMuted, startAmbience, sfx } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const W = 1280, H = 720;
canvas.width = W; canvas.height = H;

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
let state = shot ? freshState() : (load() ?? freshState());
const ui = { mouse: { x: -99, y: -99 }, hover: null, hoverHud: false, sentence: '', title: !shot, hotspotsHere: [], shellsHere: [] };
if (shot) stageShot(shot, state);
else if (!state.journal.length && !state.flags.fishTaken) {
  state.objective = 'Find why the great lantern went out. Bram by the tide bell knows this harbour.';
}

const api = {
  gotoRoom(room, x, y) {
    state.room = room;
    state.player.x = x; state.player.y = y;
    state.player.tx = x; state.player.ty = y; state.player.pending = null;
    sfx.page(); persist();
  },
  onLit() { persist(); },
  onEnding() { persist(); },
};

function persist() { if (!shot) save(state); }

function refreshHere() {
  ui.hotspotsHere = HOTSPOTS.filter((h) => h.room === state.room);
  ui.shellsHere = SHELLS.filter((sh) => sh.room === state.room);
}

function hotspotAt(x, y) {
  // smallest containing box wins, so the prism beats the pool
  return ui.hotspotsHere
    .filter((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h)
    .sort((a, b) => a.w * a.h - b.w * b.h)[0] ?? null;
}

function sentence() {
  if (ui.title) return 'The tide is waiting, keeper.';
  if (state.dialogue?.choices) return 'Choose what Wren says…';
  const spot = ui.hover;
  if (state.selected && spot) return `Use ${ITEMS[state.selected].name} on ${spot.name}`;
  if (state.selected) return `Use ${ITEMS[state.selected].name} on… (click an item to combine, Esc to put down)`;
  if (spot) {
    const verb = state.verb === 'use' && spot.verb === 'talk' ? 'Talk to'
      : { look: 'Look at', talk: 'Talk to', use: 'Use', take: 'Take' }[state.verb];
    return `${verb} ${spot.name}`;
  }
  if (ui.mouse.y < HUD_Y) return 'Walk to…';
  return state.objective;
}

function walkTo(x, y, pending) {
  const p = state.player;
  p.tx = Math.max(50, Math.min(1230, x));
  p.ty = Math.max(452, Math.min(572, y));
  p.face = p.tx >= p.x ? 1 : -1;
  p.pending = pending ?? null;
  const dist = Math.hypot(p.tx - p.x, (p.ty - p.y) * 1.6);
  if (dist < 14 && pending) { p.pending = null; pending(); }
}

function actOn(spot) {
  state.moves += 1;
  const verb = state.selected ? 'use' : state.verb;
  interact(state, spot, verb, api);
  if (state.selected && !has(state, state.selected)) state.selected = null;
  persist();
}

function clickHud(x, y) {
  const { verbs, slots, buttons } = hudLayout(state);
  for (const { verb, x: vx, y: vy, w, h } of verbs) {
    if (x >= vx && x <= vx + w && y >= vy && y <= vy + h) {
      state.verb = verb.id; state.selected = null; sfx.click(); return true;
    }
  }
  for (const { i, x: sx, y: sy, w, h } of slots) {
    if (x >= sx && x <= sx + w && y >= sy && y <= sy + h) {
      const item = state.inventory[i];
      if (!item) return true;
      if (state.selected && state.selected !== item) {
        if (combine(state, state.selected, item)) persist();
        return true;
      }
      if (state.selected === item) { // second click: examine
        say(state, 'Wren', ITEMS[item].blurb);
        state.selected = null;
      } else { state.selected = item; sfx.click(); }
      return true;
    }
  }
  for (const b of buttons) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      if (b.id === 'journal') { state.journalOpen = !state.journalOpen; state.mapOpen = false; sfx.page(); }
      if (b.id === 'map') { state.mapOpen = !state.mapOpen; state.journalOpen = false; sfx.page(); }
      if (b.id === 'hint') showHint();
      if (b.id === 'save') { state.muted = !state.muted; setMuted(state.muted); }
      return true;
    }
  }
  return false;
}

function showHint() {
  const tier = Math.min(state.hintTier, HINTS.length - 1);
  say(state, 'Wren', `Think, Wren. ${HINTS[tier]}`);
  state.hintTier += 1;
  sfx.chime();
}

function onClick(x, y) {
  ensureAudio(state.muted);
  startAmbience(state.room);
  if (ui.title) {
    if (x >= 470 && x <= 810 && y >= 470 && y <= 534) {
      ui.title = false; sfx.chime();
      if (!state.memory.bram.met) {
        say(state, 'Wren', '11:47. The great lantern just went out, the clocks stopped, and the sea is holding its breath. Bram will know something.');
      }
    }
    return;
  }
  if (state.journalOpen || state.mapOpen) {
    state.journalOpen = false; state.mapOpen = false; sfx.page(); return;
  }
  if (state.ended && !state.dialogue && x >= 500 && x <= 780 && y >= 466 && y <= 510) {
    clearSave(); state = freshState(); ui.title = true; sfx.chime(); return;
  }
  if (state.dialogue) {
    const line = state.dialogue;
    if (line.choices) {
      const hit = dialogueLayout(state).find(({ x: cx, y: cy, w, h }) =>
        x >= cx && x <= cx + w && y >= cy && y <= cy + h);
      if (hit) { advance(state); sfx.click(); hit.choice.run(); persist(); }
      return;
    }
    if (!isFullyRevealed(line, performance.now())) completeReveal(line);
    else { advance(state); sfx.click(); }
    return;
  }
  if (y >= HUD_Y) { clickHud(x, y); return; }
  const shell = ui.shellsHere.find((sh) =>
    !state.shells.includes(sh.id) && Math.hypot(x - sh.x, y - sh.y) < 26);
  if (shell) {
    walkTo(shell.x, Math.min(568, shell.y + 26), () => {
      state.shells.push(shell.id); sfx.chime();
      say(state, 'Wren', `A keepsake shell, polished by a tide that is not here. ${state.shells.length} of 18.`);
      persist();
    });
    return;
  }
  const spot = hotspotAt(x, y);
  if (spot) {
    sfx.click();
    walkTo(spot.walk[0], spot.walk[1], () => actOn(spot));
  } else {
    state.selected = null;
    walkTo(x, y, null);
  }
}

function toGame(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = (rect.width - W * scale) / 2, oy = (rect.height - H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

canvas.addEventListener('pointermove', (event) => {
  ui.mouse = toGame(event);
});
canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGame(event);
  ui.mouse = { x, y };
  onClick(x, y);
});
canvas.addEventListener('contextmenu', (event) => {
  event.preventDefault();
  state.selected = null;
  state.verb = state.verb === 'look' ? 'use' : 'look';
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (event.key === 'Tab') { event.preventDefault(); state.showHotspots = true; }
  else if (key === 'l') state.verb = 'look';
  else if (key === 't') state.verb = 'talk';
  else if (key === 'u') state.verb = 'use';
  else if (key === 'k') state.verb = 'take';
  else if (key === 'j') { state.journalOpen = !state.journalOpen; state.mapOpen = false; }
  else if (key === 'm') { state.mapOpen = !state.mapOpen; state.journalOpen = false; }
  else if (key === 'h') showHint();
  else if (event.key === 'Escape') {
    state.selected = null; state.journalOpen = false; state.mapOpen = false;
  } else if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (ui.title) onClick(640, 502);
    else if (state.dialogue && !state.dialogue.choices) onClick(640, 540);
  }
});
window.addEventListener('keyup', (event) => {
  if (event.key === 'Tab' && !shot) state.showHotspots = false;
});

let last = performance.now();
let stepAcc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const t = now / 1000;
  refreshHere();
  ui.hover = shot && state.hoverId
    ? ui.hotspotsHere.find((h) => h.id === state.hoverId) ?? null
    : ui.mouse.y < HUD_Y && !state.dialogue && !ui.title
      ? hotspotAt(ui.mouse.x, ui.mouse.y) : null;
  ui.hoverHud = ui.mouse.y >= HUD_Y;
  ui.sentence = sentence();
  statusEl.textContent = ui.sentence;

  const p = state.player;
  const dx = p.tx - p.x, dy = p.ty - p.y;
  const dist = Math.hypot(dx, dy * 1.6);
  p.walking = dist > 6 && !state.dialogue;
  if (p.walking) {
    const speed = 265 * dt;
    p.x += (dx / Math.max(dist, 1)) * speed;
    p.y += (dy / Math.max(dist, 1)) * speed * 0.62;
    p.face = dx >= 0 ? 1 : -1;
    stepAcc += dt;
    if (stepAcc > 0.34) { stepAcc = 0; if (!shot) sfx.step(); }
  } else if (p.pending && !state.dialogue) {
    const pending = p.pending;
    p.pending = null;
    pending();
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0a1020';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  render(ctx, state, ui, shot ? 12.5 : t, shot ? performance.now() + 100000 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
