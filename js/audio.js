/* Som: tudo sintetizado na hora com WebAudio. Só os gritos dos Pokémon vêm da PokéAPI. */
const Snd = {
  ctx: null, noise: null, song: null, timer: 0,
  on() {
    if (!OPT.sfx && !OPT.music) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      this.ctx = new AC();
      const n = this.ctx.sampleRate, b = this.ctx.createBuffer(1, n, n), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      this.noise = b;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => { });
    return this.ctx;
  },
  env(g, t, dur, vol) { g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); },
  tone(f0, f1, dur, type = 'square', vol = 0.07, at = 0) {
    const c = this.on(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    this.env(g, t, dur, vol); o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur);
  },
  hiss(f0, f1, dur, vol = 0.12, at = 0, q = 1) {
    const c = this.on(); if (!c) return;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    this.env(g, t, dur, vol); s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + dur);
  },
  play(k) {
    if (!OPT.sfx) return;
    const T = (...a) => this.tone(...a), H = (...a) => this.hiss(...a);
    switch (k) {
      case 'hit': H(900, 200, .16, .3); T(180, 60, .12, 'square', .08); break;
      case 'super': H(1600, 160, .26, .38); T(300, 50, .22, 'sawtooth', .1); break;
      case 'weak': H(400, 180, .1, .16); break;
      case 'crit': T(1200, 300, .12, 'square', .08); H(2000, 200, .25, .35, .04); break;
      case 'faint': T(420, 60, .5, 'square', .08); break;
      case 'heal': [523, 659, 784, 1046].forEach((f, i) => T(f, f, .12, 'triangle', .12, i * .09)); break;
      case 'level': [523, 659, 784, 1046, 1318].forEach((f, i) => T(f, f, .1, 'square', .05, i * .07)); break;
      case 'caught': [392, 523, 659, 784, 659, 784, 1046].forEach((f, i) => T(f, f, .14, 'square', .05, i * .11)); break;
      case 'badge': [523, 523, 523, 698, 880, 784, 1046].forEach((f, i) => T(f, f, .18, 'square', .06, i * .13)); break;
      case 'ball': T(300, 900, .2, 'sine', .1); break;
      case 'shake': T(160, 120, .09, 'square', .07); H(500, 300, .06, .1); break;
      case 'pop': H(1200, 3000, .14, .2); T(400, 900, .1, 'triangle', .1); break;
      case 'up': T(300, 900, .28, 'triangle', .1); T(450, 1350, .28, 'triangle', .06, .05); break;
      case 'down': T(700, 200, .32, 'triangle', .1); break;
      case 'tap': T(660, 660, .03, 'square', .025); break;
      case 'fire': H(500, 1400, .5, .28, 0, .7); break;
      case 'water': H(1800, 500, .45, .26, 0, .8); break;
      case 'zap': for (let i = 0; i < 5; i++) T(1500 - i * 120, 200, .07, 'sawtooth', .07, i * .06); break;
      case 'ice': [1800, 2200, 2700, 2000].forEach((f, i) => T(f, f * .8, .12, 'sine', .06, i * .07)); break;
      case 'leaf': for (let i = 0; i < 4; i++) H(3000, 1500, .08, .16, i * .07); break;
      case 'wind': H(300, 1200, .55, .24, 0, 2); break;
      case 'quake': H(90, 60, .7, .6, 0, .6); T(60, 35, .6, 'square', .1); break;
      case 'rock': for (let i = 0; i < 4; i++) H(260, 90, .13, .45, i * .11); break;
      case 'psy': T(500, 1100, .3, 'sine', .1); T(760, 420, .4, 'sine', .08, .15); break;
      case 'ghost': T(220, 90, .6, 'sine', .14); T(233, 95, .6, 'sine', .1); break;
      case 'poison': for (let i = 0; i < 5; i++) T(180 + i * 40, 320 + i * 30, .07, 'sine', .11, i * .08); break;
      case 'beam': T(900, 300, .5, 'sawtooth', .07); H(2000, 800, .5, .14); break;
      case 'boom': H(700, 50, .9, .7, 0, .5); T(120, 25, .8, 'square', .12); break;
      case 'sing': [659, 784, 880, 784, 659].forEach((f, i) => T(f, f, .13, 'sine', .08, i * .11)); break;
      case 'cut': H(4000, 900, .12, .3, 0, 2); break;
      case 'evolve': [262, 330, 392, 523, 659, 784, 1046, 1318].forEach((f, i) => T(f, f * 1.01, .22, 'triangle', .09, i * .12)); break;
    }
  },
  cries: 'https://raw.githubusercontent.com/PokeAPI/cries/main/',
  cry(id) {
    if (!OPT.sfx) return;
    const a = new Audio(`${this.cries}cries/pokemon/latest/${id}.ogg`);
    a.volume = .25; a.play().catch(() => { });
  },
  /* trilhas próprias: melodia e baixo em semitons (null = pausa) */
  SONGS: {
    map: { bpm: 108, m: [0, null, 4, 7, 9, null, 7, null, 5, null, 4, 2, 4, null, null, null, 0, null, 4, 7, 12, null, 9, null, 7, 5, 4, 2, 0, null, null, null], b: [-24, -17, -24, -17, -19, -12, -17, -17, -24, -17, -15, -15, -19, -17, -24, -24] },
    wild: { bpm: 168, m: [0, 3, 0, 7, 0, 3, 8, 7, 0, 3, 0, 7, 10, 8, 7, 3, -2, 2, -2, 5, -2, 2, 7, 5, 3, 2, 3, 5, 7, null, 7, null], b: [-24, -24, -12, -24, -24, -24, -12, -17, -26, -26, -14, -26, -21, -21, -17, -17] },
    boss: { bpm: 184, m: [0, 1, 0, null, 7, 6, 7, null, 0, 1, 0, null, 10, 8, 6, 3, 0, 1, 0, null, 12, 11, 12, null, 10, 8, 7, 6, 3, 1, 0, null], b: [-24, -24, -23, -24, -24, -24, -18, -18, -24, -24, -23, -24, -16, -17, -18, -23] }
  },
  music(k) {
    if (!OPT.music) k = null;
    if (this.song === k) return;
    clearInterval(this.timer); this.song = k;
    const s = k && this.SONGS[k], c = s && this.on(); if (!s || !c) return;
    const st = 30 / s.bpm; let i = 0, next = c.currentTime + .1;
    this.timer = setInterval(() => {
      if (document.hidden) { next = c.currentTime + .1; return; }
      while (next < c.currentTime + .25) {
        const at = next - c.currentTime, f = n => 392 * Math.pow(2, n / 12), m = s.m[i % s.m.length];
        if (m !== null) this.tone(f(m), f(m), st * .9, 'square', .018, at);
        if (i % 2 === 0) { const b = s.b[(i / 2) % s.b.length]; this.tone(f(b), f(b), st * 1.7, 'triangle', .06, at); }
        i++; next += st;
      }
    }, 80);
  }
};
