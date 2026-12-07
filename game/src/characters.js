// characters.js — everyone in Brinewick, drawn by silhouette first:
// Wren in her yellow keeper's coat, Bram the ferryman, Noor the oil-seller,
// Miso the cat, the gull, the gatekeeper crab and the square pigeons.

export function shadow(ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = 'rgba(4,8,20,0.35)';
  ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function limb(ctx, x, y, x2, y2, w, color) {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
}

// Wren: yellow coat, red scarf, bob hair, hand lantern. scale ~ depth.
export function drawWren(ctx, x, y, scale, face, walkPhase, t, holdingLantern = true) {
  const s = scale;
  const bob = walkPhase ? Math.abs(Math.sin(walkPhase)) * 4 * s : Math.sin(t * 1.6) * 1.2 * s;
  const swing = walkPhase ? Math.sin(walkPhase) * 16 * s : 0;
  shadow(ctx, x, y + 4 * s, 30 * s);
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(face * s, s);
  // legs + boots
  limb(ctx, -6, -52, -6 + swing, -4, 11, '#2c3550');
  limb(ctx, 7, -52, 7 - swing, -4, 11, '#232b42');
  ctx.fillStyle = '#17203a';
  ctx.fillRect(-14 + swing, -9, 18, 9); ctx.fillRect(0 - swing, -9, 18, 9);
  // coat: a bell silhouette that reads at thumbnail size
  const coat = ctx.createLinearGradient(0, -150, 0, -40);
  coat.addColorStop(0, '#ffd34d'); coat.addColorStop(1, '#e89b1c');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-17, -148); ctx.quadraticCurveTo(-30, -90, -26, -44);
  ctx.quadraticCurveTo(0, -34, 27, -44); ctx.quadraticCurveTo(30, -92, 17, -148);
  ctx.quadraticCurveTo(0, -158, -17, -148); ctx.fill();
  ctx.strokeStyle = 'rgba(120,64,0,0.55)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -146); ctx.lineTo(0, -44); ctx.stroke();
  ctx.fillStyle = '#7a4a12';
  [-128, -108, -88, -68].forEach((yy) => { ctx.beginPath(); ctx.arc(6, yy, 3.2, 0, Math.PI * 2); ctx.fill(); });
  // arms: back arm swings, front arm carries the lantern forward
  limb(ctx, -14, -138, -24 - swing * 0.5, -92, 10, '#d98d16');
  limb(ctx, 15, -138, 34, -104, 10, '#f2ae24');
  ctx.fillStyle = '#f2c49b'; ctx.beginPath(); ctx.arc(35, -103, 6, 0, Math.PI * 2); ctx.fill();
  if (holdingLantern) {
    const lx = 42, ly = -96 + Math.sin(t * 2.1) * 2;
    const glow = ctx.createRadialGradient(lx, ly + 12, 2, lx, ly + 12, 66);
    glow.addColorStop(0, 'rgba(255,214,120,0.85)'); glow.addColorStop(1, 'rgba(255,180,60,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, ly + 12, 66, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#3a2c18'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(35, -103); ctx.quadraticCurveTo(lx, ly - 12, lx, ly); ctx.stroke();
    ctx.fillStyle = '#2e2416'; ctx.fillRect(lx - 10, ly, 20, 5); ctx.fillRect(lx - 10, ly + 24, 20, 5);
    ctx.fillStyle = '#ffe9a8'; ctx.fillRect(lx - 7, ly + 5, 14, 19);
    ctx.fillStyle = '#fff7d6'; ctx.beginPath(); ctx.ellipse(lx, ly + 15, 4, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
  // head, bob hair, scarf
  ctx.fillStyle = '#f2c49b'; ctx.beginPath(); ctx.arc(2, -168, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a2c1a';
  ctx.beginPath(); ctx.arc(-2, -176, 20, Math.PI * 0.92, Math.PI * 2.02); ctx.fill();
  ctx.fillRect(-22, -178, 10, 34); // back hair, behind the face
  ctx.beginPath(); ctx.ellipse(4, -186, 17, 9, 0.12, 0, Math.PI * 2); ctx.fill(); // fringe
  ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(11, -168, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(240,140,120,0.55)'; ctx.beginPath(); ctx.arc(14, -160, 4.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a86a4a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(10, -160, 5, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#c93b3b';
  ctx.beginPath(); ctx.ellipse(0, -148, 17, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-14, -146); ctx.quadraticCurveTo(-26, -118, -18, -102);
  ctx.quadraticCurveTo(-8, -118, -6, -144); ctx.fill();
  ctx.restore();
}

export function drawBram(ctx, x, y, t) {
  shadow(ctx, x, y + 4, 34);
  ctx.save(); ctx.translate(x, y);
  const sway = Math.sin(t * 0.9) * 1.6;
  limb(ctx, -9, -58, -11, -4, 13, '#26304a'); limb(ctx, 10, -58, 13, -4, 13, '#1f2840');
  ctx.fillStyle = '#141c30'; ctx.fillRect(-20, -9, 19, 9); ctx.fillRect(4, -9, 19, 9);
  const coat = ctx.createLinearGradient(0, -160, 0, -50);
  coat.addColorStop(0, '#2e6f6a'); coat.addColorStop(1, '#1d4a4c');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-24 + sway, -156); ctx.quadraticCurveTo(-34, -96, -28, -50);
  ctx.quadraticCurveTo(0, -40, 29, -50); ctx.quadraticCurveTo(33, -98, 23 + sway, -156);
  ctx.quadraticCurveTo(0, -168, -24 + sway, -156); ctx.fill();
  limb(ctx, -20, -146, -36, -96, 12, '#265c58');
  limb(ctx, 21, -146, 30, -104, 12, '#2a665f'); // hand in pocket: the clapper lives there
  ctx.fillStyle = '#e8b58c'; ctx.beginPath(); ctx.arc(2 + sway, -182, 21, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d3c8'; // beard
  ctx.beginPath(); ctx.moveTo(-16 + sway, -176); ctx.quadraticCurveTo(2 + sway, -128, 20 + sway, -176);
  ctx.quadraticCurveTo(2 + sway, -160, -16 + sway, -176); ctx.fill();
  ctx.fillStyle = '#20242e';
  ctx.beginPath(); ctx.arc(-6 + sway, -186, 2.6, 0, Math.PI * 2); ctx.arc(10 + sway, -186, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a3324'; // ferryman cap
  ctx.beginPath(); ctx.ellipse(2 + sway, -200, 24, 10, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-24 + sway, -202, 52, 6);
  ctx.restore();
}

export function drawNoor(ctx, x, y, t) {
  shadow(ctx, x, y + 4, 32);
  ctx.save(); ctx.translate(x, y);
  const sway = Math.sin(t * 1.1 + 2) * 1.4;
  ctx.fillStyle = '#5b2a6e'; // long skirt
  ctx.beginPath(); ctx.moveTo(-14, -96); ctx.quadraticCurveTo(-32, -30, -28, -4);
  ctx.lineTo(28, -4); ctx.quadraticCurveTo(30, -34, 14, -96); ctx.fill();
  ctx.fillStyle = '#e8e0f0'; ctx.fillRect(-28, -14, 56, 5);
  const top = ctx.createLinearGradient(0, -160, 0, -90);
  top.addColorStop(0, '#c94f7c'); top.addColorStop(1, '#93355a');
  ctx.fillStyle = top;
  ctx.beginPath(); ctx.moveTo(-18 + sway, -156); ctx.quadraticCurveTo(-24, -112, -15, -92);
  ctx.lineTo(16, -92); ctx.quadraticCurveTo(23, -114, 17 + sway, -156);
  ctx.quadraticCurveTo(0, -166, -18 + sway, -156); ctx.fill();
  limb(ctx, -15, -146, -34, -108, 10, '#b0446c');
  limb(ctx, 16, -146, 36, -118 + Math.sin(t * 2) * 3, 10, '#c94f7c'); // beckoning hand
  ctx.fillStyle = '#c98a5e'; ctx.beginPath(); ctx.arc(1 + sway, -178, 19, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a2e'; // hair + gold band
  ctx.beginPath(); ctx.arc(0 + sway, -184, 21, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.fillRect(-21 + sway, -186, 8, 44); ctx.fillRect(13 + sway, -186, 8, 44);
  ctx.strokeStyle = '#f2c14e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0 + sway, -186, 20, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.fillStyle = '#20242e';
  ctx.beginPath(); ctx.arc(-6 + sway, -178, 2.5, 0, Math.PI * 2); ctx.arc(9 + sway, -178, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a4a34'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(2 + sway, -170, 6, 0.15 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.restore();
}

export function drawCat(ctx, x, y, t, awake) {
  shadow(ctx, x, y + 3, 46);
  ctx.save(); ctx.translate(x, y);
  const tail = Math.sin(t * (awake ? 3.2 : 1.1)) * (awake ? 14 : 6);
  ctx.strokeStyle = '#e07b2a'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(38, -16);
  ctx.quadraticCurveTo(74, -22, 78 + tail, -52 - Math.abs(tail)); ctx.stroke();
  ctx.strokeStyle = '#b85a18'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(66, -30); ctx.lineTo(76 + tail * 0.7, -44); ctx.stroke();
  const body = ctx.createLinearGradient(0, -56, 0, 0);
  body.addColorStop(0, '#f59a3c'); body.addColorStop(1, '#d96f1e');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -24, 52, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(150,70,10,0.6)'; ctx.lineWidth = 5;
  [-26, -6, 14].forEach((xx) => { ctx.beginPath(); ctx.moveTo(xx, -48); ctx.quadraticCurveTo(xx + 4, -28, xx, -8); ctx.stroke(); });
  ctx.fillStyle = '#f7e3c2'; ctx.beginPath(); ctx.ellipse(-34, -14, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f59a3c'; ctx.beginPath(); ctx.arc(-46, -44, 23, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-64, -58); ctx.lineTo(-58, -80); ctx.lineTo(-44, -64); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-38, -64); ctx.lineTo(-28, -82); ctx.lineTo(-22, -58); ctx.fill();
  ctx.fillStyle = '#f2a7b8';
  ctx.beginPath(); ctx.moveTo(-59, -62); ctx.lineTo(-56, -73); ctx.lineTo(-48, -63); ctx.fill();
  ctx.strokeStyle = '#7a3c08'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  if (awake) {
    ctx.fillStyle = '#1d3a1d';
    ctx.beginPath(); ctx.ellipse(-54, -46, 3.4, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-38, -46, 3.4, 5, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(-54, -48, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(-38, -48, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = 'rgba(220,232,255,0.9)'; ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('z', -78, -78 + Math.sin(t * 1.4) * 3);
    ctx.font = 'bold 14px Georgia, serif'; ctx.fillText('z', -88, -94 + Math.sin(t * 1.4 + 1) * 3);
  }
  ctx.fillStyle = '#c94f6d'; ctx.beginPath(); ctx.moveTo(-49, -38); ctx.lineTo(-43, -38); ctx.lineTo(-46, -33); ctx.fill();
  ctx.restore();
}

export function drawGull(ctx, x, y, t, freed) {
  ctx.save(); ctx.translate(x, y);
  const flap = freed ? Math.sin(t * 9) * 0.5 : Math.sin(t * 2.4) * 0.08;
  ctx.fillStyle = '#eef2f6';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 19, -0.12, 0, Math.PI * 2); ctx.fill();
  ctx.save(); ctx.rotate(-0.5 - flap);
  ctx.fillStyle = '#c9d4e2';
  ctx.beginPath(); ctx.moveTo(-4, -6); ctx.quadraticCurveTo(-52, -30, -72, -8);
  ctx.quadraticCurveTo(-38, 4, -2, 4); ctx.fill(); ctx.restore();
  ctx.save(); ctx.rotate(0.25 + flap * 0.7);
  ctx.fillStyle = '#dbe4ef';
  ctx.beginPath(); ctx.moveTo(6, -4); ctx.quadraticCurveTo(44, -26, 62, -6);
  ctx.quadraticCurveTo(32, 6, 6, 4); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(30, -14, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2a81c';
  ctx.beginPath(); ctx.moveTo(42, -16); ctx.lineTo(62, -11); ctx.lineTo(42, -7); ctx.fill();
  ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(34, -17, 2.6, 0, Math.PI * 2); ctx.fill();
  if (!freed) { // fishing net over one wing
    ctx.strokeStyle = 'rgba(90,110,90,0.85)'; ctx.lineWidth = 1.8;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(i * 11 - 12, -26); ctx.lineTo(i * 11 + 8, 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-38, i * 7); ctx.lineTo(26, i * 7 - 12); ctx.stroke();
    }
  }
  ctx.restore();
}

export function drawCrab(ctx, x, y, t, happy) {
  shadow(ctx, x, y + 4, 62);
  ctx.save(); ctx.translate(x, y);
  const bob = Math.sin(t * 2.2) * 2;
  ctx.strokeStyle = '#b83a2a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      const lift = Math.sin(t * 5 + i * 1.4 + (side > 0 ? 2 : 0)) * 4;
      ctx.beginPath(); ctx.moveTo(side * 34, -16 + i * 4);
      ctx.quadraticCurveTo(side * 66, -26 + i * 8, side * 78, -4 + lift); ctx.stroke();
    }
    // great claws, raised like a gatekeeper's arms
    const raise = happy ? -66 + Math.sin(t * 6) * 6 : -52;
    limb(ctx, side * 30, -30, side * 58, raise + 18, 11, '#c9452f');
    ctx.fillStyle = '#e05236';
    ctx.beginPath(); ctx.ellipse(side * 66, raise, 20, 15, side * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8f2a1a';
    ctx.beginPath(); ctx.moveTo(side * 66, raise - 4); ctx.lineTo(side * 88, raise - 16); ctx.lineTo(side * 80, raise + 4); ctx.fill();
  });
  const shell = ctx.createRadialGradient(-12, -52, 6, 0, -34, 62);
  shell.addColorStop(0, '#f0764f'); shell.addColorStop(1, '#b83a2a');
  ctx.fillStyle = shell;
  ctx.beginPath(); ctx.ellipse(0, -32 + bob * 0.3, 52, 30, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-52, -34 + bob * 0.3, 104, 16);
  ctx.fillStyle = 'rgba(255,220,190,0.5)';
  [-30, -10, 12, 32].forEach((xx) => { ctx.beginPath(); ctx.arc(xx, -48 + bob * 0.3, 4, 0, Math.PI * 2); ctx.fill(); });
  // eye stalks
  limb(ctx, -14, -56, -18, -76, 5, '#b83a2a'); limb(ctx, 14, -56, 18, -76, 5, '#b83a2a');
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-18, -80, 9, 0, Math.PI * 2); ctx.arc(18, -80, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(-16, -80, 4, 0, Math.PI * 2); ctx.arc(16, -80, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawPigeons(ctx, x, y, t) {
  [[0, 0, 1], [52, 14, -1], [104, 2, 1]].forEach(([dx, dy, face], i) => {
    const peck = Math.max(0, Math.sin(t * 2.6 + i * 2.1)) ** 3 * 8;
    ctx.save(); ctx.translate(x + dx, y + dy); ctx.scale(face, 1);
    shadow(ctx, 0, 3, 18);
    ctx.fillStyle = i === 1 ? '#8d99b5' : '#a7b2c9';
    ctx.beginPath(); ctx.ellipse(0, -14, 22, 14, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6f7f9e';
    ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(-38, -24); ctx.lineTo(-34, -8); ctx.fill();
    ctx.fillStyle = '#4f7a72'; ctx.beginPath(); ctx.arc(16, -26 + peck, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a33c'; ctx.beginPath(); ctx.moveTo(24, -27 + peck); ctx.lineTo(33, -24 + peck); ctx.lineTo(24, -22 + peck); ctx.fill();
    ctx.fillStyle = '#20242e'; ctx.beginPath(); ctx.arc(18, -28 + peck, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
}
