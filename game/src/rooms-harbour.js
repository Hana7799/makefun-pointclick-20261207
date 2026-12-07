// rooms-harbour.js — the two harbour paintings: the dock at moonrise and
// the keeper's cottage interior. Layered silhouettes, lit windows, and a
// lighthouse whose dark lens is the whole mystery in one glance.

import { grad, glow, stars, moon, brush, planks, roundRect, fireflies, seeded } from './paint.js';
import { drawBram, drawCat, drawGull } from './characters.js';

function sea(ctx, t, lit) {
  grad(ctx, 0, 302, 1280, 196, [[0, '#1d3a5f'], [0.5, '#17304f'], [1, '#10233c']]);
  const rnd = seeded(77);
  for (let i = 0; i < 90; i++) {
    const y = 312 + rnd() * 172, x = rnd() * 1280, len = 18 + rnd() * 70;
    const shimmer = 0.1 + 0.3 * Math.abs(Math.sin(t * 1.1 + i * 1.9));
    ctx.strokeStyle = `rgba(190,220,255,${shimmer})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 3, x + len, y); ctx.stroke();
  }
  // moon path on the water
  for (let i = 0; i < 26; i++) {
    const y = 318 + i * 7, w = 26 + i * 5 + Math.sin(t * 2 + i) * 12;
    ctx.fillStyle = `rgba(255,246,205,${0.16 - i * 0.004})`;
    ctx.fillRect(268 - w / 2, y, w, 3.4);
  }
  if (lit) { // the returned lantern paints a second, golden road
    for (let i = 0; i < 22; i++) {
      const y = 330 + i * 8, w = 30 + i * 9;
      ctx.fillStyle = `rgba(255,205,105,${0.2 - i * 0.007})`;
      ctx.fillRect(880 - w / 2, y, w, 4);
    }
  }
  brush(ctx, 31, 0, 302, 1280, 196, ['#2a4d7a', '#122a47', '#3a6396'], 80, 60);
}

function boat(ctx, x, y, s, hull, t, phase) {
  const bob = Math.sin(t * 1.2 + phase) * 3;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -118); ctx.stroke();
  ctx.fillStyle = 'rgba(240,234,218,0.92)';
  ctx.beginPath(); ctx.moveTo(4, -114); ctx.quadraticCurveTo(52, -70, 6, -22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(214,205,182,0.9)';
  ctx.beginPath(); ctx.moveTo(-4, -104); ctx.quadraticCurveTo(-40, -66, -5, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = hull;
  ctx.beginPath(); ctx.moveTo(-72, -18); ctx.lineTo(76, -18); ctx.lineTo(52, 16);
  ctx.quadraticCurveTo(0, 28, -50, 16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.85)'; ctx.fillRect(-72, -22, 148, 6);
  ctx.restore();
}

function lighthouse(ctx, t, lit, doorOpen) {
  // rocks
  ctx.fillStyle = '#2a3049';
  ctx.beginPath(); ctx.moveTo(862, 600); ctx.lineTo(900, 452); ctx.lineTo(980, 408);
  ctx.lineTo(1090, 436); ctx.lineTo(1180, 520); ctx.lineTo(1200, 600); ctx.closePath(); ctx.fill();
  brush(ctx, 9, 862, 408, 338, 192, ['#46506e', '#1c2238', '#5a688c'], 70, 52);
  // tower, red and cream bands, tapering
  const bands = ['#e8e0cc', '#c93b3b', '#e8e0cc', '#c93b3b', '#e8e0cc'];
  for (let i = 0; i < 5; i++) {
    const y0 = 468 - i * 62, y1 = y0 - 62;
    const w0 = 118 - i * 9, w1 = 118 - (i + 1) * 9;
    ctx.fillStyle = bands[i];
    ctx.beginPath(); ctx.moveTo(1000 - w0 / 2, y0); ctx.lineTo(1000 + w0 / 2, y0);
    ctx.lineTo(1000 + w1 / 2, y1); ctx.lineTo(1000 - w1 / 2, y1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(20,26,48,0.22)';
    ctx.beginPath(); ctx.moveTo(1000 + w0 * 0.18, y0); ctx.lineTo(1000 + w0 / 2, y0);
    ctx.lineTo(1000 + w1 / 2, y1); ctx.lineTo(1000 + w1 * 0.18, y1); ctx.closePath(); ctx.fill();
  }
  // little windows up the tower
  [420, 356, 292].forEach((y, i) => {
    ctx.fillStyle = i === 1 ? '#ffd98a' : '#22304e';
    roundRect(ctx, 988, y, 24, 34, 10); ctx.fill();
    ctx.strokeStyle = '#3a2c18'; ctx.lineWidth = 3; ctx.stroke();
    if (i === 1) glow(ctx, 1000, y + 17, 44, '255,205,110', 0.4);
  });
  // gallery + lamp room
  ctx.fillStyle = '#26304a'; ctx.fillRect(938, 150, 124, 14);
  ctx.strokeStyle = '#161f36'; ctx.lineWidth = 3;
  for (let x = 944; x <= 1056; x += 14) { ctx.beginPath(); ctx.moveTo(x, 150); ctx.lineTo(x, 128); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(940, 128); ctx.lineTo(1060, 128); ctx.stroke();
  if (lit) {
    const beam = ctx.createLinearGradient(1000, 104, 120, 220);
    beam.addColorStop(0, 'rgba(255,224,150,0.75)'); beam.addColorStop(1, 'rgba(255,224,150,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(1000, 92); ctx.lineTo(90, 150); ctx.lineTo(90, 320); ctx.lineTo(1000, 118); ctx.closePath(); ctx.fill();
    glow(ctx, 1000, 104, 150, '255,214,120', 0.85);
  }
  grad(ctx, 962, 76, 76, 54, [[0, lit ? '#ffeeb8' : '#33415e'], [1, lit ? '#ffb84d' : '#1d2942']]);
  ctx.strokeStyle = '#161f36'; ctx.lineWidth = 4; ctx.strokeRect(962, 76, 76, 54);
  ctx.beginPath(); ctx.moveTo(987, 76); ctx.lineTo(987, 130); ctx.moveTo(1013, 76); ctx.lineTo(1013, 130); ctx.stroke();
  ctx.fillStyle = '#c93b3b';
  ctx.beginPath(); ctx.moveTo(948, 78); ctx.lineTo(1000, 34); ctx.lineTo(1052, 78); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a2626'; ctx.fillRect(996, 22, 8, 16);
  // door at the base
  ctx.fillStyle = doorOpen ? '#120e08' : '#4a3018';
  roundRect(ctx, 964, 402, 72, 108, 30); ctx.fill();
  ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 4; ctx.stroke();
  if (!doorOpen) {
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
    [982, 1000, 1018].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, 410); ctx.lineTo(x, 506); ctx.stroke(); });
    ctx.fillStyle = '#d8a83c'; ctx.beginPath(); ctx.arc(1022, 462, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1018, 462, 8, 14);
  } else glow(ctx, 1000, 462, 70, '255,205,110', 0.35);
}

export function paintDock(ctx, s, t) {
  grad(ctx, 0, 0, 1280, 330, [[0, '#0b1533'], [0.55, '#1b2c56'], [1, '#3a4a7d']]);
  stars(ctx, 1234, 170, 1280, 300, t);
  moon(ctx, 268, 104, 46);
  // far headland + village silhouettes with lit windows
  ctx.fillStyle = '#16223f';
  ctx.beginPath(); ctx.moveTo(0, 330); ctx.lineTo(0, 252); ctx.lineTo(150, 222);
  ctx.lineTo(330, 262); ctx.lineTo(560, 292); ctx.lineTo(760, 306); ctx.lineTo(1280, 322);
  ctx.lineTo(1280, 330); ctx.closePath(); ctx.fill();
  const rnd = seeded(55);
  for (let i = 0; i < 26; i++) {
    const x = 20 + rnd() * 700, y = 252 + rnd() * 52;
    ctx.fillStyle = rnd() > 0.35 ? 'rgba(255,205,120,0.9)' : 'rgba(140,170,220,0.5)';
    ctx.fillRect(x, y, 5, 7);
  }
  sea(ctx, t, s.flags.lit);
  boat(ctx, 196, 392, 0.82, '#7a3b2e', t, 0);
  boat(ctx, 470, 356, 0.55, '#2e5a6e', t, 2.2);
  boat(ctx, 716, 372, 0.62, '#5a4a7a', t, 4.1);
  lighthouse(ctx, t, s.flags.lit, s.flags.doorOpen);
  // cottage silhouette, far left, one warm window
  ctx.fillStyle = '#1c2745'; ctx.fillRect(6, 356, 138, 154);
  ctx.fillStyle = '#141d36';
  ctx.beginPath(); ctx.moveTo(-6, 360); ctx.lineTo(75, 300); ctx.lineTo(156, 360); ctx.closePath(); ctx.fill();
  glow(ctx, 52, 414, 58, '255,190,95', 0.5);
  ctx.fillStyle = '#ffcf7d'; ctx.fillRect(34, 394, 36, 42);
  ctx.strokeStyle = '#0e1526'; ctx.lineWidth = 3; ctx.strokeRect(34, 394, 36, 42);
  ctx.beginPath(); ctx.moveTo(52, 394); ctx.lineTo(52, 436); ctx.moveTo(34, 415); ctx.lineTo(70, 415); ctx.stroke();
  ctx.fillStyle = '#3a2a18'; roundRect(ctx, 92, 420, 40, 90, 16); ctx.fill();
  ctx.fillStyle = 'rgba(230,238,250,0.5)'; // chimney smoke
  for (let i = 0; i < 4; i++) {
    const yy = 292 - i * 22 - (t * 9 + i * 13) % 22;
    ctx.beginPath(); ctx.ellipse(118 + i * 7 + Math.sin(t + i) * 4, yy, 9 + i * 4, 6 + i * 2.4, 0, 0, Math.PI * 2); ctx.fill();
  }
  // dock planks foreground
  planks(ctx, 0, 478, 1280, 122, '#7a5636', '#4a3018', 5);
  ctx.fillStyle = 'rgba(16,24,48,0.35)'; ctx.fillRect(0, 478, 1280, 10);
  [150, 420, 700, 1080].forEach((x) => { // mooring posts + rope
    ctx.fillStyle = '#3d2a16'; ctx.fillRect(x, 452, 16, 66);
    ctx.fillStyle = '#54391d'; ctx.fillRect(x - 3, 446, 22, 12);
  });
  ctx.strokeStyle = 'rgba(216,190,150,0.75)'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(158, 462); ctx.quadraticCurveTo(290, 492, 428, 462); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(428, 462); ctx.quadraticCurveTo(566, 492, 708, 462); ctx.stroke();
  // rowboat in the foreground with the rope coil
  ctx.save(); ctx.translate(188, 486); ctx.rotate(Math.sin(t * 1.1) * 0.012);
  ctx.fillStyle = '#8a4a34';
  ctx.beginPath(); ctx.moveTo(-104, -26); ctx.lineTo(108, -26); ctx.lineTo(76, 22);
  ctx.quadraticCurveTo(0, 38, -74, 22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6e3826'; ctx.fillRect(-104, -32, 212, 9);
  planks(ctx, -84, -24, 168, 30, '#9a6242', '#6e452a', 2);
  ctx.strokeStyle = '#d8be96'; ctx.lineWidth = 5;
  if (!s.flags.ropeTaken) {
    [16, 11, 6].forEach((r) => { ctx.beginPath(); ctx.ellipse(52, -12, r + 8, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke(); });
  }
  ctx.strokeStyle = '#54391d'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-70, -18); ctx.lineTo(-118, 16); ctx.stroke();
  ctx.restore();
  // fish crates, one open and silver
  [[252, 452, 118, 62], [292, 398, 104, 58], [368, 458, 96, 56]].forEach(([x, y, w, h], i) => {
    planks(ctx, x, y, w, h, i === 1 ? '#8a6a42' : '#75552f', '#4a3018', 3);
    ctx.strokeStyle = '#33200e'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  });
  if (!s.flags.fishTaken) {
    for (let i = 0; i < 5; i++) {
      const fx = 312 + i * 19, fy = 402 + Math.sin(t * 6 + i * 2) * 2.4;
      ctx.fillStyle = '#cfdce8';
      ctx.beginPath(); ctx.ellipse(fx, fy, 15, 6, -0.4 + i * 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx - 13, fy); ctx.lineTo(fx - 22, fy - 7); ctx.lineTo(fx - 22, fy + 7); ctx.fill();
      ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(fx + 9, fy - 2, 2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.fillStyle = '#e8e0cc'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('BRINEWICK  ·  FRESH', 344, 486);
  // tide bell on its post — silent, clapper missing
  ctx.fillStyle = '#3d2a16'; ctx.fillRect(622, 318, 15, 196); ctx.fillRect(578, 306, 104, 14);
  ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(586, 320); ctx.lineTo(624, 366); ctx.stroke();
  const sway = s.flags.bellRung ? Math.sin(t * 5) * 0.16 : Math.sin(t * 0.8) * 0.015;
  ctx.save(); ctx.translate(630, 320); ctx.rotate(sway);
  const bellG = ctx.createLinearGradient(-36, 0, 36, 0);
  bellG.addColorStop(0, '#8a6a24'); bellG.addColorStop(0.45, '#f2c14e'); bellG.addColorStop(1, '#7a5a1c');
  ctx.fillStyle = bellG;
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-34, 34, -38, 66);
  ctx.lineTo(38, 66); ctx.quadraticCurveTo(34, 34, 14, 0); ctx.closePath(); ctx.fill();
  ctx.fillRect(-42, 62, 84, 10);
  if (s.flags.clapperIn) { ctx.fillStyle = '#5a4214'; ctx.beginPath(); ctx.arc(0, 82, 9, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#e8e0cc'; ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('TIDE BELL', 630, 428);
  // gull on a post, tangled until freed
  ctx.fillStyle = '#3d2a16'; ctx.fillRect(492, 386, 14, 128);
  drawGull(ctx, 500, 368 + (s.flags.gullFreed ? Math.sin(t * 2) * 3 : 0), t, s.flags.gullFreed);
  // harbour lantern post
  ctx.fillStyle = '#1d2942'; ctx.fillRect(1148, 372, 10, 142);
  glow(ctx, 1153, 348, 84, '255,205,110', 0.65);
  ctx.fillStyle = '#ffe9a8'; roundRect(ctx, 1136, 322, 34, 48, 8); ctx.fill();
  ctx.strokeStyle = '#141d36'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#141d36';
  ctx.beginPath(); ctx.moveTo(1128, 324); ctx.lineTo(1153, 300); ctx.lineTo(1178, 324); ctx.closePath(); ctx.fill();
  // cave mouth in the rocks
  ctx.fillStyle = '#0a0f1e';
  ctx.beginPath(); ctx.moveTo(1058, 540); ctx.quadraticCurveTo(1058, 452, 1112, 448);
  ctx.quadraticCurveTo(1164, 452, 1164, 540); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(140,170,220,0.35)'; ctx.lineWidth = 3; ctx.stroke();
  glow(ctx, 1112, 512, 40, '120,220,200', 0.3);
  // signpost to the square
  ctx.fillStyle = '#3d2a16'; ctx.fillRect(1222, 408, 12, 112);
  ctx.fillStyle = '#6b4a2e'; roundRect(ctx, 1152, 402, 124, 34, 6); ctx.fill();
  ctx.strokeStyle = '#33200e'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('CLOCK SQUARE →', 1214, 425);
  ctx.fillStyle = '#5a3f24'; roundRect(ctx, 1168, 444, 108, 30, 6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e8dcc0'; ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('← COTTAGE', 1222, 464);
  drawBram(ctx, 802, 514, t);
  fireflies(ctx, 4242, t, 12, 470);
}

export function paintCottage(ctx, s, t) {
  grad(ctx, 0, 0, 1280, 470, [[0, '#4a3626'], [1, '#33241a']]);
  brush(ctx, 61, 0, 0, 1280, 470, ['#5d4630', '#2c1e14', '#6e543a'], 110, 70);
  planks(ctx, 0, 470, 1280, 130, '#7a5636', '#4a3018', 4);
  // beams
  ctx.fillStyle = '#2c1e12'; ctx.fillRect(0, 0, 1280, 34);
  [180, 520, 860, 1140].forEach((x) => ctx.fillRect(x, 0, 26, 470));
  // window over the harbour, moon + dark lighthouse outside
  grad(ctx, 626, 196, 178, 178, [[0, '#14264d'], [1, '#2c4470']]);
  ctx.save(); ctx.beginPath(); ctx.rect(626, 196, 178, 178); ctx.clip();
  ctx.translate(626, 196); stars(ctx, 89, 36, 178, 130, t); moon(ctx, 138, 44, 20);
  ctx.fillStyle = '#101c36'; ctx.fillRect(0, 128, 178, 50);
  ctx.fillStyle = s.flags.lit ? '#ffe9a8' : '#26365c'; ctx.fillRect(24, 66, 16, 66);
  if (s.flags.lit) glow(ctx, 32, 62, 52, '255,214,120', 0.8);
  ctx.restore();
  ctx.strokeStyle = '#2c1e12'; ctx.lineWidth = 9; ctx.strokeRect(626, 196, 178, 178);
  ctx.beginPath(); ctx.moveTo(715, 196); ctx.lineTo(715, 374); ctx.moveTo(626, 285); ctx.lineTo(804, 285); ctx.stroke();
  ctx.fillStyle = '#a33b3b'; // curtains
  ctx.beginPath(); ctx.moveTo(618, 188); ctx.quadraticCurveTo(652, 280, 630, 382); ctx.lineTo(606, 382); ctx.lineTo(606, 188); ctx.fill();
  ctx.beginPath(); ctx.moveTo(812, 188); ctx.quadraticCurveTo(778, 280, 800, 382); ctx.lineTo(824, 382); ctx.lineTo(824, 188); ctx.fill();
  // stove with fire + kettle, mantel with matches
  glow(ctx, 195, 452, 120, '255,150,60', 0.5);
  ctx.fillStyle = '#22262e'; roundRect(ctx, 128, 356, 138, 154, 16); ctx.fill();
  ctx.fillRect(182, 220, 30, 142);
  ctx.fillStyle = '#31363f'; roundRect(ctx, 150, 404, 94, 76, 12); ctx.fill();
  const flame = 1 + Math.sin(t * 9) * 0.12;
  ctx.fillStyle = '#ff8c2e';
  ctx.beginPath(); ctx.ellipse(197, 458, 30, 20 * flame, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd34d';
  ctx.beginPath(); ctx.ellipse(197, 462, 17, 12 * flame, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#14181f'; ctx.lineWidth = 4; ctx.strokeRect(150, 404, 94, 76);
  ctx.fillStyle = '#9aa4b2'; // kettle
  ctx.beginPath(); ctx.ellipse(196, 342, 34, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(226, 336); ctx.lineTo(252, 322); ctx.lineTo(230, 350); ctx.fill();
  ctx.strokeStyle = '#6e7886'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(196, 330, 24, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(240,246,255,0.55)';
  for (let i = 0; i < 3; i++) {
    const yy = 306 - ((t * 16 + i * 22) % 58);
    ctx.beginPath(); ctx.ellipse(250 + Math.sin(t * 2 + i) * 5, yy, 7 + i * 3, 5 + i * 2, 0, 0, Math.PI * 2); ctx.fill();
  }
  planks(ctx, 104, 306, 190, 18, '#8a6a42', '#54391d', 1); // mantel shelf
  if (!s.flags.matchesTaken) {
    ctx.fillStyle = '#c93b3b'; ctx.fillRect(132, 282, 44, 24);
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('MATCHES', 154, 298);
  }
  ctx.fillStyle = '#d8c9a8'; ctx.fillRect(238, 268, 12, 38); // candle
  glow(ctx, 244, 258, 36, '255,205,110', 0.7);
  ctx.fillStyle = '#fff3c8'; ctx.beginPath(); ctx.ellipse(244, 260, 5, 10, 0, 0, Math.PI * 2); ctx.fill();
  // logbooks shelf
  ctx.fillStyle = '#3a2817'; ctx.fillRect(334, 238, 162, 204);
  const bookCols = ['#a33b3b', '#2e6f6a', '#c9862e', '#4a5a9e', '#7a3b6e', '#3f7a3a'];
  const rnd = seeded(12);
  [262, 330, 398].forEach((y) => {
    ctx.fillStyle = '#54391d'; ctx.fillRect(334, y + 52, 162, 10);
    let x = 344;
    while (x < 476) {
      const w = 13 + rnd() * 12, h = 40 + rnd() * 12;
      ctx.fillStyle = bookCols[Math.floor(rnd() * bookCols.length)];
      ctx.fillRect(x, y + 52 - h, w, h);
      ctx.fillStyle = 'rgba(255,235,190,0.75)'; ctx.fillRect(x + 2, y + 58 - h, w - 4, 3);
      x += w + 3;
    }
  });
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText('LOGBOOKS 1887–', 415, 228);
  // stopped clock
  ctx.fillStyle = '#54391d'; ctx.beginPath(); ctx.arc(583, 250, 44, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2e8d0'; ctx.beginPath(); ctx.arc(583, 250, 37, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1e12'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(583, 250); ctx.lineTo(583, 222); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(583, 250); ctx.lineTo(604, 262); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.fillStyle = '#2c1e12';
    ctx.beginPath(); ctx.arc(583 + Math.sin(a) * 30, 250 - Math.cos(a) * 30, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  // pantry shelf with the oil can + jars
  planks(ctx, 856, 318, 262, 16, '#8a6a42', '#54391d', 1);
  planks(ctx, 856, 246, 262, 14, '#8a6a42', '#54391d', 1);
  if (!s.flags.oilCanTaken) {
    ctx.fillStyle = '#b83a2a'; roundRect(ctx, 892, 258, 44, 60, 8); ctx.fill();
    ctx.fillStyle = '#8a2626'; ctx.fillRect(906, 240, 16, 20);
    ctx.strokeStyle = '#6e1c14'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(914, 282, 26, -0.4, Math.PI * 0.9); ctx.stroke();
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('OIL', 914, 294);
  }
  ['#7a9e4a', '#c9862e', '#a33b6e', '#4a7a9e'].forEach((c, i) => {
    ctx.fillStyle = c; roundRect(ctx, 966 + i * 38, 272 - (i % 2) * 10, 30, 46 + (i % 2) * 10, 7); ctx.fill();
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(970 + i * 38, 264 - (i % 2) * 10, 22, 9);
  });
  [880, 930, 990, 1050].forEach((x, i) => {
    ctx.fillStyle = ['#d8c9a8', '#b8c9d8', '#e8b8a8', '#c9d8b8'][i];
    roundRect(ctx, x, 196, 34, 50, 8); ctx.fill();
  });
  // table with spoon, mug, map of the harbour
  planks(ctx, 876, 448, 262, 20, '#8a6a42', '#54391d', 1);
  ctx.fillStyle = '#4a3018'; ctx.fillRect(896, 468, 16, 66); ctx.fillRect(1100, 468, 16, 66);
  ctx.fillStyle = '#e8dcc0'; ctx.save(); ctx.translate(1006, 440); ctx.rotate(-0.05);
  ctx.fillRect(-84, -26, 168, 46);
  ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 2; ctx.strokeRect(-84, -26, 168, 46);
  ctx.strokeStyle = '#4a7a9e'; ctx.beginPath(); ctx.moveTo(-70, 8);
  ctx.quadraticCurveTo(-20, -14, 30, 2); ctx.quadraticCurveTo(56, 10, 72, -8); ctx.stroke();
  ctx.fillStyle = '#c93b3b'; ctx.beginPath(); ctx.arc(58, -12, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (!s.flags.spoonTaken) {
    ctx.strokeStyle = '#cfd6de'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(912, 442); ctx.lineTo(948, 430); ctx.stroke();
    ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.ellipse(956, 428, 13, 8, -0.3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#2e6f6a'; roundRect(ctx, 1064, 416, 34, 32, 6); ctx.fill();
  ctx.strokeStyle = '#1d4a4c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(1104, 432, 11, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  // braided rug + Miso (or the key she was hiding)
  const rugCols = ['#a33b3b', '#c9862e', '#2e6f6a', '#e8dcc0'];
  for (let i = 4; i >= 0; i--) {
    ctx.fillStyle = rugCols[i % 4];
    ctx.beginPath(); ctx.ellipse(600, 528, 78 + i * 34, 20 + i * 9, 0, 0, Math.PI * 2); ctx.fill();
  }
  if (s.flags.catFed && !s.flags.keyTaken) {
    glow(ctx, 600, 522, 44, '255,214,120', 0.75);
    ctx.strokeStyle = '#d8a83c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(584, 522, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(594, 522); ctx.lineTo(626, 522); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(614, 522); ctx.lineTo(614, 534); ctx.moveTo(626, 522); ctx.lineTo(626, 532); ctx.stroke();
  }
  drawCat(ctx, s.flags.catFed ? 716 : 596, 528, t, s.flags.catFed);
  // door to the harbour
  ctx.fillStyle = '#4a3018'; roundRect(ctx, 1156, 306, 96, 214, 14); ctx.fill();
  ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#ffcf7d'; roundRect(ctx, 1180, 336, 48, 58, 20); ctx.fill();
  ctx.strokeStyle = '#2c1c0c'; ctx.strokeRect(1180, 336, 48, 58);
  ctx.fillStyle = '#d8a83c'; ctx.beginPath(); ctx.arc(1172, 428, 6, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 195, 420, 190, '255,160,70', 0.32);
}
