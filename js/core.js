/* Estado, opções, cálculo de Pokémon e SAVES */
let G = null, B = null;
const $ = id => document.getElementById(id);
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&#39;' }[c]));
const L = (pt, en, es) => LANG === 'en' ? en : LANG === 'es' ? es : pt;
/* nomes digitados entram em HTML: sem caracteres de marcação */
const cleanName = (s, n = 12) => String(s || '').replace(/[<>&"'`\\]/g, '').trim().slice(0, n);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- opções do aparelho ---------- */
const OPT = { speed: 1, expAll: true, effHint: true, shinyRate: 4096, skin: 'poke', sfx: true, music: false, fx: 'full' };
const SPEEDS = [1, 2, 3, 5];
const sleep = ms => new Promise(r => setTimeout(r, ms / OPT.speed));
function applySpeed() { document.documentElement.style.setProperty('--spd', OPT.speed); }
function masterUnlocked() { try { return localStorage.getItem('kanto_master_unlocked') === '1'; } catch (e) { return false; } }
function applySkin() {
  if (OPT.skin === 'master' && !masterUnlocked()) OPT.skin = 'poke';
  const app = $('app'); app.classList.remove('skin-great', 'skin-ultra', 'skin-master');
  if (OPT.skin !== 'poke') app.classList.add('skin-' + OPT.skin);
}
function saveOpts() { try { localStorage.setItem('kanto_opts', JSON.stringify({ ...OPT, LANG, PKLANG })); } catch (e) { } }
function loadOpts() {
  try {
    const o = JSON.parse(localStorage.getItem('kanto_opts') || '{}');
    if (SPEEDS.includes(o.speed)) OPT.speed = o.speed;
    ['expAll', 'effHint', 'sfx', 'music'].forEach(k => { if (typeof o[k] === 'boolean') OPT[k] = o[k]; });
    if (['full', 'low', 'off'].includes(o.fx)) OPT.fx = o.fx;
    if (['poke', 'great', 'ultra', 'master'].includes(o.skin)) OPT.skin = o.skin;
    if (STR[o.LANG]) LANG = o.LANG; if (['local', 'en', 'ja'].includes(o.PKLANG)) PKLANG = o.PKLANG;
  } catch (e) { }
  applySpeed(); applySkin();
}

/* ---------- dia e noite (relógio do aparelho) ---------- */
function phaseNow() { const h = new Date().getHours(); return h >= 6 && h < 17 ? 'day' : h >= 17 && h < 20 ? 'dusk' : 'night'; }
const phaseLabel = p => t(p);
/* tabela de encontros agora: peso por raridade; à noite as espécies noturnas pesam mais, mas nenhuma some */
function wildTable(loc) {
  let w = loc.w.slice();
  if (phaseNow() !== 'day' && loc.wildN) w = w.map(([id, k]) => [id, loc.wildN.includes(id) ? k * 1.5 : k * .6]);
  if (G && G.badges.includes('champion')) w = w.concat(loc.wp);
  return w;
}
function rollWild(loc) {
  const w = wildTable(loc); let r = Math.random() * w.reduce((a, x) => a + x[1], 0);
  for (const [id, k] of w) { r -= k; if (r <= 0) return id; } return w[0][0];
}

/* ---------- Pokémon ---------- */
function need(id, lv) {
  if (lv <= 1) return 0;
  const c = lv * lv * lv;
  switch (GD_GROW[id - 1]) { case 'fast': return Math.floor(.8 * c); case 'slow': return Math.floor(1.25 * c); case 'medium-slow': return Math.floor(1.2 * c - 15 * lv * lv + 100 * lv - 140); default: return c; }
}
const STATKEYS = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'];
const zeroStats = () => ({ hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 });
function rollIVs(good) { const o = {}; STATKEYS.forEach(k => { o[k] = good ? rnd(16, 31) : rnd(0, 31); }); return o; }
const rollShiny = () => Math.random() < 1 / (G && G.charm ? 512 : OPT.shinyRate);
const diffOf = () => (G && G.rules && G.rules.difficulty) || 'normal';
function makeMon(id, lv, wild) {
  const m = {
    id, lv, exp: need(id, lv), moves: movesAt(id, lv), status: null, slp: 0, nick: null, dead: false,
    shiny: wild ? rollShiny() : false, iv: rollIVs(!wild && diffOf() !== 'easy'), ev: zeroStats(),
    nature: rnd(0, NATURES.length - 1), ability: abilityFor(id), friend: 70
  };
  recalc(m, true); m.hp = m.max; return m;
}
function natureMult(m, stat) { const nt = NATURES[m.nature || 0]; return !nt || !nt.up ? 1 : nt.up === stat ? 1.1 : nt.down === stat ? .9 : 1; }
function recalc(m, full) {
  const b = DEX[m.id - 1].base, old = m.max || 0, lv = m.lv;
  if (!m.iv) { const q = clamp(Math.round((m.ivs === undefined ? 8 : m.ivs) * 2.8), 0, 31); m.iv = {}; STATKEYS.forEach(k => m.iv[k] = q); }
  if (!m.ev) m.ev = zeroStats();
  if (m.nature === undefined) m.nature = rnd(0, NATURES.length - 1);
  if (!m.ability) m.ability = abilityFor(m.id);
  if (m.friend === undefined) m.friend = 70;
  const base = k => Math.floor((2 * b[k] + m.iv[k] + Math.floor((m.ev[k] || 0) / 4)) * lv / 100);
  m.max = base('hp') + lv + 10;
  ['atk', 'def', 'spa', 'spd', 'spe'].forEach(k => { m[k] = Math.floor((base(k) + 5) * natureMult(m, k)); });
  m.types = DEX[m.id - 1].types;
  if (!full && old && m.hp > 0) m.hp = clamp(m.hp + (m.max - old), 1, m.max);
}
function gainEV(mon, foe) {
  const b = DEX[foe.id - 1].base, best = STATKEYS.reduce((a, k) => b[k] > b[a] ? k : a, 'hp');
  if (STATKEYS.reduce((a, k) => a + (mon.ev[k] || 0), 0) >= 510) return;
  mon.ev[best] = Math.min(252, (mon.ev[best] || 0) + 1 + evoStage(foe.id));
}
const PREVO = {};
DEX.forEach(p => { if (p.evo) PREVO[p.evo.to] = { from: p.id, lv: p.evo.lv }; });
for (const k in STONE_EVO) for (const s in STONE_EVO[k]) PREVO[STONE_EVO[k][s]] = { from: +k, stone: s };
function evoStage(id) { let n = 0; while (PREVO[id]) { id = PREVO[id].from; n++; } return n; }
const finalEvo = id => { while (DEX[id - 1].evo) id = DEX[id - 1].evo.to; return id; };
const monName = m => m.nick || dexName(m.id);
const logMon = m => `<b>${monName(m)}</b>`;
const logMove = d => `<b style="color:${TINK[d.t] || '#1b1e2b'}">${mvName(d)}</b>`;
const TINK = { normal: '#6b6250', fire: '#b8421c', water: '#1f5fa8', grass: '#2f7a34', electric: '#8a6400', ice: '#1f7a92', fighting: '#99291f', poison: '#7a3a96', ground: '#7f5a1c', flying: '#3f67b0', psychic: '#b52f66', bug: '#567a14', rock: '#6d5a26', ghost: '#543f85', dragon: '#3f33b8', dark: '#443a34', steel: '#4d6072', fairy: '#a6447c' };
function healTeam() { G.party.forEach(m => { if (m.dead) return; m.hp = m.max; m.status = null; m.slp = 0; m.moves.forEach(x => x.pp = x.max); }); }
function register(id) { G.seen[id] = 1; G.caught[id] = 1; }
function addMon(m) { register(m.id); if (G.party.length < 6) { G.party.push(m); return 'party'; } G.box.push(m); return 'box'; }
const dexCount = () => Object.keys(G.caught).length;
const getRivalName = () => (G && G.rivalName) || 'Blue';

/* ---------- tempo de jogo ---------- */
let sessionStart = Date.now();
const totalSeconds = () => G ? Math.floor((G.playtime || 0) + (Date.now() - sessionStart) / 1000) : 0;
function hhmmss(s) { const p = n => String(Math.floor(n)).padStart(2, '0'); return p(s / 3600) + ':' + p(s % 3600 / 60) + ':' + p(s % 60); }
function commitTime() { if (G) { G.playtime = totalSeconds(); sessionStart = Date.now(); } }

/* =========================================================================
   SAVES: 5 slots. Cada gravação guarda a anterior como cópia de segurança.
   ========================================================================= */
const SLOTS = 5, SAVE_V = 2;
const slotKey = i => 'kanto_slot_' + i, bakKey = i => slotKey(i) + '_bak';
const MEM = {};           // usado se o navegador bloquear o localStorage
let storageOK = true, warned = false;
try { localStorage.setItem('__t', '1'); localStorage.removeItem('__t'); } catch (e) { storageOK = false; }
const Store = {
  get(k) { if (!storageOK) return MEM[k] || null; try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { if (!storageOK) { MEM[k] = v; return false; } try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { delete MEM[k]; try { localStorage.removeItem(k); } catch (e) { } }
};
const validSave = s => !!(s && typeof s === 'object' && Array.isArray(s.party) && s.party.length && s.party.every(m => m && DEX[m.id - 1] && m.lv >= 1));
function parseSave(raw) { try { const s = JSON.parse(raw); return validSave(s) ? s : null; } catch (e) { return null; } }
/* save principal; se estiver corrompido, cai para a cópia */
function readSlot(i) { const raw = Store.get(slotKey(i)); return raw ? parseSave(raw) || parseSave(Store.get(bakKey(i))) : null; }
function writeSlot(i, d) {
  const prev = Store.get(slotKey(i)), next = JSON.stringify(d);
  if (prev && parseSave(prev)) Store.set(bakKey(i), prev);
  if (Store.set(slotKey(i), next)) return true;
  if (storageOK) { Store.del(bakKey(i)); return Store.set(slotKey(i), next); }   // sem espaço: abre mão da cópia
  return false;
}
function autosave() {
  if (!G || !G.slot || !G.party.length) return false;
  commitTime(); G.savedAt = Date.now(); G.v = SAVE_V;
  const ok = writeSlot(G.slot, G);
  if (ok) Store.set('kanto_last', String(G.slot));
  else if (!warned) { warned = true; notify(t('storageOff'), 6000); }
  return ok;
}
function sanitizeMon(m) {
  if (!m || !DEX[m.id - 1]) return null;
  m.id = +m.id; m.lv = clamp(Math.floor(+m.lv) || 5, 1, 100);
  m.nick = cleanName(m.nick) || null; m.shiny = !!m.shiny; m.dead = !!m.dead;
  m.moves = (Array.isArray(m.moves) ? m.moves : []).filter(x => x && MV[x.i]).slice(0, 4).map(x => { const max = ppOf(MV[x.i]); return { i: +x.i, max, pp: x.max && x.max !== max ? max : clamp(+x.pp || 0, 0, max) }; });
  if (!m.moves.length) m.moves = movesAt(m.id, m.lv);
  if (!STCOL[m.status]) m.status = null; m.slp = +m.slp || 0;
  if (m.iv) STATKEYS.forEach(k => { m.iv[k] = clamp(+m.iv[k] || 0, 0, 31); });
  if (m.ev) STATKEYS.forEach(k => { m.ev[k] = clamp(+m.ev[k] || 0, 0, 252); });
  if (m.nature !== undefined && !NATURES[m.nature]) m.nature = 0;
  m.ability = abilityFor(m.id);
  m.exp = clamp(+m.exp || 0, need(m.id, m.lv), Math.max(need(m.id, m.lv), need(m.id, m.lv + 1) - 1));
  m.hp = Math.max(0, +m.hp || 0); recalc(m, false); m.hp = m.dead ? 0 : Math.min(m.hp, m.max);
  return m;
}
/* traz qualquer save antigo ou importado para o formato atual */
function migrate(s) {
  s = JSON.parse(JSON.stringify(s));
  s.party = s.party.map(sanitizeMon).filter(Boolean); s.box = (s.box || []).map(sanitizeMon).filter(Boolean);
  if (s.party.length > 6) s.box.push(...s.party.splice(6));
  s.badges = (s.badges || []).filter(b => BADGE[b]); s.seen = s.seen || {}; s.caught = s.caught || {};
  s.pname = cleanName(s.pname, 10) || 'Red'; s.rivalName = cleanName(s.rivalName, 10) || 'Blue'; s.gender = s.gender === 'girl' ? 'girl' : 'boy';
  s.money = Math.max(0, Math.floor(+s.money || 0)); s.playtime = Math.max(0, +s.playtime || 0);
  s.shinyCount = s.shinyCount || 0; s.wins = s.wins || 0; s.bag = s.bag || {};
  Object.keys(s.bag).forEach(k => { if (!ITEMS[k] || !(s.bag[k] > 0)) delete s.bag[k]; });
  s.rules = s.rules || { difficulty: 'normal', nuzlocke: false, xpShare: true };
  if (!s.rules.effMode) s.rules.effMode = { easy: 'always', hard: 'caught' }[s.rules.difficulty] || 'seen';
  s.story = s.story || {}; s.goals = s.goals || {};
  ['_rivalBattle', '_rivalBattleInitial', '_rivalBattleStory'].forEach(k => delete s[k]);   // sobras que travavam batalhas
  if (!s.starter) s.starter = [1, 4, 7].find(id => s.caught[id]) || 4;
  if (!(s.v >= 2)) {
    /* versão 1 guardava a posição na ordem antiga dos locais */
    const oldMax = clamp(s.maxLoc === undefined ? (s.loc || 0) : s.maxLoc, 0, LOC_IDS.length - 1), oldLoc = clamp(s.loc || 0, 0, oldMax), oldAt = s.nodeAt || {}, at = {};
    if (oldAt[oldLoc] === undefined || oldLoc === oldMax) oldAt[oldLoc] = s.node || 0;
    for (let i = 0; i <= oldMax; i++) { const n = LOCI[LOC_IDS[i]]; at[n] = i < oldMax ? LOC[n].ev.length : Math.min(oldAt[i] || 0, LOC[n].ev.length); }
    LOC.forEach((l, n) => { const e = l.ev.find(e => e.badge); if (e && e.badge !== 'champion') at[n] = s.badges.includes(e.badge) ? l.ev.length : 0; });
    s.nodeAt = at; s.maxLoc = Math.max(...LOC_IDS.slice(0, oldMax + 1).map(id => LOCI[id])); s.loc = LOCI[LOC_IDS[oldLoc]];
    s.lastCenter = LOCI[LOC_IDS[clamp(s.lastCenter || 0, 0, LOC_IDS.length - 1)]];
    s.badges.forEach(b => (BADGE_TM[b] || []).forEach(k => { s.bag[k] = 1; }));
    LOC.forEach((l, i) => { if (i < s.maxLoc) s.story['in_' + l.id] = s.story['out_' + l.id] = 1; }); s.story.intro = 1;
    s.v = 2;
  }
  s.nodeAt = s.nodeAt || {}; s.maxLoc = clamp(s.maxLoc || 0, 0, LOC.length - 1); s.loc = clamp(s.loc || 0, 0, s.maxLoc);
  s.node = clamp(s.nodeAt[s.loc] || 0, 0, LOC[s.loc].ev.length); s.lastCenter = clamp(s.lastCenter || 0, 0, s.maxLoc);
  return s;
}
function doLoad(i) {
  const s = readSlot(i); if (!s) { notify(t('importFail')); return; }
  G = migrate(s); G.slot = i; sessionStart = Date.now(); closeTitleOvl(); autosave(); renderMap();
}
function doSave(i) {
  const go = () => { G.slot = i; notify(autosave() ? t('slotSaved', i) : t('storageOff')); openSaves('save'); refreshTitle(); };
  const s = readSlot(i);
  if (s && i !== G.slot) ask(L(`Substituir o save do slot ${i} (${s.pname})?`, `Replace the save in slot ${i} (${s.pname})?`, `¿Reemplazar la partida del slot ${i} (${s.pname})?`), go); else go();
}
function doErase(i, mode) {
  ask(t('confirmErase', i), () => {
    Store.del(slotKey(i)); Store.del(bakKey(i));
    if (G && G.slot === i) G.slot = null;      // senão o autosave ressuscitava o slot apagado
    openSaves(mode); refreshTitle();
  });
}
function downloadJSON(obj, name) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(obj)], { type: 'application/json' })), a = document.createElement('a');
  a.href = url; a.download = name.replace(/[^\w.-]/g, '_'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
}
function exportSlot(i) { if (G && G.slot === i) autosave(); const s = readSlot(i); if (!s) return; downloadJSON({ __kanto: 1, data: s }, `kanto-${s.pname}-slot${i}.json`); notify(t('exported')); }
function exportCurrent() { commitTime(); downloadJSON({ __kanto: 1, data: G }, `kanto-${G.pname}.json`); notify(t('exported')); }
let PENDING_IMPORT = null;
function importSave() {
  const inp = $('fileIn'); inp.value = '';
  inp.onchange = () => {
    const f = inp.files && inp.files[0]; if (!f) return;
    f.text().then(txt => { const j = JSON.parse(txt), d = j && j.__kanto ? j.data : j; if (!validSave(d)) throw 0; PENDING_IMPORT = migrate(d); openSaves('import'); }).catch(() => notify(t('importFail')));
  };
  inp.click();
}
function doImportInto(i) {
  if (!PENDING_IMPORT) return;
  const go = () => { const d = PENDING_IMPORT; PENDING_IMPORT = null; d.slot = i; d.savedAt = Date.now(); notify(writeSlot(i, d) ? t('imported', i) : t('storageOff')); refreshTitle(); openSaves('load'); };
  if (readSlot(i)) ask(L(`O slot ${i} já tem um save. Substituir?`, `Slot ${i} already has a save. Replace it?`, `El slot ${i} ya tiene partida. ¿Reemplazar?`), go); else go();
}
/* fechar a aba ou trocar de app grava na hora (fora de batalha, para não salvar um turno pela metade) */
const saveOnLeave = () => { if (G && !(B && !B.over)) autosave(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) saveOnLeave(); });
window.addEventListener('pagehide', saveOnLeave);
