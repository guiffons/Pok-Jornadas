/* Efeitos de golpe: partículas em pixel num canvas de meia resolução, sincronizadas com som e tremor. */
const FX = (() => {
  const PAL = {
    fire: ['#fff3b0', '#ffc53d', '#f5822a', '#d3401f'], water: ['#eafcff', '#8fd8f5', '#3f9fe0', '#1f62b0'], grass: ['#e3f7a8', '#8ede6a', '#4fae44', '#2b7030'],
    electric: ['#ffffff', '#fff27a', '#f2c82a', '#b98a12'], ice: ['#ffffff', '#dff6ff', '#8fd8ee', '#4f9cc8'], psychic: ['#ffe3f3', '#f28ac0', '#c45ad0', '#7d3bb8'],
    rock: ['#e0cda0', '#b09a68', '#84704a', '#554732'], ground: ['#f0d79a', '#caa45c', '#96703c', '#5f4527'], poison: ['#f0c8ff', '#c57be0', '#8f49b5', '#582a78'],
    fighting: ['#ffe9c9', '#ff9a5a', '#dd4f38', '#8f2a22'], normal: ['#ffffff', '#f1ead2', '#cfc5a4', '#8f866c'], flying: ['#ffffff', '#d6e8ff', '#94bdf0', '#5a86cc'],
    bug: ['#f0f7b0', '#cbe05a', '#8bb530', '#55781c'], ghost: ['#e0d0ff', '#9a7fd6', '#5e4796', '#2c2050'], dark: ['#d8c8c0', '#8a7a78', '#4a3f48', '#1e1822'],
    dragon: ['#d0f0ff', '#8a8cf5', '#5a48d6', '#2f2290'], steel: ['#ffffff', '#dbe6ee', '#a3b4c2', '#647686'], fairy: ['#ffffff', '#ffd9f0', '#f09ac8', '#c05f9a'],
    none: ['#ffffff', '#d8d8d8', '#a0a0a0', '#606060']
  };
  let cv, g, W = 0, H = 0, parts = [], raf = 0, last = 0, tint = null;
  const calm = () => OPT.fx === 'low' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const r = (a, b) => a + Math.random() * (b - a), any = a => a[Math.random() * a.length | 0];

  function setup() {
    cv = $('fxLayer'); const f = $('field'); if (!cv || !f) return false;
    const w = Math.max(60, f.clientWidth >> 1), h = Math.max(60, f.clientHeight >> 1);
    if (w !== W || h !== H) { W = cv.width = w; H = cv.height = h; }
    g = cv.getContext('2d'); return true;
  }
  function center(id) {
    const f = $('field').getBoundingClientRect(), im = $(id.replace('Wrap', 'Img')).getBoundingClientRect(), e = im.height > 12 ? im : $(id).getBoundingClientRect();
    return { x: (e.left - f.left + e.width / 2) / 2, y: (e.top - f.top + e.height * .5) / 2 };
  }
  const px = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); };
  const line = (x0, y0, x1, y1, w, c) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i += Math.max(1, w * .5)) px(x0 + (x1 - x0) * i / n - w / 2, y0 + (y1 - y0) * i / n - w / 2, w, w, c); };
  const ring = (x, y, q, w, c, sq = 1) => { const n = Math.max(8, q * 4); for (let i = 0; i < n; i++) { const a = i / n * 6.283; px(x + Math.cos(a) * q, y + Math.sin(a) * q * sq, w, w, c); } };
  const disc = (x, y, q, c) => { q = Math.max(1, q); for (let j = -q | 0; j <= q; j++) { const k = Math.sqrt(Math.max(0, q * q - j * j)); px(x - k, y + j, k * 2, 1, c); } };

  const SH = {
    sq: (p, k) => px(p.x, p.y, p.s, p.s, p.c),
    ball: (p, k) => { disc(p.x, p.y, p.s, p.c); if (p.s > 2) px(p.x - p.s * .4, p.y - p.s * .5, p.s * .5, p.s * .4, '#ffffff'); },
    puff: (p, k) => { g.globalAlpha = .75 * (1 - k); disc(p.x, p.y, p.s * (1 + k), p.c); g.globalAlpha = 1; },
    flame: (p, k) => { const s = p.s * (1 - k * .7); disc(p.x, p.y, s, p.pal[k < .25 ? 1 : k < .6 ? 2 : 3]); disc(p.x, p.y + s * .3, s * .5, p.pal[k < .5 ? 0 : 1]); },
    leaf: (p, k) => { const a = p.a + k * 14, c = Math.cos(a), s = Math.sin(a); line(p.x - c * p.s, p.y - s * p.s, p.x + c * p.s, p.y + s * p.s, 2, p.c); px(p.x, p.y, 1, 1, p.pal[0]); },
    shard: (p, k) => { for (let i = -p.s; i <= p.s; i++) { const q = p.s - Math.abs(i); px(p.x - q * .35, p.y + i, Math.max(1, q * .7), 1, i < 0 ? p.pal[0] : p.c); } },
    star: (p, k) => { const s = p.s * (1 - k * .4); px(p.x - s, p.y, s * 2 + 1, 1, p.c); px(p.x, p.y - s, 1, s * 2 + 1, p.c); px(p.x - s * .4, p.y - s * .4, s * .8 + 1, s * .8 + 1, p.pal[0]); },
    rock: (p, k) => { px(p.x - p.s, p.y - p.s * .7, p.s * 2, p.s * 1.5, p.c); px(p.x - p.s * .7, p.y - p.s, p.s * 1.4, p.s * 2, p.c); px(p.x - p.s * .6, p.y - p.s * .7, p.s * .8, p.s * .5, p.pal[0]); },
    ring: (p, k) => ring(p.x, p.y, p.s + k * p.g, p.w || 2, p.c, p.sq || 1),
    line: (p, k) => line(p.x, p.y, p.x + p.lx, p.y + p.ly, p.s, p.c),
    arrow: (p, k) => { const d = p.down ? -1 : 1; for (let i = 0; i < 4; i++) px(p.x - i, p.y + i * d, i * 2 + 1, 1, p.c); px(p.x - 1, p.y + (p.down ? -8 : 4), 3, 5, p.c); },
    zz: (p, k) => { const s = p.s; px(p.x, p.y, s, 1, p.c); px(p.x, p.y + s, s, 1, p.c); line(p.x + s - 1, p.y, p.x, p.y + s, 1, p.c); },
    note: (p, k) => { disc(p.x, p.y, 2, p.c); px(p.x + 2, p.y - 7, 1, 7, p.c); px(p.x + 2, p.y - 7, 4, 2, p.c); },
    fn: (p, k) => p.draw(k, p)
  };
  function add(o) { parts.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, ay: 0, s: 2, life: .5, t: 0, d: 0, a: r(0, 6), c: '#fff', pal: PAL.normal, k: 'sq' }, o)); }
  function tick(now) {
    const dt = Math.min(.05, (now - last) / 1000) * OPT.speed; last = now;
    g.clearRect(0, 0, W, H);
    if (tint) { tint.t += dt; const k = tint.t / tint.life; if (k >= 1) tint = null; else { g.globalAlpha = tint.a * Math.sin(k * Math.PI); px(0, 0, W, H, tint.c); g.globalAlpha = 1; } }
    parts = parts.filter(p => {
      if (p.d > 0) { p.d -= dt; return true; }
      p.t += dt; if (p.t >= p.life) return false;
      const k = p.t / p.life;
      if (p.to) { const e = p.ease ? k * k : k; p.x = p.x0 + (p.to.x - p.x0) * e; p.y = p.y0 + (p.to.y - p.y0) * e - Math.sin(k * Math.PI) * (p.arc || 0) + (p.wave ? Math.sin(k * 12 + p.a) * p.wave : 0); }
      else { p.vy += p.ay * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.spin) { p.a += p.spin * dt; p.x = p.cx + Math.cos(p.a) * p.r0 * (1 - k * (p.shrink || 0)); p.y = p.cy + Math.sin(p.a) * p.r0 * (p.sq || .45) - k * (p.rise || 0); } }
      SH[p.k](p, k); return true;
    });
    if (parts.length || tint) raf = requestAnimationFrame(tick); else { raf = 0; g.clearRect(0, 0, W, H); }
  }
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const flash = (c, a = .5, life = .3) => { tint = { c, a: calm() ? a * .3 : a, life, t: 0 }; };
  function shake(cls = 'shake') { if (calm()) return; const f = $('field'); f.classList.remove('shake', 'quake'); void f.offsetWidth; f.classList.add(cls); setTimeout(() => f.classList.remove(cls), 600 / OPT.speed); }

  const burst = (T, P, n = 12, v = 60, k = 'sq', s = [1, 3]) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + r(-.2, .2), q = v * r(.6, 1.1); add({ k, x: T.x, y: T.y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, s: r(...s), c: any(P), pal: P, life: r(.25, .45) }); } };
  const pow = (T, P, s = 9) => { add({ k: 'fn', life: .2, x: T.x, y: T.y, draw: (k, p) => { const q = s * (1 - k * .5); for (let i = 0; i < 8; i++) { const a = i * .785, l = i % 2 ? q * .6 : q * 1.3; line(p.x, p.y, p.x + Math.cos(a) * l, p.y + Math.sin(a) * l, 3, P[1]); } disc(p.x, p.y, q * .6, P[0]); } }); };
  const travel = (A, T, P, o) => { const { n = 12, gap = .03, life = .35, spread = 5, k = 'ball', s = [2, 4], arc = 0, wave = 0 } = o; for (let i = 0; i < n; i++) add({ k, x0: A.x + r(-2, 2), y0: A.y + r(-2, 2), x: A.x, y: A.y, to: { x: T.x + r(-spread, spread), y: T.y + r(-spread, spread) }, d: i * gap, life, s: r(...s), c: any(P.slice(0, 3)), pal: P, arc, wave }); };
  const beam = (A, T, P, w = 7, life = .55, wavy = 0) => add({ k: 'fn', life, draw: k => {
    const e = Math.min(1, k * 4), q = w * (k > .75 ? (1 - k) * 4 : 1) + Math.sin(k * 60) * .8, X = A.x + (T.x - A.x) * e, Y = A.y + (T.y - A.y) * e;
    const n = 26; for (let l = 0; l < 3; l++) for (let i = 0; i < n * e; i++) { const f = i / n, o = wavy ? Math.sin(f * 14 - k * 40) * wavy : 0, z = q * [1.5, 1, .45][l]; disc(A.x + (T.x - A.x) * f + o * .4, A.y + (T.y - A.y) * f + o, z / 2 + .5, P[[2, 1, 0][l]]); }
    disc(X, Y, q, P[1]); disc(X, Y, q * .6, P[0]); } });
  const slash = (T, P, n = 1, len = 22) => { for (let i = 0; i < n; i++) add({ k: 'fn', life: .22, d: i * .09, draw: k => { const o = (i - (n - 1) / 2) * 7, e = Math.min(1, k * 2.4), b = k > .5 ? (k - .5) * 2 : 0; const x0 = T.x + len * .6 + o, y0 = T.y - len * .7, x1 = T.x - len * .6 + o, y1 = T.y + len * .6; line(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, 4, P[2]); line(x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, 2, P[0]); } }); };
  const boltAt = (T, P, d = 0) => { const pts = []; let x = T.x + r(-10, 10); for (let y = -4; y < T.y + 8; y += 9) { pts.push([x, y]); x += r(-8, 8) + (T.x - x) * .25; } pts.push([T.x, T.y + 8]); add({ k: 'fn', life: .2, d, draw: k => { if ((k * 10 | 0) % 3 === 2) return; for (let i = 1; i < pts.length; i++) { line(...pts[i - 1], ...pts[i], 5, P[2]); line(...pts[i - 1], ...pts[i], 2, P[0]); } } }); };
  const aura = (A, P, down) => { for (let i = 0; i < 7; i++) add({ k: 'arrow', x: A.x + (i - 3) * 6, y: A.y + (down ? -14 : 14) + r(-4, 4), vy: down ? 46 : -46, down, c: P[1 + i % 2], life: .55, d: (i * 3 % 7) * .05 }); add({ k: 'ring', x: A.x, y: A.y + 12, s: 5, g: 18, sq: .35, c: P[1], life: .5 }); };
  const orbit = (A, P, o = {}) => { for (let i = 0; i < 12; i++) add({ k: o.k || 'star', cx: A.x, cy: A.y + (o.y || 0), r0: o.r || 20, a: i / 12 * 6.283, spin: o.spin || 7, rise: o.rise || 0, shrink: o.shrink || 0, s: o.s || 2.5, c: any(P.slice(0, 3)), pal: P, life: .7 }); };
  const rainDown = (T, P, k, n = 14, s = [2, 4], w = 24) => { for (let i = 0; i < n; i++) add({ k, x: T.x + r(-w, w), y: T.y - r(40, 60), vy: r(90, 130), ay: 160, vx: r(-6, 6), s: r(...s), c: any(P.slice(0, 3)), pal: P, d: i * .035, life: .42 }); };

  /* receitas: A = quem ataca, T = alvo, P = paleta. Devolvem o tempo (s) até o impacto. */
  const R = {
    hit(A, T, P) { pow(T, P); burst(T, P, 10, 55); Snd.play('hit'); return .12; },
    heavy(A, T, P) { pow(T, P, 15); burst(T, P, 20, 90, 'sq', [2, 4]); shake(); Snd.play('hit'); return .16; },
    punch(A, T, P, m) { add({ k: 'fn', life: .16, draw: k => { const s = 14 - k * 6; px(T.x - s / 2, T.y - s / 2, s, s, P[2]); px(T.x - s / 2 + 1, T.y - s / 2 + 1, s - 2, s * .45, P[0]); for (let i = 1; i < 4; i++) px(T.x - s / 2 + i * s / 4, T.y - s / 2 + 1, 1, s * .5, P[3]); } }); setTimeout(() => R.hit(A, T, P), 90 / OPT.speed); return .24; },
    kick(A, T, P) { add({ k: 'fn', life: .2, draw: k => { const a = -2.4 + k * 2.6; for (let i = 0; i < 9; i++) { const q = a - i * .13; disc(T.x + Math.cos(q) * 18, T.y + Math.sin(q) * 18, 3 - i * .28, P[i < 3 ? 0 : i < 6 ? 1 : 2]); } } }); setTimeout(() => R.hit(A, T, P), 130 / OPT.speed); return .26; },
    claw(A, T, P) { slash(T, P, 3); Snd.play('cut'); return .3; },
    cut(A, T, P) { slash(T, P, 1, 30); setTimeout(() => burst(T, P, 8, 50), 110 / OPT.speed); Snd.play('cut'); return .24; },
    cross(A, T, P) { slash(T, P, 1, 28); add({ k: 'fn', life: .24, d: .12, draw: k => { const e = Math.min(1, k * 2.4); line(T.x - 17, T.y - 19, T.x - 17 + 34 * e, T.y - 19 + 38 * e, 4, P[2]); line(T.x - 17, T.y - 19, T.x - 17 + 34 * e, T.y - 19 + 38 * e, 2, P[0]); } }); Snd.play('cut'); setTimeout(() => R.heavy(A, T, P), 230 / OPT.speed); return .4; },
    bite(A, T, P) { add({ k: 'fn', life: .3, draw: k => { const o = 20 * Math.max(0, 1 - k * 2.6); for (let i = -2; i <= 2; i++) for (let j = 0; j < 8; j++) { const q = 7 - j; px(T.x + i * 8 - q / 2, T.y - 3 - o - 7 + j, q, 1, j < 2 ? P[2] : '#ffffff'); px(T.x + i * 8 - q / 2 + 4, T.y + 3 + o + 7 - j, q, 1, j < 2 ? P[2] : '#ffffff'); } } }); setTimeout(() => R.hit(A, T, P), 150 / OPT.speed); return .3; },
    peck(A, T, P) { for (let i = 0; i < 2; i++) add({ k: 'fn', life: .14, d: i * .12, draw: k => { const x = T.x - 14 + k * 14, y = T.y - 10 + k * 10 + i * 6; line(x - 9, y - 7, x, y, 4, P[1]); line(x - 5, y - 4, x + 2, y + 1, 2, P[0]); } }); setTimeout(() => R.hit(A, T, P), 110 / OPT.speed); return .3; },
    drill(A, T, P) { add({ k: 'fn', life: .45, draw: k => { for (let i = 0; i < 14; i++) { const q = 13 * (1 - i / 14); px(T.x - q / 2 + Math.sin(i + k * 50) * 2, T.y + 12 - i * 2, q, 2, P[(i + (k * 30 | 0)) % 3]); } } }); setTimeout(() => R.heavy(A, T, P), 300 / OPT.speed); Snd.play('cut'); return .45; },
    dashes(A, T, P) { for (let i = 0; i < 9; i++) add({ k: 'line', x: A.x, y: A.y + r(-14, 14), vx: (T.x - A.x) * 4, vy: (T.y - A.y) * 4, lx: (T.x - A.x) * .16, ly: (T.y - A.y) * .16, s: 1, c: any(P.slice(0, 2)), life: .22, d: i * .012 }); setTimeout(() => R.hit(A, T, P), 170 / OPT.speed); return .3; },
    flame(A, T, P) { travel(A, T, P, { n: 30, gap: .018, life: .32, spread: 7, k: 'flame', s: [4, 7] }); setTimeout(() => { for (let i = 0; i < 14; i++) add({ k: 'flame', pal: P, x: T.x + r(-14, 14), y: T.y + r(0, 14), vy: r(-50, -20), s: r(3, 6), life: .4, d: r(0, .2) }); }, 300 / OPT.speed); Snd.play('fire'); return .68; },
    ember(A, T, P) { travel(A, T, P, { n: 6, gap: .06, life: .34, k: 'flame', s: [3, 5], arc: 12 }); Snd.play('fire'); return .55; },
    blast(A, T, P) { travel(A, T, P, { n: 6, gap: .01, life: .3, spread: 1, k: 'flame', s: [6, 8] }); setTimeout(() => { [[0, -1], [0, 1], [-1, 0], [1, 0], [-.7, 1], [.7, 1]].forEach(([dx, dy]) => { for (let i = 0; i < 7; i++) add({ k: 'flame', pal: P, x: T.x + dx * i * 4, y: T.y + dy * i * 4, vy: -8, s: 6, life: .45, d: i * .025 }); }); flash(P[2], .35); shake(); }, 290 / OPT.speed); Snd.play('fire'); return .7; },
    vortex(A, T, P, m) { for (let j = 0; j < 3; j++) orbit(T, P, { k: m.t === 'fire' ? 'flame' : m.t === 'water' ? 'ball' : 'sq', r: 13 + j * 5, y: 10 - j * 11, spin: 13, s: m.t === 'fire' ? 4 : 2.5, rise: 8 }); Snd.play(m.t === 'fire' ? 'fire' : 'wind'); return .6; },
    jet(A, T, P) { travel(A, T, P, { n: 26, gap: .014, life: .28, spread: 3, s: [2, 4] }); setTimeout(() => burst(T, P, 16, 70, 'ball', [1, 3]), 270 / OPT.speed); Snd.play('water'); return .55; },
    pump(A, T, P) { beam(A, T, P, 12, .6, 2); setTimeout(() => { burst(T, P, 26, 100, 'ball', [2, 4]); shake(); }, 280 / OPT.speed); Snd.play('water'); return .62; },
    bubbles(A, T, P) { travel(A, T, P, { n: 14, gap: .04, life: .55, spread: 12, s: [2, 5], wave: 5 }); Snd.play('poison'); return .85; },
    wave(A, T, P) { add({ k: 'fn', life: .7, draw: k => { const x = A.x < T.x ? -40 + k * (W + 80) : W + 40 - k * (W + 80), d = A.x < T.x ? -1 : 1; for (let i = 0; i < 34; i++) { const h = (34 - i) * 1.5 * Math.sin(Math.min(1, k * 3) * 1.57); px(x + d * i, H * .75 - h, 2, h + H * .1, P[i < 3 ? 0 : i < 12 ? 1 : i < 22 ? 2 : 3]); } } }); Snd.play('water'); return .55; },
    zap(A, T, P) { travel(A, T, P, { n: 10, gap: .02, life: .2, spread: 8, k: 'star', s: [2, 3] }); boltAt(T, P, .2); burst(T, P, 10, 60, 'star'); Snd.play('zap'); return .4; },
    thunder(A, T, P) { flash('#101428', .6, .7); for (let i = 0; i < 4; i++) boltAt({ x: T.x + r(-6, 6), y: T.y }, P, .12 + i * .1); setTimeout(() => { burst(T, P, 22, 100, 'star', [2, 4]); shake(); }, 260 / OPT.speed); Snd.play('zap'); setTimeout(() => Snd.play('boom'), 200 / OPT.speed); return .62; },
    leaves(A, T, P) { travel(A, T, P, { n: 13, gap: .035, life: .36, spread: 10, k: 'leaf', s: [3, 4], arc: 9 }); setTimeout(() => slash(T, P, 2), 330 / OPT.speed); Snd.play('leaf'); return .7; },
    whip(A, T, P) { for (let j = 0; j < 2; j++) add({ k: 'fn', life: .3, d: j * .14, draw: k => { const e = Math.min(1, k * 2.2); let x = A.x, y = A.y; for (let i = 1; i <= 18 * e; i++) { const f = i / 18, X = A.x + (T.x - A.x) * f, Y = A.y + (T.y - A.y) * f + Math.sin(f * 3.1 + j * 3) * 16 * (1 - k); line(x, y, X, Y, 2, P[2]); x = X; y = Y; } px(x - 1, y - 1, 4, 4, P[0]); } }); Snd.play('leaf'); setTimeout(() => R.hit(A, T, P), 260 / OPT.speed); return .42; },
    solar(A, T, P) { const Y = ['#ffffff', '#f6f7a0', '#a6dc4a', '#4fae44']; for (let i = 0; i < 18; i++) { const a = r(0, 6.28); add({ k: 'sq', x0: A.x + Math.cos(a) * 34, y0: A.y + Math.sin(a) * 34, to: A, s: 2, c: any(Y), life: .3, d: r(0, .15) }); } setTimeout(() => { beam(A, T, Y, 15, .6); flash('#f6f7a0', .4, .5); shake(); }, 380 / OPT.speed); Snd.play('beam'); return .85; },
    beam(A, T, P) { beam(A, T, P, 7, .55); setTimeout(() => burst(T, P, 14, 60), 260 / OPT.speed); Snd.play('beam'); return .55; },
    hyper(A, T, P) { const Y = ['#ffffff', '#ffe48a', '#f59a3a', '#c8433a']; beam(A, T, Y, 19, .75); flash('#ffe48a', .5, .6); shake('quake'); setTimeout(() => burst(T, Y, 30, 120, 'sq', [2, 5]), 300 / OPT.speed); Snd.play('beam'); setTimeout(() => Snd.play('boom'), 250 / OPT.speed); return .8; },
    icebeam(A, T, P) { beam(A, T, P, 6, .5, 3); setTimeout(() => { for (let i = 0; i < 9; i++) add({ k: 'shard', x: T.x + r(-16, 16), y: T.y + r(-10, 14), s: r(4, 9), c: P[2], pal: P, life: .45, d: i * .03 }); }, 260 / OPT.speed); Snd.play('ice'); return .75; },
    blizzard(A, T, P) { flash('#cfeaf6', .5, .9); for (let i = 0; i < 46; i++) add({ k: i % 3 ? 'sq' : 'shard', x: r(-20, W), y: r(-20, H * .7), vx: r(110, 190), vy: r(30, 80), s: i % 3 ? r(1, 3) : r(3, 5), c: any(P.slice(0, 3)), pal: P, life: .6, d: r(0, .35) }); Snd.play('wind'); Snd.play('ice'); return .8; },
    psy(A, T, P) { flash(P[3], .35, .6); for (let i = 0; i < 5; i++) add({ k: 'ring', x: T.x, y: T.y, s: 26 - i * 2, g: -22, c: P[i % 3], life: .5, d: i * .08 }); $('field').classList.add('warp'); setTimeout(() => $('field').classList.remove('warp'), 600 / OPT.speed); Snd.play('psy'); return .6; },
    waves(A, T, P) { for (let i = 0; i < 5; i++) add({ k: 'fn', life: .45, d: i * .07, draw: k => ring(A.x + (T.x - A.x) * k, A.y + (T.y - A.y) * k, 5 + k * 10, 2, P[i % 3]) }); Snd.play('psy'); return .7; },
    sound(A, T, P) { for (let i = 0; i < 4; i++) add({ k: 'ring', x: A.x, y: A.y, s: 4, g: 46, w: 2, c: P[i % 3], life: .5, d: i * .1 }); Snd.play('sing'); return .55; },
    notes(A, T, P) { travel(A, T, P, { n: 7, gap: .08, life: .5, spread: 14, k: 'note', wave: 6 }); Snd.play('sing'); return .85; },
    fall(A, T, P) { rainDown(T, P, 'rock', 11, [3, 7], 20); setTimeout(() => { burst(T, P, 12, 60, 'puff', [3, 5]); shake(); }, 380 / OPT.speed); Snd.play('rock'); return .65; },
    quake(A, T, P) { shake('quake'); for (let i = 0; i < 26; i++) add({ k: i % 4 ? 'sq' : 'rock', x: r(0, W), y: H * r(.5, .95), vy: r(-90, -40), ay: 260, s: r(1, 4), c: any(P), pal: P, life: .5, d: r(0, .3) }); add({ k: 'fn', life: .6, draw: k => { let x = A.x, y = A.y + 16; const n = 12 * Math.min(1, k * 2); for (let i = 1; i <= n; i++) { const X = A.x + (T.x - A.x) * i / 12 + (i % 2 ? 4 : -4), Y = A.y + 16 + (T.y + 4 - A.y) * i / 12; line(x, y, X, Y, 3, P[3]); x = X; y = Y; } } }); Snd.play('quake'); return .65; },
    mud(A, T, P) { travel(A, T, P, { n: 12, gap: .025, life: .32, spread: 9, s: [2, 4], arc: 12 }); Snd.play('rock'); return .5; },
    sand(A, T, P) { for (let i = 0; i < 34; i++) add({ k: 'sq', x: T.x - 40 - r(0, 20), y: T.y + r(-22, 18), vx: r(120, 190), vy: r(-12, 12), s: r(1, 2), c: any(P.slice(0, 3)), life: .5, d: r(0, .2) }); Snd.play('wind'); return .5; },
    ghost(A, T, P) { flash(P[3], .55, .7); for (let i = 0; i < 9; i++) add({ k: 'puff', cx: T.x, cy: T.y, r0: 26, a: i / 9 * 6.28, spin: 6, shrink: 1, sq: .8, s: r(3, 6), c: any(P.slice(1, 3)), life: .6 }); Snd.play('ghost'); return .55; },
    orb(A, T, P) { add({ k: 'fn', life: .5, draw: k => { const e = Math.max(0, k * 1.6 - .6), x = A.x + (T.x - A.x) * e, y = A.y + (T.y - A.y) * e, q = Math.min(1, k * 3) * 9; disc(x, y, q + 2, P[2]); disc(x, y, q, P[3]); ring(x, y, q * .6 + Math.sin(k * 50) * 1.5, 1, P[1]); } }); setTimeout(() => { burst(T, P, 20, 80, 'puff', [3, 5]); shake(); }, 480 / OPT.speed); Snd.play('ghost'); return .58; },
    sludge(A, T, P) { travel(A, T, P, { n: 10, gap: .04, life: .4, spread: 9, s: [3, 6], arc: 22 }); setTimeout(() => { for (let i = 0; i < 9; i++) add({ k: 'ball', x: T.x + r(-14, 14), y: T.y + r(-6, 8), vy: r(4, 18), s: r(2, 4), c: any(P.slice(1, 3)), life: .4 }); }, 400 / OPT.speed); Snd.play('poison'); return .7; },
    gas(A, T, P) { for (let i = 0; i < 18; i++) add({ k: 'puff', x: T.x + r(-22, 22), y: T.y + r(-12, 14), vx: r(-8, 8), vy: r(-14, 0), s: r(4, 8), c: any(P.slice(1, 3)), life: .7, d: r(0, .25) }); Snd.play('wind'); return .6; },
    powder(A, T, P) { for (let i = 0; i < 28; i++) add({ k: 'sq', x: T.x + r(-20, 20), y: T.y - r(20, 34), vy: r(30, 55), vx: r(-8, 8), s: r(1, 3), c: any(P.slice(0, 3)), life: .75, d: r(0, .25) }); Snd.play('leaf'); return .75; },
    gust(A, T, P) { for (let j = 0; j < 8; j++) add({ k: 'fn', life: .6, draw: k => { const x = A.x + (T.x - A.x) * Math.min(1, k * 1.8), y = A.y + (T.y - A.y) * Math.min(1, k * 1.8); ring(x + Math.sin(k * 22 + j) * 2, y + 14 - j * 5, 3 + j * 1.8, 1, P[j % 3], .35); } }); Snd.play('wind'); return .55; },
    needles(A, T, P) { travel(A, T, P, { n: 6, gap: .045, life: .2, spread: 8, k: 'shard', s: [3, 5] }); Snd.play('cut'); return .4; },
    stars(A, T, P) { travel(A, T, P, { n: 11, gap: .035, life: .32, spread: 9, k: 'star', s: [3, 5] }); Snd.play('cut'); return .6; },
    silk(A, T, P) { for (let j = 0; j < 4; j++) add({ k: 'fn', life: .5, d: j * .05, draw: k => { const e = Math.min(1, k * 2); line(A.x, A.y, A.x + (T.x + (j - 1.5) * 7 - A.x) * e, A.y + (T.y + (j - 1.5) * 5 - A.y) * e, 1, P[0]); if (e === 1) ring(T.x, T.y - 8 + j * 6, 12, 1, P[1], .3); } }); return .55; },
    squeeze(A, T, P) { for (let j = 0; j < 3; j++) add({ k: 'fn', life: .5, draw: k => ring(T.x, T.y - 8 + j * 9, 19 - Math.sin(k * 6.28) * 5, 3, P[j % 3], .3) }); Snd.play('hit'); return .45; },
    drain(A, T, P) { const G = ['#ffffff', '#c8f58a', '#6cce54', '#3a8a3a']; setTimeout(() => travel(T, A, P[1] === PAL.bug[1] || P[1] === PAL.ghost[1] ? PAL.poison : G, { n: 14, gap: .03, life: .45, spread: 8, s: [2, 4], arc: 14 }), 120 / OPT.speed); burst(T, G, 8, 40); Snd.play('leaf'); return .75; },
    seed(A, T, P) { travel(A, T, P, { n: 3, gap: .09, life: .42, spread: 13, s: [2, 3], arc: 30 }); setTimeout(() => { for (let i = -1; i < 2; i++) add({ k: 'fn', life: .4, draw: k => { const h = 14 * Math.min(1, k * 2); px(T.x + i * 11, T.y + 14 - h, 2, h, P[2]); px(T.x + i * 11 - 3, T.y + 14 - h, 4, 2, P[1]); px(T.x + i * 11 + 1, T.y + 16 - h, 4, 2, P[1]); } }); }, 480 / OPT.speed); Snd.play('leaf'); return .85; },
    boom(A, T, P) { const Y = PAL.fire; flash('#ffffff', .85, .6); shake('quake'); for (let i = 0; i < 40; i++) add({ k: i % 2 ? 'flame' : 'puff', pal: Y, c: any(['#6b6470', '#8c8590', '#f5822a']), x: A.x, y: A.y, vx: r(-140, 140), vy: r(-120, 90), s: r(5, 10), life: r(.4, .7) }); for (let i = 0; i < 3; i++) add({ k: 'ring', x: A.x, y: A.y, s: 4, g: 100, w: 3, c: Y[i], life: .5, d: i * .07 }); Snd.play('boom'); return .6; },
    up(A, T, P) { aura(A, P); Snd.play('up'); return .5; }, down(A, T, P) { aura(T, P, true); Snd.play('down'); return .5; },
    shield(A, T, P) { add({ k: 'fn', life: .55, draw: k => { const s = 26; g.globalAlpha = .55 * Math.sin(k * 3.14); for (let y = -s; y < s; y += 3) { const q = s - Math.abs(y) * .5; px(A.x - q, A.y + y, q * 2, 2, P[1]); } g.globalAlpha = 1; ring(A.x, A.y, s * .95, 2, P[0]); } }); Snd.play('psy'); return .5; },
    heal(A, T, P) { const Y = ['#ffffff', '#c9f7c0', '#7fdc8a', '#3fa05c']; for (let i = 0; i < 14; i++) add({ k: 'star', x: A.x + r(-18, 18), y: A.y + r(-4, 18), vy: r(-40, -18), s: r(2, 4), c: any(Y.slice(0, 3)), pal: Y, life: .6, d: i * .03 }); Snd.play('heal'); return .55; },
    spin(A, T, P) { orbit(A, P, { r: 20 }); Snd.play('up'); return .55; },
    copies(A, T, P) { for (let i = 0; i < 4; i++) add({ k: 'ring', x: A.x + (i % 2 ? 14 : -14), y: A.y, s: 14, g: -6, c: P[1], life: .4, d: i * .08, sq: 1.2 }); Snd.play('pop'); return .45; },
    glare(A, T, P) { add({ k: 'fn', life: .5, draw: k => { const o = Math.sin(k * 3.14) * 5; for (const s of [-8, 8]) { for (let i = -6; i <= 6; i++) px(A.x + s + i, A.y - 14 - (1 - Math.abs(i) / 6) * o, 1, (1 - Math.abs(i) / 6) * o * 2 + 1, '#ffffff'); px(A.x + s - 1, A.y - 16, 3, 4, '#c02030'); } } }); flash('#1a0f22', .4, .5); Snd.play('ghost'); return .5; },
    confuse(A, T, P) { for (let i = 0; i < 8; i++) add({ k: 'star', cx: T.x, cy: T.y - 18, r0: 15, a: i / 8 * 6.28, spin: 9, s: 3, c: i % 2 ? '#ffe36a' : P[1], pal: P, life: .7 }); Snd.play('psy'); return .6; },
    sleep(A, T, P) { for (let i = 0; i < 4; i++) add({ k: 'zz', x: T.x + 4 + i * 5, y: T.y - 10, vy: -26, vx: 7, s: 4 + i * 2, c: '#ffffff', life: .7, d: i * .13 }); Snd.play('sing'); return .7; },
    rain(A, T, P) { for (let i = 0; i < 44; i++) add({ k: 'line', x: r(0, W), y: r(-20, H * .5), vy: 260, vx: -40, lx: -1, ly: 7, s: 1, c: any(PAL.water.slice(1, 3)), life: .5, d: r(0, .35) }); Snd.play('water'); return .7; },
    sun(A, T, P) { flash('#ffd56a', .55, .8); add({ k: 'fn', life: .8, draw: k => { disc(W * .5, 16, 12, '#fff3b0'); for (let i = 0; i < 10; i++) { const a = i * .63 + k * 2; line(W * .5 + Math.cos(a) * 16, 16 + Math.sin(a) * 16, W * .5 + Math.cos(a) * 24, 16 + Math.sin(a) * 24, 2, '#ffc53d'); } } }); return .7; },
    meteor(A, T, P) { const S = { x: T.x + (A.x < T.x ? -50 : 50), y: -6 }; travel(S, T, P, { n: 16, gap: .014, life: .3, spread: 3, k: 'star', s: [4, 7] }); setTimeout(() => R.heavy(A, T, P), 320 / OPT.speed); Snd.play('cut'); return .5; },
    bone(A, T, P) { add({ k: 'fn', life: .5, draw: k => { const e = k < .5 ? k * 2 : 2 - k * 2, x = A.x + (T.x - A.x) * e, y = A.y + (T.y - A.y) * e - Math.sin(e * 3.14) * 12, a = k * 26, c = Math.cos(a) * 7, s = Math.sin(a) * 7; line(x - c, y - s, x + c, y + s, 3, '#f3ecd8'); disc(x - c, y - s, 2.5, '#ffffff'); disc(x + c, y + s, 2.5, '#ffffff'); } }); setTimeout(() => R.hit(A, T, P), 250 / OPT.speed); return .3; },
    coins(A, T, P) { travel(A, T, PAL.electric, { n: 9, gap: .03, life: .34, spread: 9, s: [2, 3], arc: 18 }); Snd.play('heal'); return .55; },
    hop(A, T, P) { for (let i = 0; i < 9; i++) add({ k: 'ball', x: A.x + r(-12, 12), y: A.y + 14, vy: r(-70, -30), vx: r(-20, 20), ay: 180, s: r(1, 3), c: any(PAL.water), life: .5 }); Snd.play('pop'); return .5; },
    curse(A, T, P) { flash(P[3], .6, .7); add({ k: 'fn', life: .6, draw: k => { const y = A.y - 26 + k * 26; px(A.x - 1, y, 3, 14, '#e6e0f0'); px(A.x - 4, y - 1, 9, 2, '#b9aed0'); } }); Snd.play('ghost'); return .6; }
  };
  /* golpe -> receita */
  const MAP = {
    hit: 'tackle pound headbutt slam pursuit rage submission vital-throw revenge covet astonish flail endeavor struggle knock-off feint-attack fake-out bounce',
    heavy: 'body-slam take-down double-edge skull-bash thrash mega-kick stomp superpower egg-bomb outrage reversal counter mirror-coat',
    punch: 'mega-punch comet-punch mach-punch dynamic-punch dizzy-punch fire-punch ice-punch thunder-punch shadow-punch sky-uppercut brick-break double-slap',
    kick: 'low-kick double-kick jump-kick high-jump-kick rolling-kick seismic-toss iron-tail', claw: 'scratch fury-swipes metal-claw', cut: 'slash false-swipe fury-cutter karate-chop aerial-ace wing-attack air-cutter',
    cross: 'cross-chop guillotine vice-grip crabhammer', bite: 'bite crunch hyper-fang super-fang poison-fang clamp', peck: 'peck drill-peck fury-attack horn-attack', drill: 'horn-drill megahorn', dashes: 'quick-attack extreme-speed',
    flame: 'flamethrower heat-wave flame-wheel', ember: 'ember will-o-wisp', blast: 'fire-blast', vortex: 'fire-spin sand-tomb twister rapid-spin rollout petal-dance', jet: 'water-gun octazooka', pump: 'hydro-pump water-pulse', bubbles: 'bubble bubble-beam', wave: 'surf waterfall',
    zap: 'thunder-shock thunderbolt spark shock-wave thunder-wave charge zap-cannon', thunder: 'thunder', leaves: 'razor-leaf magical-leaf', whip: 'vine-whip constrict', solar: 'solar-beam', beam: 'aurora-beam signal-beam tri-attack dragon-breath psybeam', hyper: 'hyper-beam dragon-rage',
    icebeam: 'ice-beam', blizzard: 'blizzard powder-snow icy-wind sheer-cold silver-wind', psy: 'psychic future-sight kinesis nightmare dream-eater', waves: 'confusion supersonic', sound: 'growl roar screech metal-sound hyper-voice uproar snore sonic-boom sleep-talk', notes: 'sing perish-song',
    fall: 'rock-throw rock-tomb rock-blast ancient-power', quake: 'earthquake magnitude fissure dig', mud: 'mud-slap mud-shot barrage', sand: 'sand-attack sandstorm mud-sport', ghost: 'night-shade lick grudge spite destiny-bond memento', orb: 'shadow-ball', sludge: 'sludge sludge-bomb acid spit-up',
    gas: 'smog poison-gas smokescreen haze mist toxic', powder: 'poison-powder sleep-powder stun-spore spore sweet-scent', gust: 'gust whirlwind', needles: 'poison-sting twineedle pin-missile spike-cannon icicle-spear spikes', stars: 'swift', silk: 'string-shot', squeeze: 'wrap bind',
    drain: 'absorb mega-drain giga-drain leech-life', seed: 'leech-seed ingrain', boom: 'explosion self-destruct', up: 'swords-dance growth agility meditate harden defense-curl withdraw sharpen dragon-dance calm-mind amnesia acid-armor barrier cosmic-power focus-energy belly-drum stockpile swallow bulk-up',
    down: 'tail-whip leer feather-dance tickle fake-tears', shield: 'protect detect endure light-screen reflect safeguard substitute', heal: 'recover soft-boiled synthesis moonlight rest refresh aromatherapy', spin: 'metronome conversion conversion-2 transform mimic camouflage role-play psych-up follow-me helping-hand baton-pass teleport recycle trick mirror-move',
    copies: 'double-team minimize', glare: 'glare scary-face mean-look foresight odor-sleuth mind-reader lock-on block disable imprison encore', confuse: 'confuse-ray swagger flatter', sleep: 'hypnosis yawn lovely-kiss', rain: 'rain-dance water-sport', sun: 'sunny-day', meteor: 'meteor-mash sky-attack', bone: 'bone-club bonemerang bone-rush', coins: 'pay-day', hop: 'splash', curse: 'curse'
  };
  const REC = {}; for (const k in MAP) MAP[k].split(' ').forEach(s => { REC[s] = k; });
  const sleepFx = s => new Promise(ok => setTimeout(ok, s * 1000 / OPT.speed));
  async function play(m, mine) {
    if (OPT.fx === 'off' || !setup()) { await sleepFx(.1); return; }
    const A = center(mine ? 'meWrap' : 'foeWrap'), T = center(mine ? 'foeWrap' : 'meWrap');
    const fn = R[REC[m.slug]] || (m.c === 's' ? R.spin : R.hit), t = fn(A, T, PAL[m.t] || PAL.none, m); go(); await sleepFx(t);
  }
  /* efeitos soltos: estágios, cura, status, brilho */
  function show(k, onMe, type) { if (OPT.fx === 'off' || !setup()) return; const A = center(onMe ? 'meWrap' : 'foeWrap'); R[k](A, A, PAL[type] || PAL.normal, { t: type }); go(); }
  function sparkle(onMe) { if (!setup()) return; const A = center(onMe ? 'meWrap' : 'foeWrap'); orbit(A, PAL.electric, { r: 24, s: 4 }); burst(A, PAL.electric, 14, 70, 'star', [2, 4]); go(); }
  function impact(onMe, e, crit) { if (e > 1 || crit) shake(crit || e >= 4 ? 'quake' : 'shake'); if (crit && setup()) { flash('#ffffff', .4, .2); go(); } }
  return { play, show, sparkle, impact, shake, has: s => !!REC[s], clear() { parts = []; tint = null; } };
})();
