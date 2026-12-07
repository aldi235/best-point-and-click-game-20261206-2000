// The story puzzle chain: drawer oil + Biscuit's gear + the 11:47 setting
// restart the Great Tide Clock, then the bell rope opens the quay gates.

import { say, setObjective, addItem, removeItem, hasItem, burst, ITEMS } from './state.js';
import { talkToMaren } from './dialogue.js';

const LOOK = {
  window: ['Wren', 'The quay is a lake. Boats bump the third step, and the moon is doing its best.'],
  chart: ['Wren', 'Tide chart: gates open when the clock rings at 11:47. Someone circled it three times.'],
  maren: ['Wren', 'Maren, keeper of the quay gates for forty years. Knitting a scarf for a lighthouse, probably.'],
  clock: ['Wren', 'The Great Tide Clock. Hands frozen at 11:47, star gear missing, works dry and sulking.'],
  rope: ['Wren', 'The bell rope. Pull it once the clock runs, and the quay gates swing open.'],
  cat: ['Wren', 'Biscuit, orange and unrepentant, is sitting on the clock\u2019s star gear like it\u2019s a throne.'],
  drawer: ['Wren', 'A locked workbench drawer. Something glass clinks inside when I knock.'],
  telescope: ['Wren', 'Through the telescope: the gate chains, rusted shut, waiting for the bell like everyone else.'],
};

export function lookAtItem(state, id) {
  say(state, 'Wren', ITEMS[id].name + ' \u2014 ' + ITEMS[id].desc);
  if (id === 'watch') state.flags.knowsTime = true;
  state.sfx && state.sfx('click');
}

function clockProgress(state) {
  const f = state.flags;
  const done = [f.oiled, f.gearIn, f.timeSet].filter(Boolean).length;
  if (done === 3) {
    setObjective(state, 'Pull the Bell Rope!');
    say(state, 'Maren', f.promised
      ? 'It\u2019s ticking! You promised me a bell, Wren \u2014 pull that rope!'
      : 'It\u2019s ticking! Pull the bell rope, quickly now!');
  } else if (f.oiled && f.gearIn) {
    setObjective(state, 'Set the clock hands to 11:47 (USE the clock)');
  } else if (f.oiled || f.gearIn) {
    setObjective(state, f.oiled ? 'Fit Biscuit\u2019s Brass Gear into the clock' : 'Oil the clock works');
  }
  return done;
}

export function useItemOn(state, item, id) {
  const f = state.flags;
  state.selectedItem = null;

  if (item === 'key' && id === 'drawer' && !f.drawerOpen) {
    f.drawerOpen = true;
    addItem(state, 'oil');
    say(state, 'Wren', 'The brass key turns. Inside: a flask of clock oil, exactly where Maren said.');
    setObjective(state, hasItem(state, 'gear') ? 'Oil the Great Tide Clock' : 'Trade Biscuit a ticking sound for the gear');
    burst(state, 1045, 460, '#ffd66e');
    state.sfx && state.sfx('unlock');
    return;
  }
  if (item === 'watch' && id === 'cat' && !f.gearTaken) {
    f.gearTaken = true;
    addItem(state, 'gear');
    say(state, 'Wren', 'Tick, tick, tick. Biscuit trades the star gear for the sound and looks very pleased with himself.');
    setObjective(state, f.drawerOpen ? 'Fit the Brass Gear into the clock' : 'Open the locked drawer with the Brass Key');
    burst(state, 898, 420, '#ffb35c');
    state.sfx && state.sfx('meow');
    setTimeout(() => state.sfx && state.sfx('gear'), 350);
    return;
  }
  if (item === 'oil' && id === 'clock' && !f.oiled) {
    f.oiled = true;
    removeItem(state, 'oil');
    say(state, 'Wren', 'Amber oil over every dry tooth. The works sigh like an old dog settling down.');
    burst(state, 695, 300, '#ffc46b');
    state.sfx && state.sfx('chime');
    clockProgress(state);
    return;
  }
  if (item === 'gear' && id === 'clock' && !f.gearIn) {
    f.gearIn = true;
    removeItem(state, 'gear');
    say(state, 'Wren', 'The star gear clicks home. Somewhere inside, the clock remembers what it\u2019s for.');
    burst(state, 695, 260, '#ffe9a8', 26);
    state.sfx && state.sfx('gear');
    clockProgress(state);
    return;
  }
  if (item === 'key' && id === 'clock') {
    say(state, 'Wren', 'The key doesn\u2019t wind this clock. It needs its gear, oil, and the right time.');
    return;
  }
  say(state, 'Wren', 'That doesn\u2019t belong there. The story wants something else.');
  state.sfx && state.sfx('click');
}

export function interact(state, id) {
  const f = state.flags;
  if (state.selectedItem) {
    useItemOn(state, state.selectedItem, id);
    return;
  }
  if (state.verb === 'look') {
    const [who, line] = LOOK[id];
    say(state, who, line);
    if (id === 'chart' || id === 'clock') f.knowsTime = true;
    state.sfx && state.sfx('click');
    return;
  }
  if (state.verb === 'talk') {
    if (id === 'maren') talkToMaren(state);
    else if (id === 'cat') {
      say(state, 'Biscuit', 'Mrrp. (Translation: the gear is mine until something ticks.)');
      state.sfx && state.sfx('meow');
    } else say(state, 'Wren', 'It declines to answer. Fair enough.');
    return;
  }
  // USE verb
  if (id === 'maren') { talkToMaren(state); return; }
  if (id === 'drawer') {
    say(state, 'Wren', f.drawerOpen
      ? 'Empty now, except for a smell of oranges and forty years of spare screws.'
      : 'Locked. My brass key looks like it was cut for exactly this.');
    if (!f.drawerOpen) setObjective(state, 'Select the Brass Key, then click the drawer');
  } else if (id === 'cat') {
    say(state, 'Wren', f.gearTaken
      ? 'Biscuit is asleep on my ticking watch. A fair trade, by cat law.'
      : 'He guards the gear with both paws. I need a sound he wants more.');
    state.sfx && state.sfx('meow');
  } else if (id === 'clock') {
    if (f.oiled && f.gearIn && !f.timeSet) {
      if (f.knowsTime || hasItem(state, 'watch')) {
        f.timeSet = true;
        say(state, 'Wren', 'Hands eased to 11:47 \u2014 the minute the gates remember. The pendulum wakes up.');
        burst(state, 695, 185, '#fff3d6', 30);
        state.sfx && state.sfx('chime');
        clockProgress(state);
      } else {
        say(state, 'Wren', 'Set it to when? The tide chart would know.');
      }
    } else if (f.timeSet) {
      say(state, 'Wren', 'Ticking beautifully. Now the bell rope, before the tide turns.');
    } else {
      const missing = [];
      if (!f.gearIn) missing.push('its star gear (Biscuit has it)');
      if (!f.oiled) missing.push('oil (locked drawer)');
      say(state, 'Wren', 'The clock still needs ' + missing.join(' and ') + '.');
    }
  } else if (id === 'rope') {
    if (f.oiled && f.gearIn && f.timeSet && !state.ended) {
      state.ended = true;
      f.forgiven = true;
      addItem(state, 'ribbon');
      say(state, 'Maren', f.promised
        ? 'You kept your promise, Wren. Listen \u2014 the quay gates are opening!'
        : 'The gates are opening! And Wren\u2026 all is forgiven. Mostly.');
      setObjective(state, 'The tide turns. You did it!');
      burst(state, 838, 120, '#ffe9a8', 40);
      burst(state, 695, 185, '#ffd66e', 40);
      state.sfx && state.sfx('bell');
    } else if (!state.ended) {
      say(state, 'Wren', 'The bell only opens the gates once the clock rings true. Fix the clock first.');
    }
  } else if (id === 'chart') {
    f.knowsTime = true;
    say(state, 'Wren', LOOK.chart[1]);
  } else if (id === 'window') {
    say(state, 'Wren', LOOK.window[1]);
  } else if (id === 'telescope') {
    say(state, 'Wren', LOOK.telescope[1]);
  }
}

export function hint(state) {
  const f = state.flags;
  let line;
  if (state.ended) line = 'You rang the tide bell. Press R to play again.';
  else if (!f.talked) line = 'Talk to Maren (TALK verb, or just click her).';
  else if (!f.drawerOpen && !f.gearTaken) line = 'Brass Key on the drawer for oil; Pocket Watch on Biscuit for the gear.';
  else if (!f.drawerOpen) line = 'Select the Brass Key in your inventory, then click the Locked Drawer.';
  else if (!f.gearTaken) line = 'Select the Pocket Watch, then click Biscuit. He trades for ticking.';
  else if (!f.oiled) line = 'Select the Oil Flask, then click the Great Tide Clock.';
  else if (!f.gearIn) line = 'Select the Brass Gear, then click the Great Tide Clock.';
  else if (!f.timeSet) line = 'USE the clock to set its hands to 11:47.';
  else line = 'Pull the Bell Rope!';
  say(state, 'Hint', line);
  state.sfx && state.sfx('click');
}
