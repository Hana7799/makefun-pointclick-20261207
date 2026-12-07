// paint.js — painterly canvas helpers: seeded brush texture, gradients,
// glow, stars, wood, stone. Every scene is drawn from these, no images.

export function seeded(seed) {
  let n = seed >>> 0;
  return () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 4294967296; };
}

export function grad(ctx, x, y, w, h, stops, vertical = true) {
  const g = vertical ? ctx.createLinearGradient(x, y, x, y + h)
    : ctx.createLinearGradient(x, y, x + w, y);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  return g;
}

export function glow(ctx, x, y, r, color = '255,205,110', alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, `rgba(${color},${alpha})`);
  g.addColorStop(1, `rgba(${color},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}

export function stars(ctx, seed, count, w = 1280, h = 330, t = 0) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.7 + rnd() * 1.8;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.8 + i * 1.7));
    ctx.fillStyle = `rgba(235,242,255,${0.75 * tw})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (r > 2.1) {
      ctx.strokeStyle = `rgba(220,235,255,${0.35 * tw})`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y);
      ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.stroke();
    }
  }
}

export function moon(ctx, x, y, r) {
  glow(ctx, x, y, r * 3.4, '210,228,255', 0.4);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
  g.addColorStop(0, '#fffbe8'); g.addColorStop(1, '#d9dfc8');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(170,178,150,0.45)';
  [[-0.35, 0.1, 0.16], [0.25, -0.3, 0.12], [0.4, 0.35, 0.1], [-0.1, 0.45, 0.09]]
    .forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2); ctx.fill(); });
}

// Short directional brush strokes over a region: the painted texture.
export function brush(ctx, seed, x, y, w, h, colors, count = 90, len = 34) {
  const rnd = seeded(seed);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    ctx.strokeStyle = colors[Math.floor(rnd() * colors.length)];
    ctx.globalAlpha = 0.05 + rnd() * 0.1;
    ctx.lineWidth = 3 + rnd() * 9;
    const sx = x + rnd() * w, sy = y + rnd() * h, a = (rnd() - 0.5) * 0.5;
    ctx.beginPath(); ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(a) * len * (0.5 + rnd()), sy + Math.sin(a) * len * 0.4);
    ctx.stroke();
  }
  ctx.restore(); ctx.globalAlpha = 1;
}

export function planks(ctx, x, y, w, h, base = '#6b4a2e', dark = '#4a3018', rows = 6) {
  grad(ctx, x, y, w, h, [[0, base], [1, dark]]);
  const rnd = seeded(x * 7 + y);
  for (let i = 0; i <= rows; i++) {
    const yy = y + (h / rows) * i;
    ctx.strokeStyle = 'rgba(30,18,8,0.65)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,220,170,0.16)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, yy + 3); ctx.lineTo(x + w, yy + 3); ctx.stroke();
  }
  for (let i = 0; i < 26; i++) { // grain + nails
    const gx = x + rnd() * w, gy = y + rnd() * h;
    ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 30 + rnd() * 60, gy + (rnd() - 0.5) * 4); ctx.stroke();
    ctx.fillStyle = 'rgba(20,14,10,0.8)';
    ctx.beginPath(); ctx.arc(x + rnd() * w, y + rnd() * h, 2.2, 0, Math.PI * 2); ctx.fill();
  }
}

export function stoneWall(ctx, x, y, w, h, base = '#4c5468') {
  grad(ctx, x, y, w, h, [[0, base], [1, '#2c3244']]);
  const rnd = seeded(x + y * 3);
  ctx.strokeStyle = 'rgba(14,18,30,0.55)'; ctx.lineWidth = 2.4;
  const rowH = 44;
  for (let row = 0; row * rowH < h; row++) {
    const yy = y + row * rowH;
    ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    const off = row % 2 ? 60 : 0;
    for (let xx = x + off; xx < x + w; xx += 120) {
      ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + rowH); ctx.stroke();
    }
  }
  brush(ctx, x * 3 + y, x, y, w, h, ['#6a7690', '#39415a', '#7d8aa8'], 70, 46);
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(190,210,240,${0.04 + rnd() * 0.06})`;
    ctx.beginPath(); ctx.ellipse(x + rnd() * w, y + rnd() * h, 30 + rnd() * 60, 12 + rnd() * 20, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function label(ctx, text, x, y, size = 17, color = '#fff3d6', align = 'center') {
  ctx.save();
  ctx.font = `bold ${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + 22;
  const bx = align === 'center' ? x - w / 2 : x;
  ctx.fillStyle = 'rgba(10,16,34,0.82)';
  roundRect(ctx, bx, y - size * 0.85, w, size * 1.7, 9); ctx.fill();
  ctx.strokeStyle = 'rgba(255,211,106,0.75)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = color; ctx.fillText(text, align === 'center' ? x : x + 11, y + 1);
  ctx.restore();
}

export function vignette(ctx, w = 1280, h = 600) {
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, w * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(2,4,14,0.42)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}

export function fireflies(ctx, seed, t, count = 16, yBase = 430) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const bx = rnd() * 1280, by = yBase - rnd() * 220;
    const x = bx + Math.sin(t * 0.5 + i * 2.3) * 26;
    const y = by + Math.cos(t * 0.7 + i * 1.6) * 14;
    const a = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.3 + i * 2.9));
    glow(ctx, x, y, 13, '255,230,140', 0.5 * a);
    ctx.fillStyle = `rgba(255,244,190,${a})`;
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
}
