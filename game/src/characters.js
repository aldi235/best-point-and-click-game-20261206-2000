// The cast, drawn for silhouette: Wren the clockmaker's apprentice with her
// lantern, Maren the keeper knitting in her armchair, and Biscuit the cat.

import { drawGearShape } from './scene-paint.js';

function shadow(ctx, x, y, rx) {
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawHero(ctx, state, t) {
  const h = state.hero;
  const scale = 0.94 + (h.y - 500) / 220;
  const bob = h.moving ? Math.abs(Math.sin(h.walkPhase)) * 7 : Math.sin(t * 1.8) * 1.6;
  shadow(ctx, h.x, h.y + 4, 52 * scale);
  ctx.save();
  ctx.translate(h.x, h.y - bob);
  ctx.scale(h.face * scale, scale);

  const legSwing = h.moving ? Math.sin(h.walkPhase) * 20 : 4;
  // legs + boots
  ctx.strokeStyle = '#2c3444';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -78); ctx.lineTo(-6 + legSwing, -12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -78); ctx.lineTo(10 - legSwing, -12); ctx.stroke();
  ctx.fillStyle = '#3a2413';
  ctx.beginPath(); ctx.ellipse(-2 + legSwing, -6, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(14 - legSwing, -6, 15, 7, 0, 0, Math.PI * 2); ctx.fill();

  // teal coat with flared skirt and brass buttons
  const coat = ctx.createLinearGradient(-34, -190, 36, -60);
  coat.addColorStop(0, '#2e7d86');
  coat.addColorStop(1, '#17525e');
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-26, -186);
  ctx.quadraticCurveTo(0, -198, 26, -186);
  ctx.quadraticCurveTo(34, -120, 44, -66);
  ctx.quadraticCurveTo(0, -52, -44, -66);
  ctx.quadraticCurveTo(-34, -120, -26, -186);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0f3a44';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#e3b355';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(8, -158 + i * 26, 4, 0, Math.PI * 2); ctx.fill();
  }
  // belt + tool pouch
  ctx.fillStyle = '#5d3b22';
  ctx.fillRect(-30, -108, 62, 11);
  ctx.fillStyle = '#7d5230';
  ctx.beginPath(); ctx.roundRect(-40, -100, 24, 30, 6); ctx.fill();

  // back arm swinging
  ctx.strokeStyle = '#1d5f6b';
  ctx.lineWidth = 14;
  const armSwing = h.moving ? Math.sin(h.walkPhase) * 14 : Math.sin(t * 1.8) * 3;
  ctx.beginPath(); ctx.moveTo(-22, -176); ctx.lineTo(-36 - armSwing, -116); ctx.stroke();
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(-36 - armSwing, -112, 8, 0, Math.PI * 2); ctx.fill();

  // head, bob hair, face in three-quarter
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(2, -214, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#33231d';
  ctx.beginPath();
  ctx.arc(0, -222, 30, Math.PI * 0.95, Math.PI * 2.05);
  ctx.quadraticCurveTo(34, -196, 26, -182);
  ctx.quadraticCurveTo(20, -202, 22, -216);
  ctx.quadraticCurveTo(-6, -232, -26, -206);
  ctx.quadraticCurveTo(-32, -188, -24, -180);
  ctx.quadraticCurveTo(-34, -204, -28, -222);
  ctx.closePath();
  ctx.fill();
  const blink = (t % 3.7) > 3.55;
  ctx.fillStyle = '#26221f';
  if (blink) ctx.fillRect(12, -214, 9, 2.5);
  else { ctx.beginPath(); ctx.arc(16, -213, 3.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#a86a4a';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(18, -200, 6, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(232,130,110,0.55)';
  ctx.beginPath(); ctx.ellipse(8, -201, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();

  // mustard scarf, tail fluttering behind
  ctx.fillStyle = '#e0a83c';
  ctx.beginPath(); ctx.ellipse(0, -186, 24, 11, 0, 0, Math.PI * 2); ctx.fill();
  const flutter = Math.sin(t * 3.2) * 6 - (h.moving ? 12 : 0);
  ctx.beginPath();
  ctx.moveTo(-18, -184);
  ctx.quadraticCurveTo(-46, -168 + flutter, -54, -128 + flutter);
  ctx.quadraticCurveTo(-38, -122 + flutter, -26, -150);
  ctx.quadraticCurveTo(-20, -168, -10, -176);
  ctx.closePath();
  ctx.fill();

  // front arm holding the lantern out
  ctx.strokeStyle = '#2e7d86';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(22, -174); ctx.quadraticCurveTo(46, -152, 52, -128); ctx.stroke();
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(53, -126, 8, 0, Math.PI * 2); ctx.fill();
  const sway = Math.sin(t * 2.3) * 0.09 + (h.moving ? Math.sin(h.walkPhase) * 0.07 : 0);
  ctx.save();
  ctx.translate(53, -126);
  ctx.rotate(sway);
  const lg = ctx.createRadialGradient(0, 34, 2, 0, 34, 86);
  lg.addColorStop(0, 'rgba(255,205,110,0.75)');
  lg.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(-86, -52, 172, 172);
  ctx.strokeStyle = '#3a2c18';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 12); ctx.stroke();
  ctx.fillStyle = '#4a3a20';
  ctx.beginPath(); ctx.roundRect(-15, 12, 30, 8, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,224,150,0.95)';
  ctx.beginPath(); ctx.roundRect(-12, 20, 24, 30, 5); ctx.fill();
  ctx.fillStyle = '#fff6da';
  ctx.beginPath(); ctx.ellipse(0, 36, 6, 10 + Math.sin(t * 10) * 1.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3a20';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(-12, 20, 24, 30, 5); ctx.stroke();
  ctx.fillStyle = '#4a3a20';
  ctx.fillRect(-15, 50, 30, 7);
  ctx.restore();
  ctx.restore();
}

export function drawMaren(ctx, state, t) {
  const breathe = Math.sin(t * 1.5) * 1.8;
  shadow(ctx, 400, 544, 78);
  ctx.save();
  ctx.translate(400, 0);
  // skirt + slippers
  ctx.fillStyle = '#4e3a5e';
  ctx.beginPath();
  ctx.moveTo(-44, 428 + breathe);
  ctx.quadraticCurveTo(0, 414 + breathe, 44, 428 + breathe);
  ctx.quadraticCurveTo(58, 500, 62, 532);
  ctx.lineTo(-62, 532);
  ctx.quadraticCurveTo(-58, 500, -44, 428 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8c4353';
  ctx.beginPath(); ctx.ellipse(-34, 538, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(36, 538, 17, 7, 0, 0, Math.PI * 2); ctx.fill();
  // shawl body
  const shawl = ctx.createLinearGradient(-46, 350, 46, 460);
  shawl.addColorStop(0, '#9e4a3a');
  shawl.addColorStop(1, '#6e2f26');
  ctx.fillStyle = shawl;
  ctx.beginPath();
  ctx.moveTo(-40, 368 + breathe);
  ctx.quadraticCurveTo(0, 350 + breathe, 40, 368 + breathe);
  ctx.quadraticCurveTo(50, 424, 44, 452);
  ctx.quadraticCurveTo(0, 466, -44, 452);
  ctx.quadraticCurveTo(-50, 424, -40, 368 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,160,0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-38, 380 + breathe); ctx.lineTo(0, 448); ctx.lineTo(38, 380 + breathe); ctx.stroke();
  // head, grey bun, glasses
  ctx.fillStyle = '#eebd96';
  ctx.beginPath(); ctx.arc(0, 332 + breathe, 26, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#cfd4d8';
  ctx.beginPath(); ctx.arc(0, 318 + breathe, 27, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-24, 306 + breathe, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a5a24';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(-10, 334 + breathe, 9, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(11, 334 + breathe, 9, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, 334 + breathe); ctx.lineTo(2, 334 + breathe); ctx.stroke();
  const blink = (t % 4.3) > 4.15;
  ctx.fillStyle = '#26221f';
  if (!blink) {
    ctx.beginPath(); ctx.arc(-10, 334 + breathe, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(11, 334 + breathe, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#a86a4a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  if (state.ended) ctx.arc(0, 346 + breathe, 8, 0.1 * Math.PI, 0.9 * Math.PI);
  else ctx.arc(0, 352 + breathe, 7, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.stroke();
  // knitting: arms, needles, growing scarf, yarn ball
  const knit = Math.sin(t * 5.2) * 4;
  ctx.strokeStyle = '#8c4034';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-36, 392 + breathe); ctx.lineTo(-14, 436 + knit * 0.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(36, 392 + breathe); ctx.lineTo(14, 436 - knit * 0.4); ctx.stroke();
  ctx.fillStyle = '#eebd96';
  ctx.beginPath(); ctx.arc(-14, 438 + knit * 0.4, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(14, 438 - knit * 0.4, 8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d8dde2';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-30, 414 + knit); ctx.lineTo(6, 446); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 414 - knit); ctx.lineTo(-6, 446); ctx.stroke();
  ctx.fillStyle = '#3a8ca8';
  ctx.beginPath(); ctx.roundRect(-20, 440, 40, 44, 6); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  for (let y = 450; y < 480; y += 9) {
    ctx.beginPath(); ctx.moveTo(-20, y); ctx.lineTo(20, y); ctx.stroke();
  }
  ctx.fillStyle = '#3a8ca8';
  ctx.beginPath(); ctx.arc(58, 522, 15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(20,60,80,0.6)';
  ctx.beginPath(); ctx.arc(58, 522, 10, 0.4, 2.6); ctx.stroke();
  ctx.beginPath(); ctx.arc(58, 522, 6, 2.2, 5.2); ctx.stroke();
  ctx.restore();
}

export function drawCat(ctx, state, t) {
  const hasGear = !state.flags.gearTaken;
  shadow(ctx, 898, 484, 46);
  ctx.save();
  ctx.translate(898, 478);
  // tail flicking around the stool
  const flick = Math.sin(t * 2.8) * 9;
  ctx.strokeStyle = '#d97e36';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(34, -18);
  ctx.quadraticCurveTo(62, -6, 56 + flick, 34);
  ctx.stroke();
  ctx.strokeStyle = '#b45f24';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(58 + flick * 0.7, 16); ctx.lineTo(52 + flick * 0.7, 20); ctx.stroke();
  // body loaf
  const fur = ctx.createLinearGradient(-42, -80, 42, 0);
  fur.addColorStop(0, '#eda04e');
  fur.addColorStop(1, '#cf742c');
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(0, -30, 46, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7e3c2';
  ctx.beginPath(); ctx.ellipse(-4, -16, 26, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(150,80,30,0.65)';
  ctx.lineWidth = 5;
  for (const dx of [-24, -8, 10, 26]) {
    ctx.beginPath(); ctx.moveTo(dx, -60); ctx.quadraticCurveTo(dx + 3, -46, dx, -36); ctx.stroke();
  }
  // head with ears
  ctx.fillStyle = '#eda04e';
  ctx.beginPath(); ctx.arc(-30, -66, 25, 0, Math.PI * 2); ctx.fill();
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(-30 + s * 20, -82);
    ctx.lineTo(-30 + s * 26, -106);
    ctx.lineTo(-30 + s * 4, -88);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f2b8a0';
    ctx.beginPath();
    ctx.moveTo(-30 + s * 17, -84);
    ctx.lineTo(-30 + s * 21, -98);
    ctx.lineTo(-30 + s * 8, -87);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#eda04e';
  }
  const blink = (t % 5.1) > 4.9 || state.flags.gearTaken;
  ctx.fillStyle = '#26221f';
  if (blink) {
    ctx.fillRect(-44, -68, 9, 2.4);
    ctx.fillRect(-26, -68, 9, 2.4);
  } else {
    ctx.beginPath(); ctx.ellipse(-40, -67, 3.2, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-21, -67, 3.2, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c96a6a';
  ctx.beginPath();
  ctx.moveTo(-34, -58); ctx.lineTo(-27, -58); ctx.lineTo(-30.5, -53);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 1.6;
  for (const dy of [-4, 1]) {
    ctx.beginPath(); ctx.moveTo(-52, -56 + dy); ctx.lineTo(-70, -58 + dy * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -56 + dy); ctx.lineTo(8, -58 + dy * 2); ctx.stroke();
  }
  // front paws guarding the star gear (or the traded watch)
  if (hasGear) {
    drawGearShape(ctx, -16, -8, 19, 12, 0.3 + Math.sin(t * 1.4) * 0.05, '#e3b355', '#8a5a24');
  } else {
    ctx.fillStyle = '#d9a84e';
    ctx.beginPath(); ctx.arc(-16, -8, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fdf3d8';
    ctx.beginPath(); ctx.arc(-16, -8, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33302a';
    ctx.lineWidth = 2;
    const a = t * 2.2;
    ctx.beginPath(); ctx.moveTo(-16, -8); ctx.lineTo(-16 + Math.cos(a) * 8, -8 + Math.sin(a) * 8); ctx.stroke();
  }
  ctx.fillStyle = '#eda04e';
  ctx.beginPath(); ctx.ellipse(-34, -4, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(2, -4, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
