// Mouse and keyboard: hover labels, walk-to-click with the action firing on
// arrival, verb buttons, inventory selection and dialogue choices.

import { SCENE_H } from './state.js';
import { hotspotAt, hotspotById } from './hotspots.js';
import { interact, lookAtItem, hint } from './puzzles.js';
import { chooseDialogue } from './dialogue.js';
import { VERBS, verbRect, slotRect, hintRect, muteRect, choiceRect } from './ui.js';

function inRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function walkTo(state, x, y, pendingId = null) {
  const h = state.hero;
  h.tx = Math.max(90, Math.min(1210, x));
  h.ty = Math.max(498, Math.min(546, y));
  h.pending = pendingId;
  h.face = h.tx >= h.x ? 1 : -1;
}

export function updateHero(state, dt) {
  const h = state.hero;
  if (h.tx === null) { h.moving = false; return; }
  const dx = h.tx - h.x;
  const dy = h.ty - h.y;
  const dist = Math.hypot(dx, dy);
  const step = 430 * dt;
  if (dist <= step) {
    h.x = h.tx;
    h.y = h.ty;
    h.tx = null;
    h.moving = false;
    if (h.pending) {
      const id = h.pending;
      h.pending = null;
      const spot = hotspotById(id);
      if (spot) h.face = spot.x + spot.w / 2 >= h.x ? 1 : -1;
      interact(state, id);
    }
    return;
  }
  h.moving = true;
  h.x += (dx / dist) * step;
  h.y += (dy / dist) * step;
  h.face = dx >= 0 ? 1 : -1;
  const before = Math.floor(h.walkPhase / Math.PI);
  h.walkPhase += dt * 11;
  if (Math.floor(h.walkPhase / Math.PI) !== before && state.sfx) state.sfx('step');
}

export function attachInput(canvas, state, sound) {
  function toGame(ev) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * (1280 / r.width),
      y: (ev.clientY - r.top) * (720 / r.height),
    };
  }

  function refreshHover(x, y) {
    state.mouse.x = x;
    state.mouse.y = y;
    state.mouse.inside = true;
    state.hoverItem = null;
    for (let i = 0; i < state.inventory.length; i++) {
      if (inRect(x, y, slotRect(i))) state.hoverItem = state.inventory[i];
    }
    const spot = y < SCENE_H ? hotspotAt(x, y) : null;
    state.hover = spot ? spot.id : null;
  }

  canvas.addEventListener('mousemove', (ev) => {
    const p = toGame(ev);
    refreshHover(p.x, p.y);
  });
  canvas.addEventListener('mouseleave', () => { state.mouse.inside = false; });

  canvas.addEventListener('click', (ev) => {
    sound.ensure();
    const p = toGame(ev);
    refreshHover(p.x, p.y);

    if (state.choices) {
      for (let i = 0; i < state.choices.length; i++) {
        if (inRect(p.x, p.y, choiceRect(i, state.choices.length))) {
          chooseDialogue(state, i);
          return;
        }
      }
    }
    for (let i = 0; i < VERBS.length; i++) {
      if (inRect(p.x, p.y, verbRect(i))) {
        state.verb = VERBS[i].id;
        state.selectedItem = null;
        state.sfx && state.sfx('click');
        return;
      }
    }
    if (inRect(p.x, p.y, hintRect())) { hint(state); return; }
    if (inRect(p.x, p.y, muteRect())) {
      state.muted = !state.muted;
      sound.muted = state.muted;
      if (!state.muted) state.sfx && state.sfx('click');
      return;
    }
    for (let i = 0; i < state.inventory.length; i++) {
      if (inRect(p.x, p.y, slotRect(i))) {
        const id = state.inventory[i];
        if (state.verb === 'look') lookAtItem(state, id);
        else {
          state.selectedItem = state.selectedItem === id ? null : id;
          state.verb = 'use';
          state.sfx && state.sfx('click');
        }
        return;
      }
    }
    if (p.y < SCENE_H) {
      const spot = hotspotAt(p.x, p.y);
      if (spot) {
        if (Math.abs(state.hero.x - spot.stand) < 34) {
          state.hero.face = spot.x + spot.w / 2 >= state.hero.x ? 1 : -1;
          interact(state, spot.id);
        } else {
          walkTo(state, spot.stand, 540, spot.id);
          state.sfx && state.sfx('click');
        }
      } else {
        walkTo(state, p.x, Math.max(p.y, 505));
      }
    }
  });

  window.addEventListener('keydown', (ev) => {
    sound.ensure();
    const k = ev.key.toLowerCase();
    if (state.choices && ['1', '2', '3', '4'].includes(k)) {
      chooseDialogue(state, Number(k) - 1);
      return;
    }
    if (k === 'l' || k === '1') state.verb = 'look';
    else if (k === 'u' || k === '2') state.verb = 'use';
    else if (k === 't' || k === '3') state.verb = 'talk';
    else if (k === 'h') hint(state);
    else if (k === 'm') { state.muted = !state.muted; sound.muted = state.muted; }
    else if (k === 'escape') { state.selectedItem = null; state.choices = null; }
    else if (k === 'r' && state.ended && state.restart) state.restart();
    else if (k === 'a' || k === 'arrowleft') walkTo(state, state.hero.x - 190, state.hero.y);
    else if (k === 'd' || k === 'arrowright') walkTo(state, state.hero.x + 190, state.hero.y);
    else if (k === ' ' || k === 'enter') {
      const near = hotspotAt(state.hero.x, 470) ||
        ['maren', 'clock', 'cat', 'drawer', 'rope'].map(hotspotById)
          .find((s) => s && Math.abs(s.stand - state.hero.x) < 60);
      if (near) interact(state, near.id);
      ev.preventDefault();
    }
  });
}
