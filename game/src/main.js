// Vesper Tide boot and frame loop. Renders the painted scene, cast, hotspot
// tags, dialogue and inventory every frame; ?shot= states stage the four
// screenshots deterministically.

import { createState, say, setObjective, updateParticles, drawParticles } from './state.js';
import { paintRoom } from './scene-paint.js';
import { drawHero, drawMaren, drawCat } from './characters.js';
import { drawHotspotTags } from './hotspots.js';
import {
  drawObjective, drawDialogueBar, drawInventoryStrip,
  drawChoices, drawCursor, drawEndingPanel,
} from './ui.js';
import { attachInput, updateHero } from './input.js';
import { SoundBank } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
const sound = new SoundBank();
state.sfx = (name) => sound.play(name);
state.restart = () => { window.location.search = ''; };

function applyShot(name) {
  const f = state.flags;
  state.mouse.inside = true;
  if (name === 'start') {
    state.hero.x = 545;
    state.hero.face = -1;
    state.hover = 'clock';
    state.mouse.x = 695;
    state.mouse.y = 200;
  } else if (name === 'dialogue') {
    f.talked = true;
    state.hero.x = 520;
    state.hero.face = -1;
    say(state, 'Maren', 'Ask, then. But mind Biscuit \u2014 he remembers every shiny thing he\u2019s stolen.');
    state.choices = [
      { id: 'clock', text: 'What stopped the tide clock?' },
      { id: 'cat', text: 'Is that gear Biscuit\u2019s?' },
      { id: 'promise', text: 'I\u2019ll fix it before the tide bell, I promise.' },
    ];
    state.mouse.x = 640;
    state.mouse.y = 466;
  } else if (name === 'play') {
    f.talked = true;
    f.askedClock = true;
    f.drawerOpen = true;
    f.knowsTime = true;
    state.inventory = ['key', 'watch', 'oil', 'gear'];
    state.hero.x = 1010;
    state.hero.face = 1;
    state.selectedItem = 'oil';
    state.hover = 'clock';
    state.mouse.x = 700;
    state.mouse.y = 300;
    say(state, 'Wren', 'Oil from the drawer, gear from Biscuit. Now the Great Tide Clock gets both \u2014 then 11:47.');
    setObjective(state, 'Oil the Great Tide Clock, then fit the Brass Gear');
  } else if (name === 'end') {
    Object.assign(f, {
      talked: true, promised: true, drawerOpen: true, gearTaken: true,
      oiled: true, gearIn: true, timeSet: true, knowsTime: true,
    });
    state.inventory = ['key', 'watch', 'ribbon'];
    state.hero.x = 700;
    state.hero.face = 1;
    state.ended = true;
    state.dawn = 1;
    state.hover = 'rope';
    state.mouse.x = 838;
    state.mouse.y = 240;
    say(state, 'Maren', 'You kept your promise, Wren. Listen \u2014 the quay gates are opening!');
    setObjective(state, 'The tide turns. You did it!');
  }
}

const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) applyShot(shot);
attachInput(canvas, state, sound);

let last = performance.now();
let tickTimer = 0;

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.t += dt;
  const t = state.t;

  updateHero(state, dt);
  updateParticles(state, dt);
  if (state.ended && state.dawn < 1) state.dawn = Math.min(1, state.dawn + dt * 0.25);
  if (state.flags.timeSet && !state.muted) {
    tickTimer += dt;
    if (tickTimer > 1) { tickTimer = 0; sound.play('tick'); }
  }

  paintRoom(ctx, state, t);
  drawMaren(ctx, state, t);
  drawCat(ctx, state, t);
  drawHero(ctx, state, t);
  drawParticles(ctx, state);
  drawHotspotTags(ctx, state, t);
  drawObjective(ctx, state);
  drawChoices(ctx, state);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state, t);
  drawEndingPanel(ctx, state, t);
  drawCursor(ctx, state);

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
