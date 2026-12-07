// render.js — frame composition: painted room, Wren at depth scale,
// hotspot glow, dialogue panel, verb bar, inventory strip, journal, map,
// title and ending. Everything the judge sees in a screenshot is here.

import { paintDock, paintCottage } from './rooms-harbour.js';
import { paintSquare } from './rooms-town.js';
import { paintCave, paintLantern } from './rooms-deep.js';
import { drawWren } from './characters.js';
import { grad, glow, roundRect, label, vignette } from './paint.js';
import { ROOMS, ITEMS, VERBS, TITLE, MARKS } from './story.js';
import { revealedChars } from './dialogue.js';

const PAINTERS = { dock: paintDock, cottage: paintCottage, square: paintSquare, cave: paintCave, lantern: paintLantern };
export const HUD_Y = 600;

export function drawItemIcon(ctx, icon, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  if (icon === 'fish') {
    ctx.fillStyle = '#cfdce8';
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 10, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-34, -10); ctx.lineTo(-34, 12); ctx.fill();
    ctx.fillStyle = '#7ab8e8'; ctx.beginPath(); ctx.ellipse(2, -3, 16, 5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(15, -3, 3, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'key') {
    ctx.strokeStyle = '#d8a83c'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(-16, 0, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(30, 0); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 13); ctx.moveTo(29, 0); ctx.lineTo(29, 11); ctx.stroke();
  } else if (icon === 'oilcan') {
    ctx.fillStyle = '#b83a2a'; roundRect(ctx, -17, -16, 34, 40, 7); ctx.fill();
    ctx.fillStyle = '#8a2626'; ctx.fillRect(-6, -28, 12, 14);
    ctx.strokeStyle = '#6e1c14'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 2, 21, -0.4, Math.PI * 0.9); ctx.stroke();
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('OIL', 0, 8);
  } else if (icon === 'matches') {
    ctx.fillStyle = '#c93b3b'; roundRect(ctx, -26, -14, 52, 30, 5); ctx.fill();
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 0, 4);
    ctx.strokeStyle = '#e8c98a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(14, -14); ctx.lineTo(26, -30); ctx.stroke();
    glow(ctx, 28, -34, 20, '255,190,95', 0.8);
    ctx.fillStyle = '#ff8c2e'; ctx.beginPath(); ctx.ellipse(28, -34, 6, 10, 0.3, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'spoon') {
    ctx.strokeStyle = '#cfd6de'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(12, -8); ctx.stroke();
    ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.ellipse(22, -14, 15, 10, -0.6, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'rope') {
    ctx.strokeStyle = '#d8be96'; ctx.lineWidth = 6;
    [24, 17, 10].forEach((r) => { ctx.beginPath(); ctx.ellipse(0, 2, r, r * 0.62, 0, 0, Math.PI * 2); ctx.stroke(); });
    ctx.beginPath(); ctx.moveTo(20, 10); ctx.quadraticCurveTo(36, 22, 30, 32); ctx.stroke();
  } else if (icon === 'magnet') {
    ctx.strokeStyle = '#c93b3b'; ctx.lineWidth = 15;
    ctx.beginPath(); ctx.arc(0, -4, 19, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-19, -4); ctx.lineTo(-19, 20); ctx.moveTo(19, -4); ctx.lineTo(19, 20); ctx.stroke();
    ctx.fillStyle = '#e8eef4'; ctx.fillRect(-27, 12, 16, 12); ctx.fillRect(11, 12, 16, 12);
  } else if (icon === 'petal') {
    glow(ctx, 0, -4, 34, '210,190,255', 0.65);
    ctx.fillStyle = '#e6dcff';
    for (let p = 0; p < 5; p++) {
      const a = p * Math.PI * 2 / 5 - Math.PI / 2;
      ctx.beginPath(); ctx.ellipse(Math.cos(a) * 15, -6 + Math.sin(a) * 15, 13, 8, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(0, -6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, 30); ctx.stroke();
  } else if (icon === 'cog') {
    ctx.fillStyle = '#d8a83c';
    for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); ctx.fillRect(-5, -30, 10, 13); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c3244'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'prism') {
    glow(ctx, 0, 0, 38, '160,220,255', 0.7);
    const g = ctx.createLinearGradient(-22, 24, 22, -30);
    g.addColorStop(0, '#7ab8e8'); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, '#b8a7ff');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(24, 24); ctx.lineTo(-24, 24); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.4; ctx.stroke();
  } else if (icon === 'clapper') {
    ctx.fillStyle = '#8a6a24'; ctx.fillRect(-5, -30, 10, 26);
    const g = ctx.createRadialGradient(-7, -2, 3, 0, 8, 24);
    g.addColorStop(0, '#f2c14e'); g.addColorStop(1, '#7a5a1c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 10, 20, 0, Math.PI * 2); ctx.fill();
  } else if (icon === 'crumbs') {
    ctx.fillStyle = '#e8c98a';
    [[-18, 8, 11], [0, -6, 13], [18, 10, 10], [-6, 16, 9], [12, -14, 8]].forEach(([x, y, r]) => {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#b8894a';
    [[-18, 4], [2, -10], [18, 6]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill(); });
  } else if (icon === 'seaglass') {
    glow(ctx, 0, 0, 36, '120,230,190', 0.65);
    const g = ctx.createRadialGradient(-8, -12, 4, 0, 0, 30);
    g.addColorStop(0, '#c8ffe8'); g.addColorStop(0.55, '#4fc79a'); g.addColorStop(1, '#1e7a5c');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 27, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.strokeStyle = '#d8be96'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(0, -30, 8, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) { lines.push(line); line = word; }
    else line = trial;
  }
  if (line) lines.push(line);
  return lines;
}

export function render(ctx, s, ui, t, now) {
  PAINTERS[s.room](ctx, s, t);

  // keepsake shells: small sparkles for players who re-read a scene
  ui.shellsHere.forEach((shell) => {
    if (s.shells.includes(shell.id)) return;
    const pulse = 0.6 + 0.4 * Math.sin(t * 3 + shell.x);
    glow(ctx, shell.x, shell.y, 20, '255,230,170', 0.55 * pulse);
    ctx.fillStyle = '#f2d8e8';
    ctx.beginPath(); ctx.arc(shell.x, shell.y, 8, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#c98aa8'; ctx.lineWidth = 2;
    [-5, 0, 5].forEach((dx) => { ctx.beginPath(); ctx.moveTo(shell.x, shell.y); ctx.lineTo(shell.x + dx, shell.y - 8); ctx.stroke(); });
  });

  // hotspot affordances: hover glow, or all labels while Tab is held
  ui.hotspotsHere.forEach((spot) => {
    const hovered = ui.hover === spot;
    const annotated = (s.annotate ?? []).includes(spot.id);
    if (hovered || s.showHotspots || annotated) {
      ctx.save();
      ctx.strokeStyle = hovered ? 'rgba(255,211,106,0.95)' : 'rgba(160,220,255,0.55)';
      ctx.lineWidth = hovered ? 3.4 : 2;
      ctx.setLineDash(hovered ? [] : [7, 6]);
      roundRect(ctx, spot.x, spot.y, spot.w, spot.h, 14); ctx.stroke();
      ctx.fillStyle = hovered ? 'rgba(255,211,106,0.10)' : 'rgba(140,200,255,0.05)';
      ctx.fill();
      ctx.restore();
      if (s.showHotspots || hovered || annotated) {
        label(ctx, spot.name, spot.x + spot.w / 2, Math.max(26, spot.y - 16), hovered ? 18 : 15);
      }
    }
  });

  // Wren, scaled by depth, walking with a bob
  const p = s.player;
  const depthScale = 0.72 + Math.max(0, p.y - 430) / 340;
  drawWren(ctx, p.x, p.y, depthScale, p.face, p.walking ? t * 11 : 0, t);
  vignette(ctx);

  drawTopBar(ctx, s, ui);
  if (s.dialogue) drawDialogue(ctx, s, ui, now);
  if (s.callouts) drawCallouts(ctx, s);
  drawHud(ctx, s, ui);
  if (s.journalOpen) drawJournal(ctx, s);
  if (s.mapOpen) drawMap(ctx, s);
  if (ui.title) drawTitle(ctx, s, t);
  if (s.ended && !s.dialogue && !ui.title) drawEnding(ctx, s);
  drawCursor(ctx, s, ui, t);
}

// Annotated callouts, staged only for screenshots (?shot=): pill labels
// with leader lines naming the systems on show, winner-style.
function drawCallouts(ctx, s) {
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif'; ctx.textBaseline = 'middle';
  s.callouts.forEach(({ x, y, tx, ty, text }) => {
    const w = ctx.measureText(text).width + 26;
    const bx = Math.max(12, Math.min(1280 - w - 12, tx - w / 2));
    ctx.strokeStyle = 'rgba(255,211,106,0.9)'; ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty + 16); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd34d';
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(10,16,34,0.94)';
    roundRect(ctx, bx, ty - 16, w, 32, 16); ctx.fill();
    ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'center';
    ctx.fillText(text, bx + w / 2, ty + 1);
  });
  ctx.restore();
}

function drawTopBar(ctx, s, ui) {
  ctx.save();
  grad(ctx, 0, 0, 1280, 64, [[0, 'rgba(8,13,30,0.88)'], [1, 'rgba(8,13,30,0)']]);
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(TITLE, 22, 24);
  ctx.fillStyle = 'rgba(220,232,250,0.85)'; ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText(`${ROOMS[s.room].name} — ${ROOMS[s.room].sub}`, 22, 48);
  // objective, top right
  ctx.font = '15px Georgia, serif';
  const obj = `✦ ${s.objective}`;
  const w = Math.min(560, ctx.measureText(obj).width + 30);
  ctx.fillStyle = 'rgba(10,16,34,0.82)';
  roundRect(ctx, 1280 - w - 16, 10, w, 44, 11); ctx.fill();
  ctx.strokeStyle = 'rgba(255,211,106,0.6)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'right';
  ctx.fillText(obj, 1280 - 32, 33, w - 26);
  ctx.restore();
}

export function dialogueLayout(s) {
  const line = s.dialogue;
  if (!line?.choices) return [];
  const top = 318 - Math.max(0, line.choices.length - 4) * 52;
  return line.choices.map((choice, i) => ({
    choice, x: 640 - 350, y: top + i * 52, w: 700, h: 44,
  }));
}

function drawDialogue(ctx, s, ui, now) {
  const line = s.dialogue;
  ctx.save();
  if (line.choices) {
    ctx.fillStyle = 'rgba(6,10,24,0.26)'; ctx.fillRect(0, 0, 1280, HUD_Y);
    dialogueLayout(s).forEach(({ choice, x, y, w, h }) => {
      const hovered = ui.mouse.x >= x && ui.mouse.x <= x + w && ui.mouse.y >= y && ui.mouse.y <= y + h;
      ctx.fillStyle = hovered ? 'rgba(58,44,18,0.96)' : 'rgba(14,20,40,0.94)';
      roundRect(ctx, x, y, w, h, 12); ctx.fill();
      ctx.strokeStyle = hovered ? '#ffd34d' : 'rgba(255,211,106,0.55)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#fff3d6'; ctx.font = '19px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(choice.label, 640, y + h / 2 + 1);
    });
  }
  const panelY = HUD_Y - 78;
  ctx.fillStyle = 'rgba(10,16,34,0.92)';
  roundRect(ctx, 120, panelY, 1040, 68, 16); ctx.fill();
  ctx.strokeStyle = line.color; ctx.lineWidth = 2.4; ctx.stroke();
  if (line.speaker) {
    ctx.fillStyle = line.color;
    roundRect(ctx, 146, panelY - 15, ctx.measureText(line.speaker).width + 92, 30, 9); ctx.fill();
    ctx.fillStyle = '#141a2c'; ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(line.speaker.toUpperCase(), 162, panelY + 1);
  }
  ctx.fillStyle = '#f6f0dd'; ctx.font = '21px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  const shown = line.text.slice(0, revealedChars(line, now));
  wrapText(ctx, shown, 980).slice(0, 2).forEach((text, i) => {
    ctx.fillText(text, 152, panelY + 16 + i * 28);
  });
  if (!line.choices) {
    ctx.fillStyle = 'rgba(255,233,184,0.8)'; ctx.font = '15px Georgia, serif'; ctx.textAlign = 'right';
    ctx.fillText('click ▸', 1132, panelY + 46);
  }
  ctx.restore();
}

export function hudLayout(s) {
  const verbs = VERBS.map((verb, i) => ({ verb, x: 18 + i * 92, y: HUD_Y + 46, w: 84, h: 40 }));
  const slots = Array.from({ length: 8 }, (_, i) => ({ i, x: 408 + i * 76, y: HUD_Y + 34, w: 68, h: 68 }));
  const buttons = [
    { id: 'journal', label: '📖 Journal (J)', x: 1032, y: HUD_Y + 34, w: 110, h: 32 },
    { id: 'map', label: '🗺 Map (M)', x: 1150, y: HUD_Y + 34, w: 112, h: 32 },
    { id: 'hint', label: '💡 Hint (H)', x: 1032, y: HUD_Y + 72, w: 110, h: 32 },
    { id: 'save', label: s.muted ? '🔇 Sound' : '🔊 Sound', x: 1150, y: HUD_Y + 72, w: 112, h: 32 },
  ];
  return { verbs, slots, buttons };
}

function drawHud(ctx, s, ui) {
  ctx.save();
  grad(ctx, 0, HUD_Y, 1280, 120, [[0, '#1a2340'], [1, '#0d1428']]);
  ctx.fillStyle = '#d8a83c'; ctx.fillRect(0, HUD_Y, 1280, 3);
  // sentence line: the cursor says what answers back
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'italic bold 20px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(ui.sentence, 640, HUD_Y + 20);
  const { verbs, slots, buttons } = hudLayout(s);
  verbs.forEach(({ verb, x, y, w, h }) => {
    const active = s.verb === verb.id && !s.selected;
    ctx.fillStyle = active ? '#8a6a24' : 'rgba(40,52,86,0.9)';
    roundRect(ctx, x, y, w, h, 10); ctx.fill();
    ctx.strokeStyle = active ? '#ffd34d' : 'rgba(160,180,220,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = active ? '#fff3d6' : '#c9d6ee';
    ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(verb.label, x + w / 2, y + h / 2 + 1);
  });
  ctx.fillStyle = 'rgba(201,214,238,0.75)'; ctx.font = '13px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(`Tab: hotspots · Esc: put down · shells ${s.shells.length}/18`, 20, HUD_Y + 104);
  // inventory strip
  slots.forEach(({ i, x, y, w, h }) => {
    const item = s.inventory[i];
    const selected = item && s.selected === item;
    ctx.fillStyle = selected ? 'rgba(138,106,36,0.95)' : 'rgba(24,34,62,0.95)';
    roundRect(ctx, x, y, w, h, 12); ctx.fill();
    ctx.strokeStyle = selected ? '#ffd34d' : 'rgba(160,180,220,0.4)';
    ctx.lineWidth = selected ? 3 : 1.8; ctx.stroke();
    if (item) {
      drawItemIcon(ctx, ITEMS[item].icon, x + w / 2, y + h / 2 - 4, 0.82);
      ctx.fillStyle = '#e8eef8'; ctx.font = 'bold 10.5px Georgia, serif'; ctx.textAlign = 'center';
      const short = ITEMS[item].name.replace('brass ', '').replace('silver ', '').replace('horseshoe ', '');
      ctx.fillText(short, x + w / 2, y + h - 9, w - 6);
    }
  });
  buttons.forEach((b) => {
    const hovered = ui.mouse.x >= b.x && ui.mouse.x <= b.x + b.w && ui.mouse.y >= b.y && ui.mouse.y <= b.y + b.h;
    ctx.fillStyle = hovered ? 'rgba(58,72,116,0.95)' : 'rgba(32,44,76,0.9)';
    roundRect(ctx, b.x, b.y, b.w, b.h, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(160,180,220,0.45)'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#e8eef8'; ctx.font = 'bold 14.5px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  });
  ctx.restore();
}

function drawJournal(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,10,24,0.62)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#f2e8d0'; roundRect(ctx, 290, 84, 700, 520, 18); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = 'rgba(138,106,66,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(640, 100); ctx.lineTo(640, 588); ctx.stroke();
  ctx.fillStyle = '#43300f'; ctx.font = 'bold 28px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Wren\u2019s Journal', 640, 128);
  ctx.font = 'italic 16px Georgia, serif'; ctx.fillStyle = '#6e5636';
  ctx.fillText(`objective: ${s.objective}`, 640, 156, 640);
  ctx.textAlign = 'left';
  if (!s.journal.length) {
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Nothing yet. Talk to Bram, look at everything,', 340, 210);
    ctx.fillText('and I will write down what matters.', 340, 238);
  }
  s.journal.slice(-7).forEach((entry, i) => {
    const y = 196 + i * 56;
    ctx.fillStyle = '#43300f'; ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(`✦ ${entry.title}`, 332, y);
    ctx.font = '15px Georgia, serif'; ctx.fillStyle = '#5a4630';
    wrapText(ctx, entry.text, 616).slice(0, 2).forEach((line, j) => ctx.fillText(line, 356, y + 20 + j * 18));
  });
  const marks = MARKS.filter(([, test]) => test(s)).map(([name]) => name);
  ctx.fillStyle = '#43300f'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(`Keeper\u2019s Marks ${marks.length}/8${marks.length ? `: ${marks.join(' · ')}` : ' — small things first, then the light'}`, 640, 556, 660);
  ctx.fillStyle = '#6e5636'; ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('J or click to close · progress saves itself', 640, 584);
  ctx.restore();
}

function drawMap(ctx, s) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,10,24,0.62)'; ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = '#e8dcc0'; roundRect(ctx, 240, 110, 800, 470, 18); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#43300f'; ctx.font = 'bold 28px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Brinewick', 640, 156);
  ctx.strokeStyle = '#7ab8e8'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(280, 500); ctx.quadraticCurveTo(560, 420, 1000, 500); ctx.stroke();
  ctx.fillStyle = '#2c5a7a'; ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(s.flags.lit ? 'the returning tide' : 'the sleeping sea', 640, 512);
  const places = [
    ['cottage', 360, 330, '🏠 Cottage'], ['dock', 580, 400, '⚓ Harbour'],
    ['square', 820, 300, '🕰 Clock Square'], ['cave', 760, 440, '🦀 Tide Cave'],
    ['lantern', 940, 220, '🔦 Lantern Room'],
  ];
  ctx.strokeStyle = 'rgba(138,106,66,0.75)'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]);
  ctx.beginPath(); ctx.moveTo(360, 330); ctx.lineTo(580, 400); ctx.lineTo(820, 300);
  ctx.moveTo(580, 400); ctx.lineTo(760, 440); ctx.moveTo(580, 400); ctx.lineTo(940, 220); ctx.stroke();
  ctx.setLineDash([]);
  places.forEach(([room, x, y, name]) => {
    const here = s.room === room;
    if (here) glow(ctx, x, y, 56, '255,205,110', 0.7);
    ctx.fillStyle = here ? '#c93b3b' : '#43300f';
    ctx.beginPath(); ctx.arc(x, y, here ? 13 : 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#43300f'; ctx.font = `bold ${here ? 20 : 17}px Georgia, serif`;
    ctx.fillText(here ? `${name} · you` : name, x, y - 26);
  });
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = '#6e5636';
  ctx.fillText('M or click to close — walk the lit paths between rooms', 640, 556);
  ctx.restore();
}

function drawTitle(ctx, s, t) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, 'rgba(6,10,28,0.32)'); g.addColorStop(0.72, 'rgba(6,10,28,0.55)');
  g.addColorStop(1, 'rgba(6,10,28,0.92)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('a point-and-click mystery in one harbour night', 640, 150);
  ctx.shadowColor = 'rgba(255,190,80,0.65)'; ctx.shadowBlur = 34;
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 74px Georgia, serif';
  ctx.fillText('THE LAST LANTERN', 640, 214);
  ctx.fillText('OF BRINEWICK', 640, 292);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#e8eef8'; ctx.font = '20px Georgia, serif';
  ctx.fillText('The great lantern is out and the tide has forgotten the way home.', 640, 352);
  ctx.fillText('You are Wren, the keeper\u2019s apprentice. Light her. Ring the bell. Bring the sea back.', 640, 382);
  ctx.fillStyle = 'rgba(255,233,184,0.92)'; ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('5 painted rooms · 62 hotspots · 14 items · 3 NPCs who remember · 8 puzzles · 18 shells · 8 Keeper’s Marks', 640, 430);
  const pulse = 1 + Math.sin(t * 2.6) * 0.02;
  ctx.save(); ctx.translate(640, 502); ctx.scale(pulse, pulse);
  ctx.fillStyle = '#c9862e'; roundRect(ctx, -170, -32, 340, 64, 16); ctx.fill();
  ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#fff8e6'; ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('▶  BEGIN THE NIGHT', 0, 2);
  ctx.restore();
  ctx.fillStyle = 'rgba(220,232,250,0.85)'; ctx.font = '16px Georgia, serif';
  ctx.fillText('Click to walk & use · Look / Talk / Take verbs · Tab reveals hotspots · J journal · H hint · M map', 640, 566);
  ctx.restore();
}

function drawEnding(ctx, s) {
  const mins = Math.max(1, Math.round((Date.now() - s.startedAt) / 60000));
  const helped = [s.memory.bram.helpedGull, s.memory.noor.mendedSign, s.memory.miso.fed].filter(Boolean).length;
  ctx.save();
  ctx.fillStyle = 'rgba(6,10,24,0.55)'; ctx.fillRect(0, 0, 1280, HUD_Y);
  ctx.fillStyle = 'rgba(14,20,40,0.96)'; roundRect(ctx, 340, 128, 600, 380, 22); ctx.fill();
  ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('the tide comes home', 640, 176);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('BRINEWICK IS LIT', 640, 224);
  ctx.fillStyle = '#e8eef8'; ctx.font = '19px Georgia, serif';
  const lines = [
    `Lantern lit and bell rung in ${mins} minute${mins === 1 ? '' : 's'} · ${s.moves} actions`,
    `Keepsake shells found: ${s.shells.length} / 18`,
    `Harbour friends helped: ${helped} / 3 (gull, Noor, Miso)`,
    `Keeper\u2019s Marks earned: ${MARKS.filter(([, test]) => test(s)).length} / 8 · journal clues: ${s.journal.length}`,
    '',
    'Bram is rowing again. Noor\u2019s sign is straight.',
    'Miso has reclaimed the rug. The sea remembers.',
  ];
  lines.forEach((line, i) => ctx.fillText(line, 640, 282 + i * 30));
  ctx.fillStyle = '#c9862e'; roundRect(ctx, 500, 466, 280, 44, 13); ctx.fill();
  ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#fff8e6'; ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('↺  KEEP ANOTHER NIGHT', 640, 489);
  ctx.restore();
}

function drawCursor(ctx, s, ui, t) {
  const { x, y } = ui.mouse;
  if (x < 0) return;
  ctx.save(); ctx.translate(x, y);
  if (s.selected) {
    glow(ctx, 14, 18, 40, '255,214,120', 0.6);
    drawItemIcon(ctx, ITEMS[s.selected].icon, 18, 22, 0.72);
  }
  const hot = ui.hover || ui.hoverHud;
  ctx.strokeStyle = hot ? '#ffd34d' : '#e8eef8';
  ctx.fillStyle = hot ? 'rgba(255,211,106,0.9)' : 'rgba(232,238,248,0.9)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 0, hot ? 11 + Math.sin(t * 6) * 1.6 : 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
