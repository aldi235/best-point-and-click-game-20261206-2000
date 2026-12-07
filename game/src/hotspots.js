// Hotspot definitions: what in the painted scene can be used, where the hero
// stands to use it, and the floating name tags that mark usable things.

export const HOTSPOTS = [
  { id: 'cat',       name: 'Biscuit & Gear',   x: 845, y: 360, w: 105, h: 150, stand: 812, label: [898, 528], tag: true },
  { id: 'drawer',    name: 'Locked Drawer',    x: 958, y: 425, w: 175, h: 82,  stand: 1045, label: [1045, 528], tag: true },
  { id: 'rope',      name: 'Bell Rope',        x: 818, y: 55,  w: 42,  h: 300, stand: 838, label: [838, 378], tag: true },
  { id: 'telescope', name: 'Brass Telescope',  x: 1075, y: 300, w: 165, h: 90, stand: 1135, label: [1155, 300], tag: false },
  { id: 'maren',     name: 'Maren the Keeper', x: 325, y: 320, w: 155, h: 220, stand: 520, label: [402, 528], tag: true },
  { id: 'clock',     name: 'Great Tide Clock', x: 585, y: 25,  w: 220, h: 495, stand: 695, label: [695, 540], tag: true },
  { id: 'chart',     name: 'Tide Chart',       x: 320, y: 82,  w: 148, h: 172, stand: 455, label: [394, 272], tag: true },
  { id: 'window',    name: 'Flooded Quay',     x: 55,  y: 42,  w: 242, h: 378, stand: 275, label: [176, 438], tag: false },
];

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) || null;
}

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function sparkle(ctx, x, y, r, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
}

export function drawHotspotTags(ctx, state, t) {
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const h of HOTSPOTS) {
    const hovered = state.hover === h.id;
    if (hovered) {
      ctx.strokeStyle = 'rgba(255, 214, 110, 0.95)';
      ctx.lineWidth = 3;
      ctx.shadowColor = 'rgba(255, 190, 70, 0.9)';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.roundRect(h.x + 3, h.y + 3, h.w - 6, h.h - 6, 14);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    if (!h.tag && !hovered) continue;
    const label = h.id === 'drawer' && state.flags.drawerOpen ? 'Open Drawer' : h.name;
    const w = ctx.measureText(label).width + 22;
    const [lx, ly] = h.label;
    ctx.fillStyle = hovered ? 'rgba(122, 74, 18, 0.94)' : 'rgba(16, 28, 44, 0.82)';
    ctx.strokeStyle = hovered ? '#ffd66e' : 'rgba(255, 214, 110, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(lx - w / 2, ly - 14, w, 28, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff3d6';
    ctx.fillText(label, lx, ly + 1);
    const tw = 0.35 + 0.3 * Math.sin(t * 2.6 + h.x * 0.05);
    sparkle(ctx, lx - w / 2 - 4, ly - 12, 7, tw + 0.25);
    sparkle(ctx, lx + w / 2 + 4, ly + 10, 5, tw);
  }
  ctx.restore();
}
