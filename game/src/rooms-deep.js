// rooms-deep.js — the two interior paintings below and above: the tide
// cave with its mural, crab and star pool, and the lantern room itself,
// dark until the player earns the beam of light.

import { grad, glow, stars, brush, planks, roundRect, seeded, stoneWall } from './paint.js';
import { drawCrab } from './characters.js';

function crystals(ctx, t) {
  const cluster = [[1052, 470, 120], [1112, 470, 168], [1170, 470, 96], [1018, 470, 70]];
  cluster.forEach(([x, y, h], i) => {
    const hue = ['#7ee0c2', '#9ec2ff', '#c9a7ff', '#7ee0c2'][i];
    glow(ctx, x, y - h / 2, h * 0.75, i % 2 ? '150,190,255' : '110,230,200', 0.32 + 0.12 * Math.sin(t * 1.7 + i * 2));
    const g = ctx.createLinearGradient(x - 22, y, x + 22, y - h);
    g.addColorStop(0, '#1d3a4a'); g.addColorStop(0.55, hue); g.addColorStop(1, '#eafff6');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x - 24, y); ctx.lineTo(x - 8, y - h * 0.72);
    ctx.lineTo(x + 4, y - h); ctx.lineTo(x + 20, y - h * 0.6); ctx.lineTo(x + 24, y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(230,255,250,0.65)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x + 4, y - h); ctx.lineTo(x + 2, y); ctx.stroke();
  });
}

function mural(ctx, t) {
  // The clue, painted by keepers a century ago: moonpetal, crab, star, bell.
  ctx.save();
  ctx.fillStyle = 'rgba(232,220,192,0.92)';
  roundRect(ctx, 132, 232, 306, 196, 18); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 5; ctx.stroke();
  brush(ctx, 17, 132, 232, 306, 196, ['#c9b48c', '#f2e8d0'], 40, 40);
  ctx.fillStyle = '#43300f'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('WHEN THE TIDE SLEEPS', 285, 264);
  // four pictogram panels with arrows
  const panels = ['petal', 'crab', 'star', 'bell'];
  panels.forEach((kind, i) => {
    const x = 176 + i * 74, y = 330;
    ctx.fillStyle = 'rgba(67,48,15,0.1)'; roundRect(ctx, x - 31, y - 42, 62, 84, 10); ctx.fill();
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 2.4; ctx.stroke();
    if (kind === 'petal') {
      ctx.fillStyle = '#b8a7e8';
      for (let p = 0; p < 5; p++) {
        const a = p * Math.PI * 2 / 5 - Math.PI / 2;
        ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 13, y - 8 + Math.sin(a) * 13, 11, 7, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#d8a83c'; ctx.beginPath(); ctx.arc(x, y - 8, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 30); ctx.stroke();
    } else if (kind === 'crab') {
      ctx.fillStyle = '#c9452f';
      ctx.beginPath(); ctx.ellipse(x, y + 6, 22, 14, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - 22, y + 4, 44, 10);
      [-1, 1].forEach((sd) => {
        ctx.beginPath(); ctx.arc(x + sd * 26, y - 16, 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#c9452f'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x + sd * 8, y - 6); ctx.lineTo(x + sd * 10, y - 20); ctx.stroke();
      });
      ctx.fillStyle = '#20242e';
      ctx.beginPath(); ctx.arc(x - 10, y - 23, 3.4, 0, Math.PI * 2); ctx.arc(x + 10, y - 23, 3.4, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'star') {
      glow(ctx, x, y - 4, 34, '160,220,255', 0.6);
      ctx.fillStyle = '#9ec2ff';
      ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.lineTo(x + 20, y + 16); ctx.lineTo(x - 20, y + 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.8)';
      ctx.beginPath(); ctx.moveTo(x, y - 34); ctx.lineTo(x + 8, y + 16); ctx.lineTo(x - 4, y + 16); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#d8a83c';
      ctx.beginPath(); ctx.moveTo(x - 8, y - 30); ctx.quadraticCurveTo(x - 24, y, x - 26, y + 20);
      ctx.lineTo(x + 26, y + 20); ctx.quadraticCurveTo(x + 24, y, x + 8, y - 30); ctx.closePath(); ctx.fill();
      ctx.fillRect(x - 29, y + 18, 58, 7);
      ctx.beginPath(); ctx.arc(x, y + 34, 6, 0, Math.PI * 2); ctx.fill();
    }
    if (i < 3) {
      ctx.fillStyle = '#43300f'; ctx.font = 'bold 22px Georgia, serif';
      ctx.fillText('→', x + 37, y + 6);
    }
  });
  ctx.fillStyle = '#5a4214'; ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('feed the gatekeeper · take the fallen star · ring the tide home', 285, 406);
  ctx.restore();
}

export function paintCave(ctx, s, t) {
  grad(ctx, 0, 0, 1280, 600, [[0, '#0c1424'], [0.6, '#16223a'], [1, '#0a101e']]);
  // rock walls: layered strata arches
  const strata = ['#1e2a44', '#24334f', '#1a2740', '#2b3d5c'];
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = strata[i % 4];
    ctx.beginPath();
    ctx.moveTo(0, 600); ctx.lineTo(0, 120 + i * 26);
    ctx.quadraticCurveTo(340, 30 + i * 30, 640, 74 + i * 26);
    ctx.quadraticCurveTo(980, 26 + i * 30, 1280, 110 + i * 26);
    ctx.lineTo(1280, 600); ctx.lineTo(1150 - i * 8, 600);
    ctx.quadraticCurveTo(1080, 300 + i * 18, 900, 210 + i * 22);
    ctx.quadraticCurveTo(640, 150 + i * 24, 380, 214 + i * 22);
    ctx.quadraticCurveTo(190, 300 + i * 18, 130 + i * 8, 600);
    ctx.closePath();
    ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
  }
  brush(ctx, 23, 0, 0, 1280, 520, ['#33466b', '#101a2e', '#42598a'], 130, 64);
  // stalactites
  const rnd = seeded(4);
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 1280, len = 44 + rnd() * 110, w = 12 + rnd() * 22;
    ctx.fillStyle = i % 2 ? '#24334f' : '#2b3d5c';
    ctx.beginPath(); ctx.moveTo(x - w, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x, len); ctx.closePath(); ctx.fill();
  }
  // cave mouth light, left
  const mouth = ctx.createRadialGradient(40, 420, 10, 40, 420, 300);
  mouth.addColorStop(0, 'rgba(190,220,255,0.5)'); mouth.addColorStop(1, 'rgba(190,220,255,0)');
  ctx.fillStyle = mouth; ctx.fillRect(0, 180, 360, 420);
  ctx.fillStyle = '#9ec2e8';
  ctx.beginPath(); ctx.moveTo(0, 600); ctx.lineTo(0, 348);
  ctx.quadraticCurveTo(66, 318, 96, 400); ctx.quadraticCurveTo(112, 500, 92, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8ecff'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.save(); ctx.translate(38, 470); ctx.rotate(-Math.PI / 2); ctx.fillText('← HARBOUR', 0, 5); ctx.restore();
  // sandy floor with shells + footprints
  grad(ctx, 0, 496, 1280, 104, [[0, '#4a4234'], [1, '#2e2a20']]);
  brush(ctx, 29, 0, 496, 1280, 104, ['#6e6250', '#241f16'], 60, 44);
  // tide gate: iron bars in the rock, sea beyond
  grad(ctx, 576, 262, 140, 238, [[0, '#17304f'], [1, '#0e2038']]);
  for (let i = 0; i < 18; i++) {
    const y = 300 + ((i * 37) % 180);
    ctx.strokeStyle = `rgba(190,220,255,${0.15 + 0.25 * Math.abs(Math.sin(t * 1.4 + i))})`;
    ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(584 + (i % 4) * 28, y); ctx.lineTo(616 + (i % 4) * 28, y); ctx.stroke();
  }
  ctx.strokeStyle = '#141a28'; ctx.lineWidth = 9;
  for (let x = 588; x <= 704; x += 23) { ctx.beginPath(); ctx.moveTo(x, 262); ctx.lineTo(x, 500); ctx.stroke(); }
  ctx.lineWidth = 11;
  [300, 392, 484].forEach((y) => { ctx.beginPath(); ctx.moveTo(572, y); ctx.lineTo(720, y); ctx.stroke(); });
  ctx.strokeStyle = '#3a465e'; ctx.lineWidth = 3;
  ctx.strokeRect(572, 258, 148, 244);
  // mural + wild moonpetals
  mural(ctx, t);
  for (let i = 0; i < 5; i++) {
    const x = 492 + i * 28, sway = Math.sin(t * 1.3 + i * 2) * 3;
    ctx.strokeStyle = '#2e6a42'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(x, 536); ctx.quadraticCurveTo(x + sway, 506, x + sway * 1.6, 492); ctx.stroke();
    glow(ctx, x + sway * 1.6, 488, 24, '210,190,255', 0.5);
    ctx.fillStyle = '#e6dcff';
    for (let p = 0; p < 5; p++) {
      const a = p * Math.PI * 2 / 5 - Math.PI / 2;
      ctx.beginPath(); ctx.ellipse(x + sway * 1.6 + Math.cos(a) * 8, 488 + Math.sin(a) * 8, 7, 4.6, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(x + sway * 1.6, 488, 4, 0, Math.PI * 2); ctx.fill();
  }
  crystals(ctx, t);
  // star pool with the prism
  ctx.fillStyle = '#2b3d5c'; ctx.beginPath(); ctx.ellipse(925, 522, 196, 42, 0, 0, Math.PI * 2); ctx.fill();
  const pool = ctx.createRadialGradient(925, 506, 16, 925, 518, 190);
  pool.addColorStop(0, '#2e6a8e'); pool.addColorStop(1, '#12304a');
  ctx.fillStyle = pool; ctx.beginPath(); ctx.ellipse(925, 516, 182, 36, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 30; i++) {
    const x = 772 + ((i * 53) % 310), y = 496 + ((i * 23) % 38);
    ctx.fillStyle = `rgba(220,245,255,${0.25 + 0.55 * Math.abs(Math.sin(t * 1.8 + i * 2.4))})`;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  if (!s.flags.prismTaken) {
    glow(ctx, 944, 500, 62, '160,220,255', 0.75 + 0.2 * Math.sin(t * 2.6));
    ctx.save(); ctx.translate(944, 502); ctx.rotate(Math.sin(t * 1.2) * 0.06);
    const pg = ctx.createLinearGradient(-26, 18, 26, -34);
    pg.addColorStop(0, '#7ab8e8'); pg.addColorStop(0.5, '#eaffff'); pg.addColorStop(1, '#b8a7ff');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(28, 20); ctx.lineTo(-28, 20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -38); ctx.lineTo(0, 20); ctx.stroke();
    // rainbow spill
    ['#ff8c8c', '#ffd34d', '#8ce8a8', '#8cc2ff'].forEach((c, i) => {
      ctx.strokeStyle = c; ctx.globalAlpha = 0.5; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(14, 2 + i * 5); ctx.lineTo(88, -16 + i * 11); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    ctx.restore();
  }
  drawCrab(ctx, 775, 528, t, s.flags.crabFed);
  // dripping water sparkle
  for (let i = 0; i < 6; i++) {
    const x = 240 + i * 168, y = 130 + ((t * 90 + i * 71) % 330);
    ctx.fillStyle = 'rgba(200,235,255,0.75)';
    ctx.beginPath(); ctx.ellipse(x, y, 2.6, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
}

function greatLens(ctx, s, t) {
  const cx = 640, cy = 272, lit = s.flags.lit;
  if (lit) {
    // the beam, sweeping slow over the sleeping sea
    const sweep = Math.sin(t * 0.45) * 0.16;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(sweep);
    const beam = ctx.createLinearGradient(0, 0, 760, 0);
    beam.addColorStop(0, 'rgba(255,230,160,0.8)'); beam.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(780, -150); ctx.lineTo(780, 150); ctx.lineTo(0, 26); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.rotate(Math.PI);
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(780, -150); ctx.lineTo(780, 150); ctx.lineTo(0, 26); ctx.closePath(); ctx.fill();
    ctx.restore(); ctx.restore();
    glow(ctx, cx, cy, 300, '255,214,120', 0.75);
  }
  // brass frame + Fresnel rings
  ctx.fillStyle = '#6e5218'; ctx.beginPath(); ctx.arc(cx, cy, 168, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6a24'; ctx.beginPath(); ctx.arc(cx, cy, 156, 0, Math.PI * 2); ctx.fill();
  const glass = ctx.createRadialGradient(cx - 50, cy - 60, 20, cx, cy, 150);
  if (lit) { glass.addColorStop(0, '#fffbe8'); glass.addColorStop(0.5, '#ffd98a'); glass.addColorStop(1, '#e89b1c'); }
  else { glass.addColorStop(0, '#3d5878'); glass.addColorStop(0.6, '#24365c'); glass.addColorStop(1, '#16233f'); }
  ctx.fillStyle = glass; ctx.beginPath(); ctx.arc(cx, cy, 146, 0, Math.PI * 2); ctx.fill();
  for (let r = 128; r >= 34; r -= 23) {
    ctx.strokeStyle = lit ? 'rgba(160,100,20,0.55)' : 'rgba(160,200,240,0.4)';
    ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = lit ? 'rgba(255,255,240,0.8)' : 'rgba(220,240,255,0.35)';
    ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r - 5, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
  }
  // prism socket: empty notch, or the fallen star seated
  if (s.flags.prismIn || lit) {
    glow(ctx, cx, cy, 92, '190,230,255', 0.8);
    ctx.save(); ctx.translate(cx, cy);
    const pg = ctx.createLinearGradient(-30, 30, 30, -44);
    pg.addColorStop(0, '#7ab8e8'); pg.addColorStop(0.5, '#ffffff'); pg.addColorStop(1, '#b8a7ff');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(36, 28); ctx.lineTo(-36, 28); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.restore();
  } else {
    ctx.save(); ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(255,220,150,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(36, 28); ctx.lineTo(-36, 28); ctx.closePath(); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('PRISM MISSING', 0, 58);
    ctx.restore();
  }
  // flame at the wick below the lens centre
  if (lit) {
    const fl = 1 + Math.sin(t * 11) * 0.14;
    ctx.fillStyle = '#ff8c2e';
    ctx.beginPath(); ctx.ellipse(cx, cy + 96, 17, 30 * fl, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c8';
    ctx.beginPath(); ctx.ellipse(cx, cy + 102, 8, 17 * fl, 0, 0, Math.PI * 2); ctx.fill();
  }
  // pedestal
  ctx.fillStyle = '#3a465e'; ctx.fillRect(cx - 90, cy + 158, 180, 26);
  ctx.fillRect(cx - 54, cy + 184, 108, 44);
}

export function paintLantern(ctx, s, t) {
  stoneWall(ctx, 0, 0, 1280, 486, '#46506e');
  planks(ctx, 0, 486, 1280, 114, '#5d4630', '#3a2817', 4);
  // arched window over the sea, right
  grad(ctx, 946, 140, 208, 196, [[0, '#14264d'], [1, '#2c4470']]);
  ctx.save(); ctx.beginPath(); ctx.rect(946, 140, 208, 196); ctx.clip();
  ctx.translate(946, 140); stars(ctx, 66, 44, 208, 130, t);
  ctx.fillStyle = '#1d3a5f'; ctx.fillRect(0, 140, 208, 56);
  for (let i = 0; i < 12; i++) {
    ctx.strokeStyle = `rgba(200,230,255,${0.2 + 0.3 * Math.abs(Math.sin(t * 1.6 + i))})`;
    ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(10 + (i * 37) % 180, 150 + (i * 13) % 38); ctx.lineTo(38 + (i * 37) % 180, 150 + (i * 13) % 38); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#2c3244'; ctx.lineWidth = 9; ctx.strokeRect(946, 140, 208, 196);
  ctx.beginPath(); ctx.moveTo(1050, 140); ctx.lineTo(1050, 336); ctx.stroke();
  // stairs down, left, with a rope rail
  ctx.fillStyle = '#141a28'; roundRect(ctx, 8, 346, 92, 184, 12); ctx.fill();
  ctx.fillStyle = '#2c3244';
  for (let i = 0; i < 5; i++) ctx.fillRect(14, 486 - i * 30, 80 - i * 8, 12);
  ctx.strokeStyle = '#d8be96'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(96, 380); ctx.quadraticCurveTo(70, 452, 92, 520); ctx.stroke();
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('↓ DOWN', 54, 336);
  greatLens(ctx, s, t);
  // oil tank with gauge (empty red / full gold)
  ctx.fillStyle = '#7a3b2e'; roundRect(ctx, 262, 380, 136, 128, 18); ctx.fill();
  ctx.strokeStyle = '#4a2018'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#5a2a20'; ctx.fillRect(262, 420, 136, 10); ctx.fillRect(262, 468, 136, 10);
  ctx.fillStyle = '#f2e8d0'; ctx.beginPath(); ctx.arc(330, 404, 21, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1c0c'; ctx.lineWidth = 3; ctx.stroke();
  const needle = (s.flags.oilIn || s.flags.lit) ? -0.8 : 0.85;
  ctx.strokeStyle = '#c93b3b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(330, 404);
  ctx.lineTo(330 + Math.sin(needle) * 15, 404 - Math.cos(needle) * 15); ctx.stroke();
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(s.flags.oilIn || s.flags.lit ? 'OIL · FULL' : 'OIL · EMPTY', 330, 492);
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(398, 452); ctx.quadraticCurveTo(478, 452, 556, 402); ctx.stroke();
  // gear housing: open panel, cog present or missing
  ctx.fillStyle = '#333c54'; roundRect(ctx, 832, 372, 156, 138, 14); ctx.fill();
  ctx.strokeStyle = '#1c2338'; ctx.lineWidth = 5; ctx.stroke();
  const gear = (x, y, r, teeth, col, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col;
    for (let i = 0; i < teeth; i++) { ctx.rotate(Math.PI * 2 / teeth); ctx.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.34); }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c2338'; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  const spin = s.flags.lit ? t * 0.7 : 0;
  gear(878, 424, 30, 10, '#93a2c0', spin);
  gear(944, 470, 24, 9, '#7d8aa8', -spin * 1.3);
  if (s.flags.cogIn || s.flags.lit) gear(910, 446, 27, 12, '#d8a83c', spin * 1.15);
  else {
    ctx.strokeStyle = 'rgba(255,220,150,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
    ctx.beginPath(); ctx.arc(910, 446, 30, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('COG', 910, 450);
  }
  // rotation crank
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  const ca = s.flags.lit ? t * 0.7 : 0.7;
  ctx.beginPath(); ctx.moveTo(1052, 462);
  ctx.lineTo(1052 + Math.cos(ca) * 42, 462 + Math.sin(ca) * 42); ctx.stroke();
  ctx.fillStyle = '#54391d';
  ctx.beginPath(); ctx.arc(1052 + Math.cos(ca) * 48, 462 + Math.sin(ca) * 48, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6e5218'; ctx.beginPath(); ctx.arc(1052, 462, 13, 0, Math.PI * 2); ctx.fill();
  // logbook desk
  planks(ctx, 118, 468, 196, 18, '#8a6a42', '#54391d', 1);
  ctx.fillStyle = '#4a3018'; ctx.fillRect(134, 486, 14, 48); ctx.fillRect(282, 486, 14, 48);
  ctx.fillStyle = '#f2e8d0'; ctx.save(); ctx.translate(216, 456); ctx.rotate(-0.04);
  ctx.fillRect(-62, -18, 124, 36);
  ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 2; ctx.strokeRect(-62, -18, 124, 36);
  ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 18); ctx.stroke();
  ctx.strokeStyle = 'rgba(67,48,15,0.65)'; ctx.lineWidth = 1.8;
  for (let ly = -10; ly <= 10; ly += 7) {
    ctx.beginPath(); ctx.moveTo(-54, ly); ctx.lineTo(-8, ly); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, ly); ctx.lineTo(54 - (ly % 13), ly); ctx.stroke();
  }
  ctx.restore();
  glow(ctx, 150, 430, 44, '255,205,110', 0.55);
  ctx.fillStyle = '#ffe9a8'; roundRect(ctx, 138, 410, 24, 36, 7); ctx.fill();
  ctx.strokeStyle = '#54391d'; ctx.lineWidth = 3; ctx.stroke();
  // fault checklist chalked on the wall — the objective, in-world
  ctx.fillStyle = 'rgba(16,22,40,0.72)'; roundRect(ctx, 116, 120, 252, 150, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(255,233,184,0.5)'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#ffe9b8'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('TO LIGHT HER AGAIN:', 134, 148);
  const rows = [
    ['oil in the tank', s.flags.oilIn || s.flags.lit],
    ['cog in the gears', s.flags.cogIn || s.flags.lit],
    ['prism in the lens', s.flags.prismIn || s.flags.lit],
    ['flame on the wick', s.flags.lit],
  ];
  ctx.font = '16px Georgia, serif';
  rows.forEach(([text, done], i) => {
    const y = 178 + i * 26;
    ctx.strokeStyle = done ? '#8ce8a8' : '#ffe9b8'; ctx.lineWidth = 2.2;
    ctx.strokeRect(136, y - 11, 15, 15);
    if (done) {
      ctx.beginPath(); ctx.moveTo(138, y - 4); ctx.lineTo(142, y + 2); ctx.lineTo(150, y - 9); ctx.stroke();
    }
    ctx.fillStyle = done ? '#b8f0c8' : '#f2e8d0';
    ctx.fillText(text, 160, y + 3);
  });
  ctx.textAlign = 'center';
}
