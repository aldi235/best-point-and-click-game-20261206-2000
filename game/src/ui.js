// Interface drawn on the canvas: objective pill, dialogue bar with speaker,
// verb buttons, the inventory strip with painted item icons, dialogue
// choices, the cursor label and the ending panel.

import { ITEMS } from './state.js';
import { hotspotById } from './hotspots.js';
import { drawGearShape } from './scene-paint.js';

export const VERBS = [
  { id: 'look', label: 'LOOK', key: 'L' },
  { id: 'use', label: 'USE', key: 'U' },
  { id: 'talk', label: 'TALK', key: 'T' },
];

export function verbRect(i) { return { x: 18 + i * 104, y: 648, w: 94, h: 54 }; }
export function slotRect(i) { return { x: 352 + i * 104, y: 642, w: 94, h: 66 }; }
export function hintRect() { return { x: 1052, y: 648, w: 96, h: 54 }; }
export function muteRect() { return { x: 1160, y: 648, w: 96, h: 54 }; }
export function choiceRect(i, count) {
  const w = 620;
  return { x: 330, y: 398 + i * 48, w, h: 42, count };
}

function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(16, h / 2));
  ctx.fill();
  ctx.stroke();
}

export function drawObjective(ctx, state) {
  ctx.save();
  ctx.font = 'bold 19px Georgia, serif';
  const text = '\u2605 ' + state.objective;
  const w = ctx.measureText(text).width + 36;
  pill(ctx, 18, 14, w, 40, 'rgba(13,26,42,0.88)', 'rgba(255,214,110,0.8)');
  ctx.fillStyle = '#ffe9b8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 36, 35);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,243,214,0.92)';
  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = 6;
  ctx.fillText('VESPER TIDE', 1262, 34);
  ctx.restore();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

const SPEAKER_COLORS = {
  Maren: '#e89a7a', Wren: '#8fd8d2', Biscuit: '#ffb35c', Hint: '#ffe9a8',
};

export function drawDialogueBar(ctx, state) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 552, 0, 632);
  g.addColorStop(0, '#1d2f47');
  g.addColorStop(1, '#132238');
  ctx.fillStyle = g;
  ctx.fillRect(0, 552, 1280, 80);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(0, 552, 1280, 3);
  // speaker tag
  ctx.font = 'bold 20px Georgia, serif';
  const nameW = ctx.measureText(state.speaker).width + 30;
  pill(ctx, 22, 570, nameW, 40, 'rgba(10,20,34,0.9)', SPEAKER_COLORS[state.speaker] || '#ffd66e');
  ctx.fillStyle = SPEAKER_COLORS[state.speaker] || '#ffd66e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.speaker, 22 + nameW / 2, 591);
  // the line itself
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#fdf6e3';
  ctx.textAlign = 'left';
  const lines = wrapText(ctx, '\u201C' + state.line + '\u201D', 1280 - 70 - nameW);
  lines.forEach((ln, i) => ctx.fillText(ln, 46 + nameW, 578 + i * 27));
  ctx.restore();
}

export function drawItemIcon(ctx, id, cx, cy, t) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'key') {
    ctx.strokeStyle = '#e3b355';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-14, -8, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(22, 20); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(14, 13); ctx.lineTo(24, 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(21, 19); ctx.lineTo(30, 12); ctx.stroke();
  } else if (id === 'watch') {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -22, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#d9a84e';
    ctx.beginPath(); ctx.arc(0, 2, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fdf3d8';
    ctx.beginPath(); ctx.arc(0, 2, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#33302a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-3, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(11, 8); ctx.stroke();
  } else if (id === 'oil') {
    ctx.fillStyle = '#8a5a24';
    ctx.fillRect(-6, -24, 12, 10);
    const g = ctx.createLinearGradient(-16, -14, 16, 24);
    g.addColorStop(0, '#e8a83c');
    g.addColorStop(1, '#b06a1e');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-7, -14); ctx.lineTo(7, -14);
    ctx.quadraticCurveTo(18, 2, 15, 16);
    ctx.quadraticCurveTo(0, 26, -15, 16);
    ctx.quadraticCurveTo(-18, 2, -7, -14);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.ellipse(-7, 4, 4, 10, 0.2, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'gear') {
    drawGearShape(ctx, 0, 0, 24, 12, 0.3 + Math.sin(t * 1.2) * 0.04, '#e3b355', '#1d2f47');
  } else if (id === 'ribbon') {
    ctx.fillStyle = '#3a8ca8';
    ctx.beginPath(); ctx.ellipse(-14, -4, 16, 9, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, -4, 16, 9, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2e6e86';
    ctx.beginPath(); ctx.arc(0, -2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, 4); ctx.lineTo(-14, 24); ctx.lineTo(-2, 20); ctx.lineTo(2, 6);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawInventoryStrip(ctx, state, t) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 632, 0, 720);
  g.addColorStop(0, '#2c1d10');
  g.addColorStop(1, '#1c1208');
  ctx.fillStyle = g;
  ctx.fillRect(0, 632, 1280, 88);
  ctx.fillStyle = '#c9973f';
  ctx.fillRect(0, 632, 1280, 3);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  VERBS.forEach((v, i) => {
    const r = verbRect(i);
    const active = state.verb === v.id && !state.selectedItem;
    pill(ctx, r.x, r.y, r.w, r.h, active ? '#7a4a12' : 'rgba(255,240,210,0.08)',
      active ? '#ffd66e' : 'rgba(255,214,110,0.4)');
    ctx.fillStyle = active ? '#fff3d6' : '#d8c9a8';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(v.label, r.x + r.w / 2, r.y + 22);
    ctx.font = '13px Georgia, serif';
    ctx.fillStyle = 'rgba(255,240,210,0.55)';
    ctx.fillText('key ' + v.key, r.x + r.w / 2, r.y + 42);
  });

  for (let i = 0; i < 5; i++) {
    const r = slotRect(i);
    const id = state.inventory[i];
    const selected = id && state.selectedItem === id;
    const hovered = id && state.hoverItem === id;
    pill(ctx, r.x, r.y + 8, r.w, r.h - 6,
      selected ? 'rgba(122,74,18,0.95)' : hovered ? 'rgba(255,240,210,0.16)' : 'rgba(255,240,210,0.07)',
      selected ? '#ffd66e' : 'rgba(255,214,110,0.45)');
    if (id) {
      drawItemIcon(ctx, id, r.x + r.w / 2, r.y + 30, t);
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillStyle = '#fff3d6';
      ctx.fillText(ITEMS[id].name, r.x + r.w / 2, r.y + 60);
    }
  }

  const hr = hintRect();
  pill(ctx, hr.x, hr.y, hr.w, hr.h, 'rgba(255,240,210,0.08)', 'rgba(255,214,110,0.4)');
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('HINT', hr.x + hr.w / 2, hr.y + 22);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(255,240,210,0.55)';
  ctx.fillText('key H', hr.x + hr.w / 2, hr.y + 42);

  const mr = muteRect();
  pill(ctx, mr.x, mr.y, mr.w, mr.h, 'rgba(255,240,210,0.08)', 'rgba(255,214,110,0.4)');
  ctx.fillStyle = '#ffe9b8';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(state.muted ? 'MUTED' : 'SOUND', mr.x + mr.w / 2, mr.y + 22);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = 'rgba(255,240,210,0.55)';
  ctx.fillText('key M', mr.x + mr.w / 2, mr.y + 42);
  ctx.restore();
}

export function drawChoices(ctx, state) {
  if (!state.choices) return;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  state.choices.forEach((c, i) => {
    const r = choiceRect(i, state.choices.length);
    const hovered = state.mouse.x >= r.x && state.mouse.x <= r.x + r.w &&
      state.mouse.y >= r.y && state.mouse.y <= r.y + r.h;
    pill(ctx, r.x, r.y, r.w, r.h,
      hovered ? 'rgba(122,74,18,0.96)' : 'rgba(13,26,42,0.92)',
      hovered ? '#ffd66e' : 'rgba(143,216,210,0.75)');
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillStyle = '#8fd8d2';
    ctx.fillText((i + 1) + '.', r.x + 18, r.y + r.h / 2 + 1);
    ctx.fillStyle = '#fdf6e3';
    ctx.fillText(c.text, r.x + 52, r.y + r.h / 2 + 1);
  });
  ctx.restore();
}

export function cursorLabel(state) {
  if (state.hoverItem) {
    return (state.verb === 'look' ? 'Look at ' : 'Use ') + ITEMS[state.hoverItem].name;
  }
  if (!state.hover) return null;
  const h = hotspotById(state.hover);
  if (!h) return null;
  const name = h.id === 'drawer' && state.flags.drawerOpen ? 'Open Drawer' : h.name;
  if (state.selectedItem) return 'Use ' + ITEMS[state.selectedItem].name + ' on ' + name;
  const verbWord = state.verb === 'look' ? 'Look at' : state.verb === 'talk' ? 'Talk to' : 'Use';
  return verbWord + ' ' + name;
}

export function drawCursor(ctx, state) {
  if (!state.mouse.inside) return;
  const { x, y } = state.mouse;
  ctx.save();
  ctx.fillStyle = state.hover || state.hoverItem ? '#ffd66e' : '#fdf6e3';
  ctx.strokeStyle = 'rgba(20,14,6,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y + 24);
  ctx.lineTo(x + 7, y + 18);
  ctx.lineTo(x + 11, y + 28);
  ctx.lineTo(x + 15, y + 26);
  ctx.lineTo(x + 11, y + 16);
  ctx.lineTo(x + 19, y + 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  const label = cursorLabel(state);
  if (label) {
    ctx.font = 'bold 18px Georgia, serif';
    const w = ctx.measureText(label).width + 26;
    const lx = Math.min(x + 22, 1280 - w - 8);
    const ly = Math.max(8, y - 44);
    pill(ctx, lx, ly, w, 34, 'rgba(13,26,42,0.94)', '#ffd66e');
    ctx.fillStyle = '#fff3d6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + w / 2, ly + 18);
  }
  ctx.restore();
}

export function drawEndingPanel(ctx, state, t) {
  if (!state.ended) return;
  ctx.save();
  const w = 560;
  const x = (1280 - w) / 2;
  const y = 96;
  pill(ctx, x, y, w, 128, 'rgba(13,26,42,0.88)', '#ffd66e');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillStyle = '#ffe9b8';
  ctx.fillText('THE TIDE TURNS', 640, y + 40);
  ctx.font = '21px Georgia, serif';
  ctx.fillStyle = '#fdf6e3';
  ctx.fillText('The bell rings, the gates open, and dawn comes to Vesper Quay.', 640, y + 78);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#8fd8d2';
  if (Math.sin(t * 2.4) > -0.4) ctx.fillText('Thanks for playing \u2014 press R to play again', 640, y + 106);
  ctx.restore();
}
