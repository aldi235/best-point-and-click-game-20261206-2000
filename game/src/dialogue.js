// Dialogue with Maren the keeper. She remembers what Wren asked, promised
// or said rudely, and her later lines change because of it.

import { say, setObjective } from './state.js';

function marenChoices(state) {
  const f = state.flags;
  const list = [];
  if (!f.askedClock) list.push({ id: 'clock', text: 'What stopped the tide clock?' });
  if (!f.askedCat) list.push({ id: 'cat', text: 'Is that gear Biscuit\u2019s?' });
  if (!f.promised && !f.rude) list.push({ id: 'promise', text: 'I\u2019ll fix it before the tide bell, I promise.' });
  if (!f.rude && !f.promised) list.push({ id: 'rude', text: 'Can\u2019t you fix it yourself?' });
  list.push({ id: 'leave', text: 'I\u2019ll get to work.' });
  return list;
}

export function talkToMaren(state) {
  const f = state.flags;
  if (state.ended) {
    say(state, 'Maren', f.promised
      ? 'You kept your promise, Wren. Listen \u2014 the quay gates are opening.'
      : 'Well now. The gates are opening, and Biscuit owes you an apology.');
    return;
  }
  if (!f.talked) {
    f.talked = true;
    say(state, 'Maren', 'Ask, then. But mind Biscuit \u2014 he remembers every shiny thing he\u2019s stolen.');
  } else if (f.rude && !f.forgiven) {
    say(state, 'Maren', 'Still here? Hm. The clock won\u2019t fix itself, whatever I said about my knees.');
  } else if (f.promised) {
    say(state, 'Maren', 'You promised me that bell before the tide turns. I\u2019m holding you to it, Wren.');
  } else {
    say(state, 'Maren', 'The water\u2019s at the third step already. Whatever you\u2019re planning, plan it faster.');
  }
  state.choices = marenChoices(state);
}

export function chooseDialogue(state, index) {
  if (!state.choices || !state.choices[index]) return;
  const id = state.choices[index].id;
  const f = state.flags;
  state.sfx && state.sfx('click');

  if (id === 'clock') {
    f.askedClock = true;
    say(state, 'Maren', 'Its star gear vanished and the works are dry as bone. Oil\u2019s in my locked drawer \u2014 your brass key fits it.');
    setObjective(state, 'Open the locked drawer with the Brass Key');
  } else if (id === 'cat') {
    f.askedCat = true;
    say(state, 'Maren', 'That\u2019s the clock\u2019s star gear under his paws. He trades only for a ticking sound. Your pocket watch, maybe.');
    if (!f.drawerOpen) setObjective(state, 'Trade Biscuit a ticking sound for the gear');
  } else if (id === 'promise') {
    f.promised = true;
    say(state, 'Maren', 'A promise, is it? Then I\u2019ll remember it \u2014 and so will the tide. Go on, clockmaker.');
  } else if (id === 'rude') {
    f.rude = true;
    say(state, 'Maren', 'With these knees? I remember that tone, Wren. Fix my clock and we\u2019ll call it forgiven.');
  } else {
    state.choices = null;
    say(state, 'Wren', 'Right. Drawer, cat, clock, bell. In some order that works.');
    return;
  }
  state.choices = marenChoices(state);
  if (state.choices.length <= 1) state.choices = null;
}
