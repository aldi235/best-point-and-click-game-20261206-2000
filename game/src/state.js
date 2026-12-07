// Story state for Vesper Tide: the hero, inventory, flags the NPC remembers,
// the current dialogue line and the objective shown to the player.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const SCENE_H = 552;

export const ITEMS = {
  key:   { name: 'Brass Key',    desc: 'Maren\u2019s spare key. The bow is stamped with a tiny wave.' },
  watch: { name: 'Pocket Watch', desc: 'Stopped at 11:47. It still ticks when you shake it \u2014 Biscuit loves that sound.' },
  oil:   { name: 'Oil Flask',    desc: 'Clock oil, amber and faintly smelling of oranges.' },
  gear:  { name: 'Brass Gear',   desc: 'Warm from Biscuit\u2019s paws. Twelve teeth, one stamped with a star.' },
  ribbon:{ name: 'Tide Ribbon',  desc: 'Maren tied it to the bell rope the year the gates first opened.' },
};

export function createState() {
  return {
    t: 0,
    hero: { x: 545, y: 540, tx: null, ty: 540, face: -1, walkPhase: 0, moving: false, pending: null },
    verb: 'use',
    selectedItem: null,
    hover: null,
    hoverItem: null,
    mouse: { x: 695, y: 200, inside: false },
    inventory: ['key', 'watch'],
    flags: {},
    speaker: 'Maren',
    line: 'The tide clock stopped at 11:47, Wren. If it doesn\u2019t ring, the quay gates won\u2019t open.',
    choices: null,
    objective: 'Ask Maren why the tide clock stopped',
    dawn: 0,
    ended: false,
    muted: false,
    particles: [],
    sfx: null,
    restart: null,
  };
}

export function say(state, speaker, line) {
  state.speaker = speaker;
  state.line = line;
}

export function setObjective(state, text) {
  state.objective = text;
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function burst(state, x, y, color, count = 18) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (i % 5) * 0.37;
    const sp = 40 + (i % 7) * 16;
    state.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 55,
      life: 0.9, maxLife: 0.9, color, size: 2 + (i % 3),
    });
  }
}

export function updateParticles(state, dt) {
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 130 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
}

export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
