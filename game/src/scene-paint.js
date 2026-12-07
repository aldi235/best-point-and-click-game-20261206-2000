// The painted workshop: moonlit flooded quay through the arched window,
// the Great Tide Clock as focal point, tide chart, shelves and workbench.
// Everything is layered canvas gradients and silhouettes, no image files.

function seeded(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

function glow(ctx, x, y, r, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function paintWindow(ctx, state, t) {
  const dawn = state.dawn;
  ctx.save();
  rr(ctx, 62, 48, 228, 366, 90);
  ctx.clip();
  ctx.fillStyle = grad(ctx, 0, 40, 0, 420, dawn > 0.5
    ? [[0, '#3a5a8c'], [0.55, '#c97e5a'], [1, '#f2b879']]
    : [[0, '#0d1d3d'], [0.55, '#1d3a63'], [1, '#2c5a7c']]);
  ctx.fillRect(55, 40, 245, 380);
  // stars
  ctx.fillStyle = '#eaf2ff';
  for (let i = 0; i < 42; i++) {
    ctx.globalAlpha = (0.35 + 0.6 * seeded(i)) * (1 - dawn);
    ctx.fillRect(66 + seeded(i + 90) * 216, 56 + seeded(i + 40) * 190, 2, 2);
  }
  ctx.globalAlpha = 1;
  // moon with halo
  glow(ctx, 215, 128, 105, '#ffeec2', 0.55);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(215, 128, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214,192,150,0.55)';
  for (const [cx, cy, cr] of [[200, 112, 8], [230, 142, 6], [222, 104, 5]]) {
    ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
  }
  // distant lighthouse silhouette + beam
  ctx.fillStyle = '#12263f';
  ctx.beginPath();
  ctx.moveTo(84, 330); ctx.lineTo(96, 232); ctx.lineTo(112, 232); ctx.lineTo(122, 330); ctx.closePath(); ctx.fill();
  ctx.fillRect(92, 216, 24, 18);
  ctx.save();
  ctx.globalAlpha = 0.16 + 0.05 * Math.sin(t * 0.7);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.moveTo(104, 224); ctx.lineTo(292, 176); ctx.lineTo(292, 238); ctx.closePath(); ctx.fill();
  ctx.restore();
  // flooded quay water with moon path and boats
  ctx.fillStyle = grad(ctx, 0, 318, 0, 420, [[0, '#2e6486'], [1, '#16344e']]);
  ctx.fillRect(55, 318, 245, 102);
  ctx.strokeStyle = 'rgba(247,234,208,0.75)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const y = 330 + i * 10;
    const w = 16 + i * 5 + Math.sin(t * 2 + i) * 5;
    ctx.beginPath(); ctx.moveTo(215 - w / 2, y); ctx.lineTo(215 + w / 2, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(180,220,245,0.4)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const y = 326 + i * 13;
    const x = 70 + seeded(i + 7) * 190 + Math.sin(t * 1.4 + i * 2) * 6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y); ctx.stroke();
  }
  // little boat bobbing
  const bob = Math.sin(t * 1.6) * 3;
  ctx.fillStyle = '#0e2036';
  ctx.beginPath();
  ctx.moveTo(132, 356 + bob); ctx.lineTo(196, 356 + bob); ctx.lineTo(182, 374 + bob); ctx.lineTo(146, 374 + bob);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#0e2036'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(164, 356 + bob); ctx.lineTo(164, 306 + bob); ctx.stroke();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(168, 310 + bob); ctx.lineTo(168, 350 + bob); ctx.lineTo(194, 350 + bob); ctx.closePath(); ctx.fill();
  // rain streaks
  ctx.strokeStyle = 'rgba(200,225,250,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const x = 62 + ((seeded(i + 300) * 240 + t * 60) % 240);
    const y = 48 + ((seeded(i + 400) * 380 + t * 260) % 380);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 14); ctx.stroke();
  }
  ctx.restore();
  // frame + mullions
  ctx.strokeStyle = '#4a2f1c';
  ctx.lineWidth = 12;
  rr(ctx, 62, 48, 228, 366, 90); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(176, 52); ctx.lineTo(176, 414); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(62, 238); ctx.lineTo(290, 238); ctx.stroke();
  ctx.fillStyle = '#5d3b22';
  ctx.fillRect(48, 410, 256, 16);
}

function paintChart(ctx) {
  ctx.save();
  ctx.translate(394, 168);
  ctx.rotate(-0.02);
  ctx.fillStyle = '#e9dcbc';
  rr(ctx, -70, -82, 140, 164, 4); ctx.fill();
  ctx.strokeStyle = '#a98d5f'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#5a4326';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('TIDE CHART', 0, -56);
  ctx.strokeStyle = '#7c9bb5'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = -56; x <= 56; x += 4) {
    const y = -6 + Math.sin(x * 0.09) * 20;
    if (x === -56) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = '#b5542f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 48, 42, 20, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8c3b1e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('11:47', 0, 57);
  ctx.fillStyle = '#c9a86a';
  ctx.beginPath(); ctx.arc(-58, -72, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(58, -72, 6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawGearShape(ctx, x, y, r, teeth, rot, fill, hole) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = a + (Math.PI / teeth) * 0.55;
    const a3 = a + (Math.PI / teeth);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
    ctx.lineTo(Math.cos(a3) * r * 0.78, Math.sin(a3) * r * 0.78);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = hole;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintClock(ctx, state, t) {
  const f = state.flags;
  const running = f.timeSet || state.ended;
  glow(ctx, 695, 200, 240, '#ffca7a', running ? 0.34 : 0.2);
  // case
  ctx.fillStyle = grad(ctx, 585, 0, 805, 0, [[0, '#4c2e1a'], [0.5, '#6f4525'], [1, '#422812']]);
  rr(ctx, 590, 30, 210, 490, 26); ctx.fill();
  ctx.strokeStyle = '#2e1a0c'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#5d3b22';
  rr(ctx, 578, 500, 234, 26, 8); ctx.fill();
  // crest bell
  ctx.fillStyle = '#c9973f';
  ctx.beginPath();
  ctx.moveTo(668, 34); ctx.quadraticCurveTo(695, -6, 722, 34); ctx.closePath(); ctx.fill();
  ctx.fillRect(662, 32, 66, 9);
  // dial
  ctx.fillStyle = '#8a5a24';
  ctx.beginPath(); ctx.arc(695, 188, 112, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9a84e';
  ctx.beginPath(); ctx.arc(695, 188, 104, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = grad(ctx, 620, 110, 770, 270, [[0, '#fdf3d8'], [1, '#ecd9ae']]);
  ctx.beginPath(); ctx.arc(695, 188, 94, 0, Math.PI * 2); ctx.fill();
  // tide waves painted on dial
  ctx.strokeStyle = 'rgba(58,110,140,0.55)'; ctx.lineWidth = 4;
  for (const dy of [42, 58]) {
    ctx.beginPath();
    for (let x = -62; x <= 62; x += 4) {
      const y = 188 + dy + Math.sin(x * 0.11 + dy) * 5;
      if (x === -62) ctx.moveTo(695 + x, y); else ctx.lineTo(695 + x, y);
    }
    ctx.stroke();
  }
  // numerals + ticks
  ctx.fillStyle = '#4a3319';
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  numerals.forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(n, 695 + Math.cos(a) * 72, 188 + Math.sin(a) * 72);
  });
  // hands: frozen at 11:47, sweeping once running
  const mins = running ? 47 + (t * 2) % 13 : 47;
  const hours = 11 + mins / 60;
  const hand = (angle, len, w, color) => {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(695, 188);
    ctx.lineTo(695 + Math.cos(angle) * len, 188 + Math.sin(angle) * len);
    ctx.stroke();
  };
  hand((hours / 12) * Math.PI * 2 - Math.PI / 2, 52, 10, '#33302a');
  hand((mins / 60) * Math.PI * 2 - Math.PI / 2, 80, 7, '#33302a');
  ctx.fillStyle = '#8a5a24';
  ctx.beginPath(); ctx.arc(695, 188, 10, 0, Math.PI * 2); ctx.fill();
  // glass pendulum cabinet
  ctx.fillStyle = 'rgba(20,34,48,0.88)';
  rr(ctx, 632, 312, 126, 178, 16); ctx.fill();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 4; ctx.stroke();
  const swing = running ? Math.sin(t * 2.4) * 0.42 : Math.sin(t * 0.8) * 0.03;
  ctx.save();
  ctx.translate(695, 326);
  ctx.rotate(swing);
  ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 118); ctx.stroke();
  ctx.fillStyle = grad(ctx, -26, 100, 26, 150, [[0, '#f0c66e'], [1, '#b07f2e']]);
  ctx.beginPath(); ctx.arc(0, 128, 27, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // exposed gears beside pendulum: star gear appears once fitted
  drawGearShape(ctx, 648, 352, 21, 9, running ? t * 1.4 : 0.4, '#a87c34', '#14222f');
  if (f.gearIn) drawGearShape(ctx, 742, 352, 24, 12, running ? -t * 1.1 : 0.2, '#e3b355', '#14222f');
  else {
    ctx.strokeStyle = 'rgba(255,214,110,0.5)';
    ctx.setLineDash([5, 6]); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(742, 352, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(646, 490); ctx.lineTo(700, 318); ctx.lineTo(726, 318); ctx.lineTo(676, 490);
  ctx.closePath(); ctx.fill();
}

function paintShelvesAndBench(ctx, state, t) {
  // shelves with jars and books
  for (const sy of [150, 238]) {
    ctx.fillStyle = '#4c2e1a';
    ctx.fillRect(862, sy, 378, 14);
    ctx.fillStyle = '#65401f';
    ctx.fillRect(862, sy, 378, 5);
  }
  const jarColors = ['#7fb5a8', '#c97e5a', '#8fa8d8', '#d9b45c', '#a86a9e', '#6fae7f'];
  for (let i = 0; i < 6; i++) {
    const x = 884 + i * 58;
    ctx.fillStyle = jarColors[i];
    rr(ctx, x, 104 + (i % 3) * 6, 36, 46 - (i % 3) * 6, 8); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(x + 6, 110 + (i % 3) * 6, 7, 30);
    ctx.fillStyle = '#3c2712';
    ctx.fillRect(x + 8, 96 + (i % 3) * 6, 20, 9);
  }
  const bookColors = ['#8c3b2e', '#2e5a6e', '#c9973f', '#4e6e3a', '#6e3a5e', '#a85a2e', '#33507e'];
  for (let i = 0; i < 7; i++) {
    const x = 884 + i * 34;
    ctx.fillStyle = bookColors[i];
    ctx.fillRect(x, 182 + (i % 2) * 5, 27, 56 - (i % 2) * 5);
    ctx.fillStyle = 'rgba(255,240,200,0.7)';
    ctx.fillRect(x + 4, 192 + (i % 2) * 5, 19, 4);
  }
  // little ship in a bottle
  ctx.fillStyle = 'rgba(160,210,225,0.4)';
  rr(ctx, 1140, 196, 92, 42, 20); ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(1186, 204); ctx.lineTo(1186, 226); ctx.lineTo(1208, 226); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5d3b22';
  ctx.fillRect(1162, 226, 52, 7);

  // workbench
  ctx.fillStyle = grad(ctx, 0, 392, 0, 545, [[0, '#6f4525'], [1, '#472a14']]);
  ctx.fillRect(945, 392, 310, 153);
  ctx.fillStyle = '#7d5230';
  ctx.fillRect(935, 380, 330, 20);
  ctx.strokeStyle = 'rgba(40,22,8,0.5)'; ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(945, 392 + i * 38); ctx.lineTo(1255, 392 + i * 38); ctx.stroke();
  }
  // locked / open drawer
  const open = state.flags.drawerOpen;
  ctx.fillStyle = open ? '#2c1a0c' : '#5d3b22';
  rr(ctx, 962, 428, 168, 76, 8); ctx.fill();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 3; ctx.stroke();
  if (open) {
    ctx.fillStyle = '#7d5230';
    ctx.fillRect(962, 492, 168, 14);
    ctx.fillStyle = '#e9dcbc';
    ctx.fillRect(986, 470, 120, 20);
  } else {
    ctx.fillStyle = '#d9a84e';
    ctx.beginPath(); ctx.arc(1046, 458, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a3319';
    ctx.beginPath(); ctx.arc(1046, 455, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(1043.5, 455, 5, 11);
  }
  ctx.strokeStyle = '#d9a84e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1018, 486); ctx.lineTo(1074, 486); ctx.stroke();
  // kettle with steam
  ctx.fillStyle = '#39505e';
  ctx.beginPath(); ctx.ellipse(985, 362, 30, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1010, 352); ctx.lineTo(1034, 338); ctx.lineTo(1014, 366); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#22333e'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(985, 348, 20, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,242,250,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.7 + i * 0.33) % 1;
    ctx.globalAlpha = 0.6 * (1 - ph);
    ctx.beginPath();
    ctx.arc(1028 + Math.sin(ph * 6 + i) * 5, 332 - ph * 42, 5 + ph * 7, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // telescope on the bench, aimed at the window
  ctx.save();
  ctx.translate(1152, 352);
  ctx.rotate(-0.42);
  ctx.fillStyle = grad(ctx, 0, -16, 0, 16, [[0, '#e3b355'], [0.5, '#a87c34'], [1, '#7c5a20']]);
  rr(ctx, -78, -15, 156, 30, 12); ctx.fill();
  ctx.fillStyle = '#5d3b22';
  ctx.fillRect(-30, -17, 14, 34);
  ctx.fillRect(38, -17, 14, 34);
  ctx.fillStyle = '#bfe0ee';
  ctx.beginPath(); ctx.ellipse(-78, 0, 8, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#4c2e1a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1152, 362); ctx.lineTo(1122, 398); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1152, 362); ctx.lineTo(1184, 398); ctx.stroke();
  // tools + candle glow on bench
  glow(ctx, 1085, 350, 70, '#ffb35c', 0.4 + 0.06 * Math.sin(t * 9));
  ctx.fillStyle = '#e9dcbc';
  ctx.fillRect(1078, 344, 14, 36);
  ctx.fillStyle = '#ffcf6e';
  ctx.beginPath(); ctx.ellipse(1085, 336, 6, 11 + Math.sin(t * 11) * 2, 0, 0, Math.PI * 2); ctx.fill();
}

function paintRope(ctx, state, t) {
  const sway = Math.sin(t * 1.1) * (state.ended ? 10 : 3);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(838, 40);
  ctx.quadraticCurveTo(838 + sway, 190, 838 + sway * 1.6, 318);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,64,32,0.7)'; ctx.lineWidth = 2;
  for (let y = 60; y < 310; y += 22) {
    const x = 838 + sway * (y / 320) * 1.4;
    ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y + 9); ctx.stroke();
  }
  // tassel + ribbon once rung
  ctx.fillStyle = '#8c3b2e';
  ctx.beginPath();
  ctx.moveTo(826 + sway * 1.6, 318); ctx.lineTo(850 + sway * 1.6, 318); ctx.lineTo(838 + sway * 1.6, 356);
  ctx.closePath(); ctx.fill();
  if (state.ended) {
    ctx.fillStyle = '#3a8ca8';
    ctx.beginPath(); ctx.ellipse(824 + sway * 1.6, 306, 13, 7, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(852 + sway * 1.6, 306, 13, 7, 0.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#4c2e1a';
  ctx.fillRect(812, 26, 52, 18);
}

export function paintRoom(ctx, state, t) {
  // wall
  ctx.fillStyle = grad(ctx, 0, 0, 0, 552, [[0, '#1b3350'], [0.6, '#17304a'], [1, '#122740']]);
  ctx.fillRect(0, 0, 1280, 552);
  ctx.strokeStyle = 'rgba(255,255,255,0.045)'; ctx.lineWidth = 8;
  for (let x = 40; x < 1280; x += 84) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 470); ctx.stroke();
  }
  // hanging lamp glow, warm pool centre
  glow(ctx, 640, 90, 420, '#ffbe6e', 0.13);
  glow(ctx, 180, 240, 300, '#7fb5d8', 0.12);
  // floorboards in perspective
  ctx.fillStyle = grad(ctx, 0, 462, 0, 552, [[0, '#5d3b22'], [1, '#3c2512']]);
  ctx.fillRect(0, 462, 1280, 90);
  ctx.strokeStyle = 'rgba(30,17,6,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i <= 10; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 150 - 80, 552);
    ctx.lineTo(640 + (i * 150 - 720) * 0.55, 462);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 500); ctx.lineTo(1280, 500); ctx.stroke();
  // rug
  ctx.fillStyle = '#6e2f35';
  ctx.beginPath(); ctx.ellipse(620, 524, 330, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9973f'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(620, 524, 300, 24, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(620, 524, 210, 16, 0, 0, Math.PI * 2); ctx.stroke();
  // seeping flood puddle, moon-bright
  ctx.fillStyle = 'rgba(110,170,205,0.4)';
  ctx.beginPath(); ctx.ellipse(210, 536, 150, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(220,240,255,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const r = ((t * 14 + i * 26) % 78);
    ctx.globalAlpha = 0.55 * (1 - r / 78);
    ctx.beginPath(); ctx.ellipse(210, 536, 20 + r, 3 + r * 0.1, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  paintWindow(ctx, state, t);
  paintChart(ctx);
  paintShelvesAndBench(ctx, state, t);
  paintClock(ctx, state, t);
  paintRope(ctx, state, t);

  // armchair behind Maren
  ctx.fillStyle = grad(ctx, 318, 320, 482, 545, [[0, '#7a3542'], [1, '#54222d']]);
  rr(ctx, 322, 322, 156, 190, 42); ctx.fill();
  ctx.strokeStyle = '#3c1620'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#8c4353';
  rr(ctx, 342, 342, 116, 120, 34); ctx.fill();
  ctx.fillStyle = '#6e2f3a';
  rr(ctx, 312, 428, 42, 92, 18); ctx.fill();
  rr(ctx, 446, 428, 42, 92, 18); ctx.fill();
  // stool Biscuit sits on
  ctx.fillStyle = '#5d3b22';
  ctx.beginPath(); ctx.ellipse(898, 478, 52, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#472a14'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(868, 484); ctx.lineTo(858, 540); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(928, 484); ctx.lineTo(938, 540); ctx.stroke();

  // dust motes in the lamplight
  ctx.fillStyle = '#ffe9c2';
  for (let i = 0; i < 30; i++) {
    const x = (seeded(i + 800) * 1280 + t * 9 * (0.4 + seeded(i))) % 1280;
    const y = 60 + ((seeded(i + 900) * 430 + Math.sin(t * 0.6 + i) * 14 + 430) % 430);
    ctx.globalAlpha = 0.1 + 0.22 * seeded(i + 60);
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // dawn wash once the bell has rung
  if (state.dawn > 0) {
    ctx.fillStyle = grad(ctx, 0, 0, 1280, 552,
      [[0, 'rgba(255,190,120,' + 0.34 * state.dawn + ')'], [1, 'rgba(255,150,90,0)']]);
    ctx.fillRect(0, 0, 1280, 552);
  }
  // vignette
  const v = ctx.createRadialGradient(640, 280, 380, 640, 300, 860);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(4,8,16,0.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, 1280, 552);
}
