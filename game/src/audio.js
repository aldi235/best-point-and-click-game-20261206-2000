// All sound is synthesized with WebAudio oscillators: clicks, chimes,
// the cat, the unlocking drawer and the great tide bell. No audio files.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, dur, type = 'sine', gain = 0.12, delay = 0, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  play(name) {
    if (this.muted) return;
    if (name === 'click') this.tone(660, 0.07, 'triangle', 0.06);
    else if (name === 'step') this.tone(140, 0.06, 'sine', 0.025);
    else if (name === 'tick') this.tone(1150, 0.03, 'square', 0.012);
    else if (name === 'unlock') {
      this.tone(320, 0.09, 'square', 0.05);
      this.tone(520, 0.14, 'triangle', 0.09, 0.09);
    } else if (name === 'chime') {
      [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.07, i * 0.09));
    } else if (name === 'meow') {
      this.tone(620, 0.32, 'sawtooth', 0.035, 0, 940);
      this.tone(940, 0.22, 'sawtooth', 0.03, 0.3, 540);
    } else if (name === 'gear') {
      this.tone(440, 0.1, 'square', 0.04);
      this.tone(880, 0.22, 'triangle', 0.08, 0.1);
    } else if (name === 'bell') {
      [196, 392, 587, 784, 1175].forEach((f, i) =>
        this.tone(f, 2.6 - i * 0.3, 'sine', 0.14 - i * 0.02, 0));
      [196, 392, 587].forEach((f, i) =>
        this.tone(f, 2.2, 'sine', 0.1 - i * 0.02, 0.9));
    }
  }
}
