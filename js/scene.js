/* Cenários em pixel, desenhados por código. Um tema por bioma; o mesmo desenho serve a batalha e o topo do mapa. */
const Scene = (() => {
  const P = { /* céu alto, céu baixo, fundo distante, fundo próximo, chão claro, chão médio, chão escuro, base */
    grass: ['#5aa7d8', '#bfe3e6', '#7fb4a2', '#4f8f63', '#8cc46a', '#74ad58', '#578a45', '#a7d67f'],
    forest: ['#1f4a3c', '#3d7a55', '#17382f', '#0f2a25', '#4c7f4a', '#3c6a3f', '#284c31', '#6a9c56'],
    cave: ['#1d1a26', '#322c3d', '#262131', '#3f374a', '#6b5f6a', '#564c58', '#3c3542', '#85777c'],
    rock: ['#4a3f3a', '#7a6857', '#5c4e44', '#8d7a63', '#b39c78', '#978262', '#705f49', '#cdb58c'],
    water: ['#4f9fd6', '#bfe8ef', '#7cc3dc', '#3f86bd', '#57a9d6', '#4694c6', '#2f73a6', '#e2d29a'],
    electric: ['#23283a', '#3d4660', '#2c3349', '#4a5470', '#6f7890', '#596179', '#3f465b', '#d8c04a'],
    ghost: ['#1c1730', '#3b2f56', '#2a2143', '#17122a', '#554a73', '#433a5d', '#2f2845', '#6e6190'],
    plant: ['#8fcfae', '#dff0c8', '#7db98a', '#4e9160', '#9fce77', '#84b763', '#5f9450', '#e6a6bd'],
    city: ['#6f86b8', '#e0c9b4', '#5d6c97', '#424d73', '#a2a4ae', '#8b8d99', '#6b6d7b', '#bfc1c8'],
    ground: ['#8a6a45', '#d3a96c', '#a67f50', '#7b5b38', '#d0a766', '#b98f54', '#94703f', '#e3c184'],
    psychic: ['#3a2350', '#8a4a86', '#552f68', '#2a1840', '#a96a9c', '#8c5488', '#673b6b', '#d294b8'],
    poison: ['#2a2038', '#5a3f66', '#3c2c4c', '#211a30', '#73567c', '#5e4668', '#443250', '#94719a'],
    volcano: ['#2e1418', '#8a2f22', '#4a1c1d', '#220f14', '#6d4340', '#583534', '#3f2526', '#8a564a'],
    victory: ['#57638f', '#e8b98a', '#6d6487', '#4a4566', '#a08d80', '#87766d', '#665853', '#bda895'],
    league: ['#141a36', '#2f3b70', '#1e2650', '#101530', '#46518c', '#3a4478', '#29315c', '#c9a94a']
  };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  function draw(cv, theme, w, h, opt = {}) {
    theme = P[theme] ? theme : 'grass';
    cv.width = w; cv.height = h;
    const g = cv.getContext('2d'), p = P[theme], R = rng(theme.length * 7919 + theme.charCodeAt(0) * 131 + (opt.seed || 0) * 977);
    const box = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x | 0, y | 0, Math.ceil(a), Math.ceil(b)); };
    const hz = Math.round(h * (opt.horizon || .46));
    /* degradê com pontilhado, como tela de poucos tons */
    const dither = (y0, y1, a, b) => {
      for (let y = y0; y < y1; y++) { const k = (y - y0) / (y1 - y0) * 16; for (let x = 0; x < w; x++) { g.fillStyle = BAYER[(y & 3) * 4 + (x & 3)] < k ? b : a; g.fillRect(x, y, 1, 1); } }
    };
    dither(0, hz, p[0], p[1]);
    const ridge = (base, amp, step, c) => {
      let y = base; g.fillStyle = c;
      for (let x = 0; x < w; x += step) { y += (R() - .5) * amp; y = Math.max(base - amp * 2, Math.min(base + amp, y)); g.fillRect(x, y | 0, step, hz - y + 1); }
    };
    const ball = (cx, cy, r, c) => { g.fillStyle = c; for (let y = -r; y <= r; y++) { const q = Math.sqrt(r * r - y * y) | 0; g.fillRect(cx - q, cy + y, q * 2, 1); } };
    const trunkTree = (x, y, s, dark) => { box(x - 1, y - s, 3, s, dark ? '#2b221e' : '#5a4030'); ball(x, y - s - s * .5 | 0, s * .75 | 0, dark ? p[3] : p[6]); ball(x - s * .2 | 0, y - s - s * .7 | 0, s * .45 | 0, dark ? p[2] : p[5]); };
    const cone = (x, y, a, b, c, up) => { g.fillStyle = c; for (let i = 0; i < b; i++) { const q = Math.max(1, a * (1 - i / b)) | 0; g.fillRect(x - (q >> 1), up ? y - i : y + i, q, 1); } };
    const cloud = (x, y, s) => { ball(x, y, s, '#eef6f4'); ball(x + s, y + 1, s * .7 | 0, '#eef6f4'); ball(x - s, y + 1, s * .6 | 0, '#eef6f4'); box(x - s * 1.6, y + s * .4, s * 3.2, s * .5, '#d3e6ea'); };

    if (theme === 'grass') { cloud(w * .2, h * .12, 6); cloud(w * .72, h * .2, 5); ridge(hz - 14, 5, 6, p[2]); for (let x = 4; x < w; x += 9 + R() * 8) trunkTree(x, hz + 1, 6 + R() * 5 | 0); }
    if (theme === 'forest') { for (let x = 0; x < w; x += 10) { const q = 3 + R() * 4; box(x + R() * 6, 0, q, hz, p[2]); } for (let x = -4; x < w; x += 24 + R() * 16) { const q = 7 + R() * 5; box(x, 0, q, hz + 3, p[3]); box(x, 0, 2, hz + 3, '#24493a'); } for (let x = 0; x < w; x += 9) ball(x, R() * 6, 8, '#16382c'); for (let i = 0; i < 6; i++) box(R() * w, R() * hz, 1, 1, '#e8f0a0'); }
    if (theme === 'cave' || theme === 'victory') { if (theme === 'victory') ridge(hz - 26, 12, 4, p[2]); ridge(hz - 8, 7, 5, p[3]); if (theme === 'cave') { for (let x = 2; x < w; x += 8 + R() * 10) cone(x, 0, 7 + R() * 8, 8 + R() * hz * .5, p[3]); for (let x = 6; x < w; x += 20 + R() * 20) cone(x, hz + 1, 8, 6 + R() * 10, p[6], true); for (let i = 0; i < 5; i++) { const x = R() * w, y = hz * (.4 + R() * .5); cone(x, y, 4, 6, '#79c6cf', true); box(x, y - 4, 1, 2, '#dff6f4'); } } }
    if (theme === 'rock') { for (let y = 0; y < hz; y += 10) for (let x = (y / 10 % 2) * -10; x < w; x += 20) { box(x, y, 19, 9, R() < .5 ? p[2] : '#665648'); box(x, y, 19, 1, p[3]); } for (const x of [.12, .84]) { ball(w * x, hz - 5, 11, p[6]); ball(w * x - 3, hz - 9, 6, p[5]); } }
    if (theme === 'water') { cloud(w * .3, h * .12, 6); cloud(w * .85, h * .09, 4); ridge(hz - 5, 3, 8, p[2]); box(0, hz - 3, w, 4, p[3]); }
    if (theme === 'electric') { for (let x = 0; x < w; x += 26) { box(x, 0, 24, hz, p[2]); box(x, 0, 1, hz, p[3]); } for (const x of [.1, .5, .88]) { box(w * x - 4, hz - 40, 9, 41, p[6]); for (let y = hz - 38; y < hz; y += 6) box(w * x - 6, y, 13, 3, p[5]); ball(w * x, hz - 43, 4, p[7]); } for (let i = 0; i < 3; i++) { const y0 = 8 + i * 5; for (let x = 0; x < w; x++) box(x, y0 + Math.sin(x / w * Math.PI * 2 + i) * 4 + 5, 1, 1, '#141826'); } }
    if (theme === 'ghost') { ball(w * .78, h * .13, 8, '#cfc6e6'); ball(w * .78 + 3, h * .13 - 2, 7, p[0]); ridge(hz - 6, 4, 6, p[2]); for (let x = 8; x < w; x += 18 + R() * 12) { const q = 9 + R() * 8; box(x, hz - q, 9, q + 1, p[3]); ball(x + 4, hz - q, 4, p[3]); box(x + 2, hz - q + 2, 5, 1, p[4]); } }
    if (theme === 'plant') { for (let x = 0; x < w; x += 18) box(x, 0, 2, hz, '#f1f7ea'); for (let y = 6; y < hz; y += 16) box(0, y, w, 1, '#f1f7ea'); for (let x = 3; x < w; x += 7 + R() * 5) { ball(x, hz - 3, 5 + R() * 4 | 0, R() < .5 ? p[3] : p[2]); if (R() < .6) ball(x, hz - 7, 2, R() < .5 ? p[7] : '#f4d768'); } }
    if (theme === 'city') { for (let x = -4; x < w; x += 15 + R() * 8) { const q = 14 + R() * hz * .6, a = 13 + R() * 9; box(x, hz - q, a, q + 1, R() < .5 ? p[2] : p[3]); for (let y = hz - q + 3; y < hz - 2; y += 5) for (let k = x + 2; k < x + a - 2; k += 4) if (R() < .6) box(k, y, 2, 2, '#f2d98a'); } }
    if (theme === 'ground') { ridge(hz - 18, 9, 10, p[2]); ridge(hz - 6, 4, 7, p[3]); }
    if (theme === 'psychic') { for (let x = 0; x < w; x += 22) { box(x, 0, 11, hz, p[2]); } for (let i = 0; i < 5; i++) { const cx = w * (i + .5) / 5; for (let r = 9; r > 0; r -= 3) ball(cx, hz * .45, r, r % 2 ? p[1] : p[3]); } }
    if (theme === 'poison') { for (let x = 0; x < w; x += 16) { box(x, 0, 15, hz, p[2]); box(x + 7, 0, 1, hz, p[3]); } for (let x = 5; x < w; x += 26) { box(x, hz - 9, 14, 10, p[3]); box(x + 1, hz - 8, 12, 3, '#a86cc0'); } }
    if (theme === 'volcano') { cone(w * .55, hz + 2, w * .9, hz * .8, p[2], true); cone(w * .55, hz * .24, 10, 5, '#ffb347'); for (let y = hz * .26; y < hz; y++) box(w * .55 + Math.sin(y / 5) * 4, y, 3, 1, y % 3 ? '#e8562a' : '#ffb347'); ridge(hz - 5, 5, 5, p[3]); }
    if (theme === 'league') { for (let x = 8; x < w; x += 30) { box(x, 6, 11, hz - 5, p[2]); box(x, 6, 2, hz - 5, p[4]); box(x - 2, 3, 15, 4, p[7]); box(x - 2, hz - 3, 15, 4, p[7]); } box(w / 2 - 12, 0, 24, hz, '#6e2333'); box(w / 2 - 12, 0, 1, hz, p[7]); box(w / 2 + 11, 0, 1, hz, p[7]); }

    dither(hz, Math.round(hz + (h - hz) * .3), p[6], p[5]); dither(Math.round(hz + (h - hz) * .3), h, p[5], p[4]);
    /* textura do chão */
    const n = w * (h - hz) / 90;
    for (let i = 0; i < n; i++) {
      const y = hz + 2 + R() * (h - hz - 3), x = R() * w, k = (y - hz) / (h - hz);
      if (theme === 'grass' || theme === 'forest' || theme === 'plant') { box(x, y, 1, 2 + k * 2, p[6]); box(x + 2, y + 1, 1, 1 + k * 2, p[6]); if (R() < .06) box(x, y - 1, 2, 2, theme === 'forest' ? '#c9d97a' : '#f4e59a'); }
      else if (theme === 'water') box(x, y, 4 + k * 10, 1, R() < .5 ? '#a9dcec' : p[6]);
      else if (theme === 'volcano' && R() < .3) box(x, y, 3 + k * 6, 1, '#e8562a');
      else if (theme === 'league' || theme === 'psychic' || theme === 'electric' || theme === 'city' || theme === 'poison') { if (R() < .3) box(x, y, 6 + k * 14, 1, p[6]); }
      else { box(x, y, 2 + k * 2, 1, p[6]); if (R() < .3) box(x, y - 1, 1, 1, p[7]); }
    }
    /* plataformas onde os Pokémon ficam */
    (opt.pads || []).forEach(([cx, cy, rx, ry]) => {
      for (let y = -ry; y <= ry; y++) { const q = Math.sqrt(1 - (y * y) / (ry * ry)) * rx | 0; box(cx - q, cy + y + 2, q * 2, 1, p[6]); }
      for (let y = -ry; y <= ry; y++) { const q = Math.sqrt(1 - (y * y) / (ry * ry)) * rx | 0; box(cx - q, cy + y, q * 2, 1, y < -ry * .2 ? p[7] : p[4]); }
    });
  }
  return { draw, pal: t => P[t] || P.grass };
})();
