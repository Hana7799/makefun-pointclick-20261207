// rooms-town.js — Clock Square: the stopped clocktower, Noor's oil stall,
// the fountain with something brass in it, and the moonpetal planter.

import { grad, glow, stars, moon, brush, planks, roundRect, fireflies, seeded, stoneWall } from './paint.js';
import { drawNoor, drawPigeons } from './characters.js';

function houses(ctx, t) {
  const row = [
    [330, 250, 150, 220, '#3a3f63', '#262b47'], [486, 282, 132, 188, '#4a3a5e', '#2e2440'],
    [624, 262, 146, 208, '#35486b', '#22304e'], [776, 296, 120, 174, '#503f57', '#332840'],
  ];
  row.forEach(([x, y, w, h, wall, roof], bi) => {
    ctx.fillStyle = wall; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = roof;
    ctx.beginPath(); ctx.moveTo(x - 10, y + 4); ctx.lineTo(x + w / 2, y - 58); ctx.lineTo(x + w + 10, y + 4); ctx.closePath(); ctx.fill();
    const rnd = seeded(bi * 31 + 7);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const litWin = rnd() > 0.42;
      ctx.fillStyle = litWin ? '#ffcf7d' : '#1a2440';
      const wx = x + 18 + c * (w - 36) / 2 - 11, wy = y + 26 + r * 56;
      roundRect(ctx, wx, wy, 24, 34, 9); ctx.fill();
      if (litWin) glow(ctx, wx + 12, wy + 17, 30, '255,200,110', 0.35);
    }
  });
  // string lights across the square
  ctx.strokeStyle = 'rgba(20,26,48,0.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(300, 210); ctx.quadraticCurveTo(640, 300, 980, 214); ctx.stroke();
  for (let i = 0; i <= 18; i++) {
    const u = i / 18;
    const x = (1 - u) * (1 - u) * 300 + 2 * (1 - u) * u * 640 + u * u * 980;
    const y = (1 - u) * (1 - u) * 210 + 2 * (1 - u) * u * 300 + u * u * 214;
    const cols = ['#ffd34d', '#ff8c6e', '#7ee0c2', '#ffb8d9'];
    glow(ctx, x, y + 8, 17, '255,210,130', 0.5);
    ctx.fillStyle = cols[i % 4];
    ctx.beginPath(); ctx.arc(x, y + 8, 4.6, 0, Math.PI * 2); ctx.fill();
  }
}

function clocktower(ctx, s, t) {
  stoneWall(ctx, 138, 196, 176, 316, '#4c5468');
  ctx.fillStyle = '#333c54'; ctx.fillRect(126, 178, 200, 24);
  ctx.fillStyle = '#26304a';
  ctx.beginPath(); ctx.moveTo(118, 182); ctx.lineTo(226, 66); ctx.lineTo(334, 182); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c93b3b'; ctx.fillRect(222, 40, 8, 34);
  ctx.beginPath(); ctx.moveTo(230, 42); ctx.lineTo(262, 50 + Math.sin(t * 3) * 3); ctx.lineTo(230, 60); ctx.fill();
  // the great clock, stopped at lantern-out (or running again at the end)
  glow(ctx, 226, 262, 96, '255,225,170', 0.4);
  ctx.fillStyle = '#d8a83c'; ctx.beginPath(); ctx.arc(226, 262, 66, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f6ecd2'; ctx.beginPath(); ctx.arc(226, 262, 58, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.fillStyle = '#2c3244';
    ctx.beginPath(); ctx.arc(226 + Math.sin(a) * 48, 262 - Math.cos(a) * 48, i % 3 ? 2.4 : 4, 0, Math.PI * 2); ctx.fill();
  }
  const mins = s.flags.lit ? (t * 2) % 60 : 47;
  const hrs = s.flags.lit ? 11 + (t / 180) % 1 : 11.78;
  ctx.strokeStyle = '#20263a'; ctx.lineCap = 'round';
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(226, 262);
  ctx.lineTo(226 + Math.sin(hrs * Math.PI / 6) * 32, 262 - Math.cos(hrs * Math.PI / 6) * 32); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(226, 262);
  ctx.lineTo(226 + Math.sin(mins * Math.PI / 30) * 46, 262 - Math.cos(mins * Math.PI / 30) * 46); ctx.stroke();
  ctx.fillStyle = '#c93b3b'; ctx.beginPath(); ctx.arc(226, 262, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c1c0c'; roundRect(ctx, 192, 420, 68, 92, 28); ctx.fill();
  ctx.fillStyle = '#ffcf7d'; roundRect(ctx, 208, 382, 36, 30, 8); ctx.fill();
}

function fountain(ctx, s, t) {
  const cx = 595;
  shadowEllipse(ctx, cx, 540, 196, 30);
  stoneWall(ctx, cx - 178, 462, 356, 66, '#55617c');
  ctx.fillStyle = '#6a7690'; ctx.beginPath(); ctx.ellipse(cx, 464, 182, 30, 0, 0, Math.PI * 2); ctx.fill();
  const water = ctx.createRadialGradient(cx, 458, 20, cx, 464, 180);
  water.addColorStop(0, '#3a6a9e'); water.addColorStop(1, '#1d3f63');
  ctx.fillStyle = water; ctx.beginPath(); ctx.ellipse(cx, 464, 166, 25, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 20; i++) {
    const x = cx - 150 + ((i * 67) % 300), y = 452 + ((i * 29) % 24);
    ctx.strokeStyle = `rgba(200,230,255,${0.2 + 0.3 * Math.abs(Math.sin(t * 2 + i))})`;
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y); ctx.stroke();
  }
  // centre statue: a keeper holding a lantern high
  ctx.fillStyle = '#7d8aa8'; ctx.fillRect(cx - 16, 392, 32, 66);
  ctx.beginPath(); ctx.ellipse(cx, 392, 44, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#93a2c0';
  ctx.beginPath(); ctx.moveTo(cx - 17, 392); ctx.quadraticCurveTo(cx - 12, 322, cx, 312);
  ctx.quadraticCurveTo(cx + 13, 322, cx + 17, 392); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, 300, 15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#93a2c0'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx + 10, 330); ctx.lineTo(cx + 40, 292); ctx.stroke();
  glow(ctx, cx + 48, 282, 46, '255,214,120', 0.65);
  ctx.fillStyle = '#ffe9a8'; roundRect(ctx, cx + 36, 264, 24, 34, 6); ctx.fill();
  ctx.strokeStyle = '#4c5468'; ctx.lineWidth = 3; ctx.stroke();
  // falling water arcs
  ctx.strokeStyle = 'rgba(190,225,255,0.65)'; ctx.lineWidth = 3;
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx + side * 30, 398);
      ctx.quadraticCurveTo(cx + side * (86 + i * 26), 416,
        cx + side * (104 + i * 30), 458 + Math.sin(t * 7 + i) * 2); ctx.stroke();
    }
  });
  // the brass cog glinting under the grate
  if (!s.flags.cogTaken) {
    const gx = 700, gy = 486;
    glow(ctx, gx, gy, 34, '255,214,120', 0.55 + 0.3 * Math.sin(t * 3));
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(0.4);
    ctx.fillStyle = '#d8a83c';
    for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.fillRect(-4, -19, 8, 10); }
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1d3f63'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(20,28,48,0.8)'; ctx.lineWidth = 3.4;
    [-14, 0, 14].forEach((dx) => { ctx.beginPath(); ctx.moveTo(gx + dx, gy - 22); ctx.lineTo(gx + dx, gy + 22); ctx.stroke(); });
  }
}

function shadowEllipse(ctx, x, y, rx, ry) {
  ctx.fillStyle = 'rgba(4,8,20,0.35)';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
}

function stall(ctx, s, t) {
  // counter + posts
  planks(ctx, 936, 428, 264, 86, '#7a5636', '#4a3018', 3);
  ctx.fillStyle = '#3d2a16'; ctx.fillRect(946, 300, 14, 214); ctx.fillRect(1176, 300, 14, 214);
  // striped awning
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#e8e0cc' : '#c94f7c';
    ctx.beginPath();
    ctx.moveTo(922 + i * 36, 306); ctx.lineTo(958 + i * 36, 306);
    ctx.lineTo(946 + i * 36, 252); ctx.lineTo(934 + i * 36, 252); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(20,16,40,0.25)'; ctx.fillRect(922, 298, 288, 10);
  // oil bottles + lamps on the counter, all glowing
  const cols = ['#f2a81c', '#e07b2a', '#ffd34d', '#c9862e', '#f59a3c'];
  cols.forEach((c, i) => {
    const x = 962 + i * 46;
    glow(ctx, x + 13, 402, 34, '255,190,95', 0.5);
    ctx.fillStyle = c; roundRect(ctx, x, 382, 27, 48, 9); ctx.fill();
    ctx.fillStyle = '#6e452a'; ctx.fillRect(x + 9, 368, 9, 16);
    ctx.fillStyle = 'rgba(255,255,240,0.75)'; ctx.fillRect(x + 5, 388, 5, 34);
  });
  // hanging lanterns
  [986, 1068, 1150].forEach((x, i) => {
    const sway = Math.sin(t * 1.6 + i * 2) * 4;
    ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, 306); ctx.lineTo(x + sway, 338); ctx.stroke();
    glow(ctx, x + sway, 358, 48, '255,205,110', 0.65);
    ctx.fillStyle = '#ffe9a8'; roundRect(ctx, x + sway - 14, 338, 28, 40, 9); ctx.fill();
    ctx.strokeStyle = '#54391d'; ctx.lineWidth = 3; ctx.stroke();
  });
  // the crooked sign (straight once mended with rope)
  ctx.save(); ctx.translate(1062, 244);
  ctx.rotate(s.flags.signFixed ? 0 : 0.24 + Math.sin(t * 1.8) * 0.02);
  planks(ctx, -112, -26, 224, 52, '#8a6a42', '#54391d', 2);
  ctx.strokeStyle = '#33200e'; ctx.lineWidth = 4; ctx.strokeRect(-112, -26, 224, 52);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 25px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('NOOR · LAMP OIL', 0, 9);
  ctx.restore();
  if (!s.flags.signFixed) {
    ctx.strokeStyle = '#d8be96'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(962, 232); ctx.lineTo(952, 300); ctx.stroke();
  }
  // barrels of lamp oil
  [1086, 1150].forEach((x, i) => {
    ctx.fillStyle = i ? '#6b4a2e' : '#7a5636';
    ctx.beginPath(); ctx.ellipse(x, 494, 34, 42, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33200e'; ctx.lineWidth = 4;
    [462, 494, 526].forEach((y) => { ctx.beginPath(); ctx.ellipse(x, y, 34 - Math.abs(y - 494) * 0.16, 8, 0, 0, Math.PI); ctx.stroke(); });
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('OIL', x, 500);
  });
}

export function paintSquare(ctx, s, t) {
  grad(ctx, 0, 0, 1280, 400, [[0, '#101c42'], [0.6, '#27386b'], [1, '#4a4a7d']]);
  stars(ctx, 777, 130, 1280, 260, t);
  moon(ctx, 1130, 86, 34);
  houses(ctx, t);
  clocktower(ctx, s, t);
  // cobbled square
  grad(ctx, 0, 470, 1280, 130, [[0, '#3d4560'], [1, '#252c44']]);
  const rnd = seeded(99);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 1280, y = 478 + rnd() * 116, w = 26 + rnd() * 44;
    ctx.strokeStyle = `rgba(160,180,220,${0.08 + rnd() * 0.12})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.24, 0, 0, Math.PI * 2); ctx.stroke();
  }
  brush(ctx, 41, 0, 470, 1280, 130, ['#55617c', '#1c2338'], 60, 54);
  // lane back to the harbour, left
  ctx.fillStyle = '#141d36'; ctx.fillRect(0, 396, 92, 118);
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.save(); ctx.translate(46, 452); ctx.rotate(-Math.PI / 2);
  ctx.fillText('← HARBOUR', 0, 5); ctx.restore();
  glow(ctx, 60, 420, 50, '255,205,110', 0.4);
  // noticeboard
  ctx.fillStyle = '#3d2a16'; ctx.fillRect(392, 418, 12, 96); ctx.fillRect(448, 418, 12, 96);
  planks(ctx, 356, 306, 140, 118, '#6b4a2e', '#43300f', 3);
  ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 4; ctx.strokeRect(356, 306, 140, 118);
  const notes = [
    [366, 318, 52, 62, '#f2e8d0', -0.05], [428, 314, 56, 72, '#ffe9b8', 0.04],
    [376, 388, 46, 30, '#d8e8f2', 0.03], [434, 394, 48, 26, '#f2d8e0', -0.04],
  ];
  notes.forEach(([x, y, w, h, c, r]) => {
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(r);
    ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = 'rgba(90,70,50,0.6)'; ctx.lineWidth = 1.6;
    for (let ly = -h / 2 + 12; ly < h / 2 - 6; ly += 9) {
      ctx.beginPath(); ctx.moveTo(-w / 2 + 6, ly); ctx.lineTo(w / 2 - 6 - (ly % 17), ly); ctx.stroke();
    }
    ctx.fillStyle = '#c93b3b'; ctx.beginPath(); ctx.arc(0, -h / 2 + 5, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('NOTICES', 426, 300);
  // moonpetal planter
  ctx.fillStyle = '#5a3f24'; roundRect(ctx, 116, 492, 178, 44, 8); ctx.fill();
  planks(ctx, 116, 492, 178, 44, '#7a5636', '#4a3018', 2);
  for (let i = 0; i < 7; i++) {
    const x = 138 + i * 24, sway = Math.sin(t * 1.4 + i * 1.8) * 3;
    ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x, 496); ctx.quadraticCurveTo(x + sway, 466, x + sway * 1.6, 448); ctx.stroke();
    ctx.fillStyle = '#4a9e5c';
    ctx.beginPath(); ctx.ellipse(x - 8, 472, 10, 5, -0.6, 0, Math.PI * 2); ctx.fill();
    if (!(s.flags.petalTaken && i === 3)) {
      glow(ctx, x + sway * 1.6, 444, 26, '210,190,255', 0.55);
      ctx.fillStyle = '#e6dcff';
      for (let p = 0; p < 5; p++) {
        const a = p * Math.PI * 2 / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.ellipse(x + sway * 1.6 + Math.cos(a) * 9, 444 + Math.sin(a) * 9, 8, 5, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffd34d';
      ctx.beginPath(); ctx.arc(x + sway * 1.6, 444, 4.6, 0, Math.PI * 2); ctx.fill();
    }
  }
  fountain(ctx, s, t);
  stall(ctx, s, t);
  drawNoor(ctx, 900, 514, t);
  drawPigeons(ctx, 706, 522, t);
  fireflies(ctx, 3131, t, 10, 500);
}
