/* Motor de batalha. Dois lados ('me' e 'foe'); tudo que some ao trocar de Pokémon vive em B.s[lado]. */
const other = u => u === 'me' ? 'foe' : 'me';
const cur = () => G.party[B.me];
const mon = u => u === 'me' ? cur() : B.foe;
const newSide = () => ({ st: { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 }, conf: 0, trap: 0, sub: 0, toxic: 0, prot: 0, lockN: 0, stock: 0, disN: 0, encN: 0, turns: 0, last: null, hitBy: null });
const newField = () => ({ reflect: 0, lscreen: 0, safeguard: 0, mist: 0, spikes: 0 });
const typesOf = u => B.s[u].types || mon(u).types;
const movesOf = u => B.s[u].moves || mon(u).moves;
const abil = u => B.s[u].abil || mon(u).ability;
const stageMul = s => s >= 0 ? (2 + s) / 2 : 2 / (2 - s);
const accMul = s => s >= 0 ? (3 + s) / 3 : 3 / (3 - s);
const statOf = (u, k) => { const x = B.s[u].stats; return x ? x[k] : mon(u)[k]; };
const wx = k => B.wx && B.wx.k === k;
const CONTACT = m => m.c === 'f' && !['rock', 'ground', 'none'].includes(m.t) && !/swift|barrage|egg-bomb|sonic-boom|pin-missile|spike-cannon|poison-sting|twineedle|sludge|smog|explosion|self-destruct|gust|air-cutter|sky-attack|shadow-ball|night-shade|hyper-beam|hyper-voice|pay-day|metal-sound|signal-beam|silver-wind|acid|uproar|snore/.test(m.slug);
const SOUND = /^(growl|roar|sing|supersonic|screech|snore|uproar|metal-sound|hyper-voice|perish-song)$/;
const CHARGE = { 'solar-beam': ['absorve luz', 'takes in sunlight', 'absorbe luz'], 'skull-bash': ['abaixa a cabeça', 'lowers its head', 'baja la cabeza'], 'sky-attack': ['se cobre de luz', 'glows', 'se cubre de luz'], dig: ['cavou um buraco', 'dug a hole', 'cavó un hoyo'], bounce: ['saltou bem alto', 'sprang up high', 'saltó muy alto'] };

/* ---------- texto: tocar na caixa adianta ---------- */
let skipWait = null;
function pause(ms) { return new Promise(r => { const id = setTimeout(end, ms / OPT.speed); function end() { clearTimeout(id); skipWait = null; r(); } skipWait = end; }); }
async function say(txt, wait) {
  const box = $('logbox'), p = document.createElement('p'); p.innerHTML = txt; box.appendChild(p);
  while (box.children.length > 24) box.firstChild.remove();
  box.scrollTop = box.scrollHeight; await pause(wait === undefined ? 640 : wait);
}

/* ---------- início ---------- */
function startBattle(cfg) {
  if (B && !B.over) return;
  const foe = cfg.wild || cfg.trainer.team[0];
  B = {
    wild: cfg.wild || null, trainer: cfg.trainer || null, badge: cfg.badge || null, training: !!cfg.training, legend: !!cfg.legend, kind: cfg.kind || '', cfg,
    me: G.party.findIndex(m => m.hp > 0 && !m.dead), foe, busy: true, over: false, runs: 0, evos: [], capMsg: new Set(), leveled: new Set(),
    s: { me: newSide(), foe: newSide() }, f: { me: newField(), foe: newField() }, wx: null, pay: 0, turn: 0,
    potions: cfg.trainer && cfg.trainer.boss ? { easy: 0, normal: 1, hard: 2 }[diffOf()] : 0, known: !!G.caught[foe.id], wasSeen: !!G.seen[foe.id], part: new Set()
  };
  B.part.add(cur()); G.seen[foe.id] = 1; const mine = B;
  $('mapOvl').classList.remove('on'); $('ovl').classList.remove('on'); $('toast').classList.remove('on');
  show('battle'); $('logbox').innerHTML = ''; FX.clear(); menuLock(); paintField(LOC[G.loc].bg);
  const w = $('wipe'); w.className = ''; void w.offsetWidth; w.className = B.trainer ? 'go bars' : 'go iris';
  Snd.music(B.trainer && (B.trainer.boss || B.kind === 'rival') || B.legend ? 'boss' : 'wild');
  (async () => {
    const tf = $('trainerFoe'), tm = $('trainerMe'), fi = $('foeImg'), mi = $('meImg');
    mi.style.visibility = 'hidden'; $('plateMe').innerHTML = $('plateFoe').innerHTML = ''; tf.style.display = 'none';
    loadWithFallback(tm, PLSP_FALLBACKS[G.gender]); tm.style.display = 'block'; tm.className = 'trainerSprite slide-r';
    if (B.trainer) {
      fi.style.visibility = 'hidden'; tf.style.display = 'block'; loadWithFallback(tf, trSrc(B.trainer.sprite)); tf.className = 'trainerSprite slide-l';
      await pause(500); await say(t('trainerWants', bi(B.trainer.name))); await say('"' + bi(B.trainer.fala) + '"', 1100);
      tf.classList.add('leave'); await sleep(200); await sendOut('foe', t('trainerSent', bi(B.trainer.name), logMon(foe)));
    } else {
      drawMon('foe'); plate('foe'); fi.style.visibility = 'visible'; fi.classList.add('slide-l');
      await pause(450); Snd.cry(foe.id); await say(t('wildAppeared', logMon(foe)));
      if (foe.shiny) { FX.sparkle(false); G.shinyCount++; await say(t('shinyFound'), 1000); }
    }
    tm.classList.add('leave'); await sleep(180); await sendOut('me', t('goMon', logMon(cur()))); tm.style.display = 'none';
    if (B !== mine) return;
    await onEntry('foe'); await onEntry('me');
    B.busy = false; menuMain();
  })();
}
async function sendOut(u, msg) {
  drawMon(u); plate(u); const im = $(u + 'Img'); im.style.visibility = 'visible'; im.classList.add('entry'); Snd.play('pop'); FX.show('heal', u === 'me', 'normal');
  if (mon(u).shiny) FX.sparkle(u === 'me'); setTimeout(() => Snd.cry(mon(u).id), 180 / OPT.speed); await say(msg);
}
async function onEntry(u) {
  const v = other(u), m = mon(u), f = B.f[u];
  if (m.hp <= 0) return;
  if (f.spikes && !typesOf(u).includes('flying') && abil(u) !== 'levitate') { hurt(u, Math.max(1, Math.floor(m.max / [0, 8, 6, 4][f.spikes]))); await say(L(`${logMon(m)} pisou nos espinhos!`, `${logMon(m)} is hurt by spikes!`, `¡${logMon(m)} pisó las púas!`)); }
  if (abil(u) === 'intimidate' && m.hp > 0 && mon(v).hp > 0) { await say(L(`${logMon(m)} intimida o adversário.`, `${logMon(m)} intimidates its foe.`, `${logMon(m)} intimida al rival.`), 450); await boost(v, [['atk', -1]], u); }
  if (abil(u) === 'trace' && abil(v) !== 'trace') { B.s[u].abil = abil(v); await say(L(`${logMon(m)} copiou ${abName(abil(v))}.`, `${logMon(m)} traced ${abName(abil(v))}.`, `${logMon(m)} copió ${abName(abil(v))}.`), 450); }
}
async function switchTo(i, keep) {
  const m = cur(); if (abil('me') === 'natural_cure') { m.status = null; m.slp = 0; }
  B.me = i; const n = newSide(); if (keep) { n.st = keep.st; n.sub = keep.sub; n.seed = keep.seed; n.conf = keep.conf; }
  B.s.me = n; B.s.foe.trap = 0; B.part.add(cur()); await sendOut('me', t('goMon', logMon(cur()))); await onEntry('me');
}

/* ---------- desenho ---------- */
function paintField(theme) {
  const f = $('field'), w = f.clientWidth >> 1, h = f.clientHeight >> 1; if (w < 20) return;
  Scene.draw($('fieldBg'), theme, w, h, { horizon: .42, pads: [[w * .74 | 0, h * .5 | 0, w * .2 | 0, 9], [w * .27 | 0, h * .87 | 0, w * .26 | 0, 12]] });
  const dn = $('dayNight'); dn.className = ['cave', 'ghost', 'league', 'psychic', 'electric', 'poison', 'rock'].includes(theme) ? '' : 'dn-' + phaseNow();
}
/* os sprites animados já vêm na proporção certa entre as espécies: basta ampliar por igual */
function drawMon(u) {
  const el = $(u + 'Img'), m = mon(u), back = u === 'me', look = { id: B.s[u].look || m.id, shiny: m.shiny };
  el.className = ''; el.style.opacity = ''; el.style.width = '';
  el.onload = () => { const f = $('field'), w = el.naturalWidth, h = el.naturalHeight, tall = f.clientHeight > 420, z = Math.min((back ? 2.4 : 2) + (tall ? .5 : 0), f.clientWidth * .52 / w, f.clientHeight * (tall ? .36 : .46) / h); if (w) el.style.width = Math.round(w * z) + 'px'; };
  el.onerror = () => { el.onerror = null; el.src = spriteFb(look, back); }; el.src = sprite(look, back);
}
const pctOf = m => clamp(m.hp / m.max * 100, 0, 100);
function plate(u) {
  const m = mon(u), mine = u === 'me', a = need(m.id, m.lv), c = Math.max(0, m.exp - a), n = need(m.id, Math.min(100, m.lv + 1)) - a, pct = pctOf(m), S = B.s[u];
  const balls = l => `<div class="teamballs">${l.map(x => `<i class="${x.hp > 0 ? '' : 'out'}"></i>`).join('')}</div>`;
  const st = Object.entries(S.st).filter(x => x[1]).map(([k, v]) => `<span class="stg ${v > 0 ? 'up' : 'dn'}">${{ atk: 'ATQ', def: 'DEF', spa: 'AES', spd: 'DES', spe: 'VEL', acc: 'PRE', eva: 'EVA' }[k]}${v > 0 ? '+' : ''}${v}</span>`).join('');
  $(mine ? 'plateMe' : 'plateFoe').innerHTML = `<div class="r1"><span>${m.shiny ? '★' : ''}${monName(m)}${!mine && G.caught[m.id] ? '<i class="own"></i>' : ''}</span><span>${NV()}${m.lv}</span></div>
    <div class="hpbar"><em>HP</em><div class="bar"><i style="width:${pct}%;background:${hpColor(pct)}"></i></div></div>
    <div class="r2">${m.status ? statusTag(m.status) : ''}${S.conf ? `<span class="st" style="background:#b04a86">${L('CONF', 'CONF', 'CONF')}</span>` : ''}${mine ? `<b>${m.hp}/${m.max}</b>` : B.trainer ? balls(B.trainer.team) : ''}</div>
    ${st ? `<div class="stgs">${st}</div>` : ''}${mine ? `<div class="bar exp"><i style="width:${m.lv >= 100 ? 0 : clamp(c / n * 100, 0, 100)}%"></i></div>` : ''}`;
}
/* muda só o que precisa para a barra deslizar */
function hpTick(u) { const m = mon(u), bar = $(u === 'me' ? 'plateMe' : 'plateFoe').querySelector('.hpbar .bar i'); if (bar) { bar.style.width = pctOf(m) + '%'; bar.style.background = hpColor(pctOf(m)); } const n = u === 'me' && $('plateMe').querySelector('.r2 b'); if (n) n.textContent = m.hp + '/' + m.max; }
function hurt(u, n) { const m = mon(u); n = Math.min(m.hp, Math.max(0, Math.floor(n))); m.hp -= n; hpTick(u); return n; }
function heal(u, n) { const m = mon(u); n = Math.min(m.max - m.hp, Math.max(1, Math.floor(n))); m.hp += n; hpTick(u); if (n > 0) FX.show('heal', u === 'me', 'normal'); return n; }
function float(u, txt, cls) { const w = $(u + 'Wrap'), e = document.createElement('div'); e.className = 'dmg ' + (cls || ''); e.textContent = txt; e.style.bottom = $(u + 'Img').offsetHeight * .7 + 'px'; w.appendChild(e); setTimeout(() => e.remove(), 900 / OPT.speed); }
function lunge(u, cls) { const w = $(u + 'Wrap'); w.classList.remove(cls); void w.offsetWidth; w.classList.add(cls); setTimeout(() => w.classList.remove(cls), 420 / OPT.speed); }

/* ---------- atributos e status ---------- */
const STN = { atk: 'statAtk', def: 'statDef', spa: 'statSpa', spd: 'statSpd', spe: 'statSpe' };
const statName = k => STN[k] ? t(STN[k]) : k === 'acc' ? L('Precisão', 'Accuracy', 'Precisión') : L('Evasão', 'Evasion', 'Evasión');
async function boost(u, list, from) {
  const S = B.s[u], m = mon(u); let any = false; if (m.hp <= 0) return false;
  for (const [k, n] of list) {
    if (n < 0 && from !== u) {
      if (B.f[u].mist || abil(u) === 'clear_body' || (abil(u) === 'keen_eye' && k === 'acc') || (abil(u) === 'hyper_cutter' && k === 'atk')) { await say(L(`${logMon(m)} não se abala.`, `${logMon(m)} is unfazed.`, `${logMon(m)} no se inmuta.`), 450); continue; }
      if (S.sub) continue;
    }
    const b = S.st[k]; S.st[k] = clamp(b + n, -6, 6);
    if (S.st[k] === b) { await say(L(`${statName(k)} de ${logMon(m)} não muda mais.`, `${logMon(m)}'s ${statName(k)} won't go any further.`, `${statName(k)} de ${logMon(m)} no cambia más.`), 450); continue; }
    any = true; FX.show(n > 0 ? 'up' : 'down', u === 'me', n > 0 ? 'fire' : 'water'); plate(u);
    const big = Math.abs(n) > 1;
    await say(n > 0 ? L(`${statName(k)} de ${logMon(m)} subiu${big ? ' muito' : ''}!`, `${logMon(m)}'s ${statName(k)} rose${big ? ' sharply' : ''}!`, `¡${statName(k)} de ${logMon(m)} subió${big ? ' mucho' : ''}!`)
      : L(`${statName(k)} de ${logMon(m)} caiu${big ? ' muito' : ''}!`, `${logMon(m)}'s ${statName(k)} fell${big ? ' harshly' : ''}!`, `¡${statName(k)} de ${logMon(m)} bajó${big ? ' mucho' : ''}!`), 480);
  }
  return any;
}
function canStatus(u, st) {
  const ty = typesOf(u), a = abil(u);
  if (mon(u).status || mon(u).hp <= 0 || B.f[u].safeguard) return false;
  if (st === 'psn') return !ty.includes('poison') && !ty.includes('steel');
  if (st === 'brn') return !ty.includes('fire');
  if (st === 'frz') return !ty.includes('ice') && !wx('sun');
  if (st === 'par') return a !== 'limber';
  if (st === 'slp') return a !== 'insomnia' && a !== 'vital_spirit';
  return true;
}
async function giveStatus(u, st, from, toxic) {
  if (!canStatus(u, st)) return false;
  const m = mon(u); m.status = st; if (st === 'slp') m.slp = rnd(2, 4); B.s[u].toxic = toxic ? 1 : 0; plate(u);
  await say(toxic ? L(`${logMon(m)} foi gravemente envenenado!`, `${logMon(m)} was badly poisoned!`, `¡${logMon(m)} fue gravemente envenenado!`) : t('became' + st[0].toUpperCase() + st.slice(1), logMon(m)));
  if (from && from !== u && abil(u) === 'synchronize' && ['psn', 'brn', 'par'].includes(st)) await giveStatus(from, st);
  return true;
}
async function confuse(u) {
  const S = B.s[u]; if (S.conf || S.sub || abil(u) === 'own_tempo' || B.f[u].safeguard) return false;
  S.conf = rnd(2, 5); plate(u); FX.show('confuse', u === 'me', 'psychic'); await say(L(`${logMon(mon(u))} ficou confuso!`, `${logMon(mon(u))} became confused!`, `¡${logMon(mon(u))} está confuso!`)); return true;
}

/* ---------- dano ---------- */
function typeMul(d, v) {
  if (d.t === 'none') return 1;
  if (d.t === 'ground' && (abil(v) === 'levitate')) return 0;
  const F = B.s[v]; let e = 1; typesOf(v).forEach(x => { let k = TCHART[d.t][x]; if (k === undefined) k = 1; if (k === 0 && x === 'ghost' && F.sighted) k = 1; e *= k; }); return e;
}
function powerOf(d, u, v) {
  const A = mon(u), D = mon(v), S = B.s[u], F = B.s[v];
  switch (d.slug) {
    case 'flail': case 'reversal': { const k = A.hp / A.max; return k < .042 ? 200 : k < .104 ? 150 : k < .208 ? 100 : k < .354 ? 80 : k < .688 ? 40 : 20; }
    case 'magnitude': return pick([10, 30, 50, 50, 70, 70, 70, 90, 90, 110, 150]);
    case 'low-kick': return clamp(Math.round(DEX[D.id - 1].bst / 6), 20, 120);
    case 'rollout': case 'fury-cutter': return Math.min(160, d.p * Math.pow(2, S.last === d.slug ? S.rep || 0 : 0));
    case 'spit-up': return S.stock * 100;
    case 'revenge': return S.hitBy ? d.p * 2 : d.p;
    case 'pursuit': return d.p; case 'stomp': case 'astonish': return F.mini ? d.p * 2 : d.p;
    case 'dream-eater': return D.status === 'slp' ? d.p : 0;
    default: return d.p;
  }
}
function calc(u, v, d, avg) {
  const A = mon(u), S = B.s[u], F = B.s[v], e = typeMul(d, v), p = powerOf(d, u, v); if (!e || !p) return { dmg: 0, e, crit: false };
  const phys = d.c === 'f', ka = phys ? 'atk' : 'spa', kd = phys ? 'def' : 'spd';
  const cl = (d.crit || 0) + (S.focus ? 2 : 0), crit = !avg && abil(v) !== 'shell_armor' && Math.random() < [.0625, .125, .25, .333, .5][Math.min(4, cl)];
  let sa = S.st[ka], sd = F.st[kd]; if (crit) { sa = Math.max(0, sa); sd = Math.min(0, sd); }
  let a = statOf(u, ka) * stageMul(sa), b = statOf(v, kd) * stageMul(sd);
  if (phys) { if (abil(u) === 'guts' && A.status) a *= 1.5; else if (A.status === 'brn') a *= .5; }
  if (/explosion|self-destruct/.test(d.slug)) b /= 2;
  if (abil(v) === 'thick_fat' && (d.t === 'fire' || d.t === 'ice')) a *= .5;
  if (S.flash && d.t === 'fire') a *= 1.5; if (S.charged && d.t === 'electric') a *= 2;
  let x = Math.floor(Math.floor((Math.floor(2 * A.lv / 5) + 2) * p * Math.max(1, a | 0) / Math.max(1, b | 0)) / 50) + 2;
  if (!crit && (phys ? B.f[v].reflect : B.f[v].lscreen)) x = x / 2;
  if (B.wx) { if (wx('rain')) x *= d.t === 'water' ? 1.5 : d.t === 'fire' ? .5 : 1; if (wx('sun')) x *= d.t === 'fire' ? 1.5 : d.t === 'water' ? .5 : 1; }
  if (A.hp <= A.max / 3 && { overgrow: 'grass', blaze: 'fire', torrent: 'water', swarm: 'bug' }[abil(u)] === d.t) x *= 1.5;
  if (B.sport && B.sport[d.t]) x /= 2;
  if (crit) x *= 2; if (typesOf(u).includes(d.t)) x *= 1.5;
  x = Math.floor(x * e * (avg ? .92 : rnd(85, 100) / 100)); return { dmg: Math.max(1, x), e, crit };
}

/* ---------- executar um golpe ---------- */
const nothing = () => say(L('Mas não aconteceu nada.', 'But nothing happened.', 'Pero no pasó nada.'));
async function act(u, idx) {
  const v = other(u), S = B.s[u], m = mon(u);
  S.prot0 = S.prot; S.protect = S.endure = S.destiny = S.grudge = false;
  if (S.recharge) { S.recharge = false; return say(L(`${logMon(m)} precisa recuperar o fôlego.`, `${logMon(m)} must recharge.`, `${logMon(m)} necesita recuperarse.`)); }
  let mv = movesOf(u)[idx], d = mv ? MV[mv.i] : STRUGGLE;
  if (m.status === 'slp') {
    m.slp -= abil(u) === 'early_bird' ? 2 : 1;
    if (m.slp <= 0) { m.status = null; m.slp = 0; S.nightmare = false; plate(u); await say(t('wokeUp', logMon(m))); }
    else { FX.show('sleep', u === 'me'); await say(t('asleep', logMon(m))); if (d.slug !== 'snore' && d.slug !== 'sleep-talk') { S.charge = null; return; } }
  }
  if (m.status === 'frz') { if (Math.random() < .2 || d.t === 'fire') { m.status = null; plate(u); await say(t('thawed', logMon(m))); } else { FX.show('blizzard', u === 'me', 'ice'); return say(t('frozen', logMon(m))); } }
  if (S.flinch) { S.flinch = false; S.charge = null; return say(L(`${logMon(m)} recuou de susto!`, `${logMon(m)} flinched!`, `¡${logMon(m)} retrocedió!`)); }
  if (S.conf) {
    if (--S.conf <= 0) { S.conf = 0; plate(u); await say(L(`${logMon(m)} voltou a si.`, `${logMon(m)} snapped out of it.`, `${logMon(m)} se recuperó.`)); }
    else {
      FX.show('confuse', u === 'me', 'psychic'); await say(L(`${logMon(m)} está confuso...`, `${logMon(m)} is confused...`, `${logMon(m)} está confuso...`), 420);
      if (Math.random() < .5) { S.charge = null; const r = Math.floor((Math.floor(2 * m.lv / 5) + 2) * 40 * m.atk * stageMul(S.st.atk) / (m.def * stageMul(S.st.def)) / 50) + 2; hurt(u, r); lunge(u, 'hit'); Snd.play('hit'); return say(L('Acertou a si mesmo na confusão!', 'It hurt itself in confusion!', '¡Se golpeó a sí mismo!')); }
    }
  }
  if (m.status === 'par' && Math.random() < .25) { S.charge = null; FX.show('zap', u === 'me', 'electric'); return say(t('paralyzed', logMon(m))); }
  if (S.disN && mv && S.dis === mv.i) return say(L(`${mvName(d)} está desativado!`, `${mvName(d)} is disabled!`, `¡${mvName(d)} está anulado!`));

  const releasing = S.charge !== null && S.charge !== undefined;
  if (mv && !releasing && !S.lockN) mv.pp = Math.max(0, mv.pp - (abil(v) === 'pressure' ? 2 : 1));
  await say(t('usedMove', logMon(m), logMove(d)), 380);
  if (CHARGE[d.slug] && !releasing && !(d.slug === 'solar-beam' && wx('sun'))) {
    S.charge = idx; S.away = d.slug === 'dig' || d.slug === 'bounce'; if (S.away) $(u + 'Img').style.opacity = 0; FX.show('up', u === 'me', d.t);
    await say(`${logMon(m)} ${CHARGE[d.slug][LI()]}!`); if (d.slug === 'skull-bash') await boost(u, [['def', 1]], u); return;
  }
  S.charge = null; if (S.away) { S.away = false; $(u + 'Img').style.opacity = ''; }
  await perform(u, v, d);
  S.rep = S.last === d.slug ? (S.rep || 0) + 1 : 1; S.last = d.slug; S.lastI = mv ? mv.i : -1;
}
function hits(u, v, d) {
  const S = B.s[u], F = B.s[v];
  if (F.away && !(d.slug === 'earthquake' || d.slug === 'magnitude' || d.slug === 'thunder' || d.slug === 'gust')) return false;
  if (S.aim) { S.aim = false; return true; }
  if (!d.a || d.slug === 'thunder' && wx('rain')) return true;
  if (d.cat === 'ohko') return mon(u).lv >= mon(v).lv && Math.random() * 100 < 30 + mon(u).lv - mon(v).lv;
  let a = d.a * accMul(clamp(S.st.acc - (F.sighted ? Math.min(0, F.st.eva) : F.st.eva), -6, 6));
  if (abil(u) === 'compound_eyes') a *= 1.3; if (abil(v) === 'sand_veil' && wx('sand')) a *= .8;
  return Math.random() * 100 < a;
}
async function perform(u, v, d) {
  const m = mon(u), foe = mon(v), S = B.s[u], F = B.s[v], mine = u === 'me', selfMove = d.c === 's' && !(d.ail && !['ingrain'].includes(d.ail[0])) && (!d.st || d.st.self) && !TARGETED.has(d.slug);
  if (d.c === 's' && selfMove) { await FX.play(d, mine); return statusMove(u, v, d); }
  if (foe.hp <= 0) return say(L('Não havia alvo.', 'There was no target.', 'No había objetivo.'));
  if (F.protect) { FX.show('shield', !mine, 'normal'); return say(L(`${logMon(foe)} se protegeu!`, `${logMon(foe)} protected itself!`, `¡${logMon(foe)} se protegió!`)); }
  if (!hits(u, v, d)) { lunge(v, 'dodge'); if (/jump-kick/.test(d.slug)) { hurt(u, m.max / 8); } S.lockN = 0; return say(t('missed')); }
  if (SOUND.test(d.slug) && abil(v) === 'soundproof') return say(t('noEffect', logMon(foe)));
  if (d.c === 's') {
    if (typeMul(d, v) === 0 && ['thunder-wave', 'glare'].includes(d.slug)) return say(t('noEffect', logMon(foe)));
    await FX.play(d, mine);
    if (F.sub && d.slug !== 'roar' && d.slug !== 'whirlwind' && d.slug !== 'haze') return say(L('O substituto bloqueou.', 'The substitute blocked it.', 'El sustituto lo bloqueó.'));
    return statusMove(u, v, d);
  }
  if (/explosion|self-destruct/.test(d.slug) && (abil(v) === 'damp' || abil(u) === 'damp')) return nothing();
  if (d.slug === 'snore' && m.status !== 'slp' || d.slug === 'fake-out' && S.turns > 0 || d.slug === 'spit-up' && !S.stock || d.slug === 'dream-eater' && foe.status !== 'slp') return nothing();
  /* habilidades que absorvem */
  const ab = { water_absorb: 'water', volt_absorb: 'electric' }[abil(v)];
  if (ab === d.t) { await FX.play(d, mine); heal(v, foe.max / 4); return say(L(`${logMon(foe)} absorveu o golpe!`, `${logMon(foe)} absorbed it!`, `¡${logMon(foe)} absorbió el golpe!`)); }
  if (abil(v) === 'flash_fire' && d.t === 'fire') { await FX.play(d, mine); F.flash = true; return say(L(`${logMon(foe)} ficou mais forte com o fogo!`, `${logMon(foe)} was powered up by the fire!`, `¡${logMon(foe)} se fortaleció con el fuego!`)); }
  const e0 = typeMul(d, v);
  if (e0 === 0) return say(t('noEffect', logMon(foe)));
  const boom = /explosion|self-destruct/.test(d.slug);
  if (CONTACT(d)) { lunge(u, mine ? 'dash-me' : 'dash-foe'); await sleep(130); }

  const n = d.hits ? (d.hits[0] === d.hits[1] ? d.hits[0] : pick([2, 2, 2, 3, 3, 3, 4, 5])) : 1; let done = 0, total = 0, r = null, subbed = false;
  for (let i = 0; i < n && foe.hp > 0; i++) {
    r = fixed(u, v, d) || calc(u, v, d); if (r.fail) return nothing();
    await FX.play(d, mine);
    let x = r.dmg; done++;
    if (d.slug === 'false-swipe') x = Math.min(x, foe.hp - 1);
    if (F.sub) { subbed = true; F.sub -= x; total += x; lunge(v, 'hit'); if (F.sub <= 0) { F.sub = 0; $(v + 'Wrap').classList.remove('subbed'); await say(L('O substituto se desfez!', 'The substitute broke!', '¡El sustituto se rompió!')); } }
    else {
      const full = foe.hp === foe.max;
      if (x >= foe.hp && (F.endure || abil(v) === 'sturdy' && full)) { x = foe.hp - 1; F.held = true; }
      x = hurt(v, x); total += x; F.hitBy = { x, phys: d.c === 'f' }; lunge(v, 'hit'); FX.impact(!mine, r.e, r.crit);
      Snd.play(r.e > 1 ? 'super' : r.e < 1 ? 'weak' : 'hit'); float(v, '-' + x, r.crit ? 'crit' : r.e > 1 ? 'sup' : '');
    }
    await sleep(n > 1 ? 150 : 280);
    if (r.crit) await say(t('critical'), 420);
  }
  if (n > 1) await say(L(`Acertou ${done} vezes!`, `Hit ${done} times!`, `¡Acertó ${done} veces!`), 420);
  if (r.e > 1) await say(t('superEff'), 460); else if (r.e < 1) await say(t('notVery'), 460);
  if (F.held) { F.held = false; await say(L(`${logMon(foe)} aguentou firme!`, `${logMon(foe)} held on!`, `¡${logMon(foe)} aguantó!`)); }

  if (d.drain > 0 && m.hp > 0) { heal(u, total * d.drain / 100); await say(L(`${logMon(m)} sugou energia.`, `${logMon(m)} drained energy.`, `${logMon(m)} absorbió energía.`), 420); }
  if (d.drain < 0 && abil(u) !== 'rock_head') { hurt(u, Math.max(1, total * -d.drain / 100)); await say(L(`${logMon(m)} sofreu com o recuo.`, `${logMon(m)} is hit by recoil.`, `${logMon(m)} sufre el retroceso.`), 420); }
  if (boom) hurt(u, m.hp);
  if (F.destiny && foe.hp <= 0) { hurt(u, m.hp); await say(L(`${logMon(foe)} levou ${logMon(m)} junto!`, `${logMon(foe)} took ${logMon(m)} with it!`, `¡${logMon(foe)} se llevó a ${logMon(m)}!`)); }
  if (F.grudge && foe.hp <= 0) { const x = movesOf(u).find(q => q.i === d.i); if (x) { x.pp = 0; await say(L(`${mvName(d)} perdeu todo o PP!`, `${mvName(d)} lost all its PP!`, `¡${mvName(d)} perdió todos los PP!`)); } }
  if (d.slug === 'pay-day') { B.pay += m.lv * 5; await say(L('Moedas para todo lado!', 'Coins everywhere!', '¡Monedas por todas partes!'), 400); }
  if (d.slug === 'hyper-beam') S.recharge = true;
  if (/^(thrash|outrage|petal-dance)$/.test(d.slug)) { if (!S.lockN) S.lockN = rnd(2, 3); if (--S.lockN <= 0) { S.lockN = 0; if (m.hp > 0) await confuse(u); } }
  if (d.slug === 'spit-up') S.stock = 0; if (d.slug === 'rapid-spin') { S.seed = false; S.trap = 0; B.f[u].spikes = 0; }
  S.charged = false;
  if (d.st && d.st.self && m.hp > 0 && Math.random() * 100 < d.st.ch) await boost(u, d.st.s, u);
  if (foe.hp <= 0 || subbed) return;
  /* efeitos secundários no alvo */
  if (d.st && !d.st.self && Math.random() * 100 < d.st.ch) await boost(v, d.st.s, u);
  if (d.slug === 'tri-attack' && Math.random() < .2) await giveStatus(v, pick(['brn', 'par', 'frz']), u);
  if (d.ail && Math.random() * 100 < d.ail[1]) await ailment(u, v, d, true);
  if (d.fl && Math.random() * 100 < d.fl && abil(v) !== 'inner_focus') F.flinch = true;
  if (foe.status === 'frz' && d.t === 'fire') { foe.status = null; plate(v); await say(t('thawed', logMon(foe))); }
  if (S.last === 'rage' || F.last === 'rage') if (F.last === 'rage') await boost(v, [['atk', 1]], v);
  if (CONTACT(d) && m.hp > 0 && !m.status && Math.random() < .3) {
    const a = abil(v), st = a === 'static' ? 'par' : a === 'poison_point' ? 'psn' : a === 'effect_spore' ? pick(['par', 'psn', 'slp']) : null;
    if (st && canStatus(u, st)) { await say(L(`${abName(a)} de ${logMon(foe)}!`, `${logMon(foe)}'s ${abName(a)}!`, `¡${abName(a)} de ${logMon(foe)}!`), 420); await giveStatus(u, st); }
  }
}
function fixed(u, v, d) {
  const A = mon(u), D = mon(v), h = B.s[u].hitBy, k = x => ({ dmg: Math.max(1, Math.floor(x)), e: 1, crit: false });
  if (d.cat === 'ohko') return k(D.hp);
  switch (d.slug) {
    case 'seismic-toss': case 'night-shade': return k(A.lv); case 'sonic-boom': return k(20); case 'dragon-rage': return k(40); case 'super-fang': return k(D.hp / 2);
    case 'endeavor': return A.hp < D.hp ? k(D.hp - A.hp) : { fail: 1 };
    case 'counter': return h && h.phys ? k(h.x * 2) : { fail: 1 }; case 'mirror-coat': return h && !h.phys ? k(h.x * 2) : { fail: 1 };
  }
  return null;
}
/* golpes de status que miram o adversário mesmo sem status/atributo nos dados */
const TARGETED = new Set('whirlwind roar encore disable mimic mean-look block foresight odor-sleuth mind-reader lock-on psych-up trick role-play spite transform swagger flatter curse memento'.split(' '));
async function ailment(u, v, d, sec) {
  const k = d.ail[0], F = B.s[v], foe = mon(v);
  if (['brn', 'psn', 'par', 'slp', 'frz'].includes(k)) { const ok = await giveStatus(v, k, u, d.slug === 'toxic' || d.slug === 'poison-fang'); if (!ok && !sec) await say(t('noEffect', logMon(foe))); return; }
  if (k === 'cnf') { if (!await confuse(v) && !sec) await nothing(); return; }
  if (k === 'trap') { if (!F.trap) { F.trap = rnd(3, 5); F.trapN = mvName(d); await say(L(`${logMon(foe)} ficou preso!`, `${logMon(foe)} was trapped!`, `¡${logMon(foe)} quedó atrapado!`)); } return; }
  if (k === 'seed') { if (F.seed || typesOf(v).includes('grass')) return say(t('noEffect', logMon(foe))); F.seed = true; return say(L(`${logMon(foe)} foi semeado!`, `${logMon(foe)} was seeded!`, `¡${logMon(foe)} fue drenado!`)); }
  if (k === 'yawn') { if (F.yawn || !canStatus(v, 'slp')) return nothing(); F.yawn = 2; return say(L(`${logMon(foe)} ficou com sono...`, `${logMon(foe)} grew drowsy...`, `A ${logMon(foe)} le entró sueño...`)); }
  if (k === 'nightmare') { if (foe.status !== 'slp') return nothing(); F.nightmare = true; return say(L(`${logMon(foe)} começou a ter um pesadelo!`, `${logMon(foe)} began having a nightmare!`, `¡${logMon(foe)} tiene una pesadilla!`)); }
  if (k === 'ingrain') { B.s[u].ingrain = true; return say(L(`${logMon(mon(u))} fincou raízes.`, `${logMon(mon(u))} planted its roots.`, `${logMon(mon(u))} echó raíces.`)); }
  if (k === 'perish') { B.s.me.perish = B.s.me.perish || 4; B.s.foe.perish = B.s.foe.perish || 4; return say(L('Os dois lados desmaiam em três turnos!', 'Both sides will faint in three turns!', '¡Ambos se debilitarán en tres turnos!')); }
}
async function statusMove(u, v, d) {
  const S = B.s[u], F = B.s[v], m = mon(u), foe = mon(v), f = B.f[u], N = logMon(m), O = logMon(foe);
  const ok = (pt, en, es) => say(L(pt, en, es));
  const weather = async (k, pt, en, es) => { if (wx(k)) return nothing(); B.wx = { k, n: 5 }; $('field').dataset.wx = k; await ok(pt, en, es); };
  const screen = async (k, pt, en, es) => { if (f[k]) return nothing(); f[k] = 5; await ok(pt, en, es); };
  switch (d.slug) {
    case 'protect': case 'detect': case 'endure': {
      if (Math.random() > Math.pow(.5, S.prot0 || 0)) { S.prot = 0; return nothing(); } S.prot = (S.prot0 || 0) + 1; if (d.slug === 'endure') S.endure = true; else S.protect = true;
      return ok(`${N} se preparou.`, `${N} braced itself.`, `${N} se preparó.`);
    }
    case 'rain-dance': return weather('rain', 'Começou a chover!', 'It started to rain!', '¡Empezó a llover!');
    case 'sunny-day': return weather('sun', 'O sol ficou forte!', 'The sunlight turned harsh!', '¡El sol pega fuerte!');
    case 'sandstorm': return weather('sand', 'Uma tempestade de areia começou!', 'A sandstorm kicked up!', '¡Se desató una tormenta de arena!');
    case 'reflect': return screen('reflect', 'Uma barreira corta o dano físico.', 'A barrier cuts physical damage.', 'Una barrera reduce el daño físico.');
    case 'light-screen': return screen('lscreen', 'Uma barreira corta o dano especial.', 'A barrier cuts special damage.', 'Una barrera reduce el daño especial.');
    case 'safeguard': return screen('safeguard', 'O time está protegido contra status.', 'The team is guarded from status.', 'El equipo está protegido de estados.');
    case 'mist': return screen('mist', 'A bruma protege os atributos.', 'Mist shrouds the team.', 'La neblina protege al equipo.');
    case 'haze': [S, F].forEach(x => { for (const k in x.st) x.st[k] = 0; }); plate('me'); plate('foe'); return ok('Todos os atributos voltaram ao normal.', 'All stat changes were reset.', 'Todos los cambios se eliminaron.');
    case 'spikes': if (B.f[v].spikes >= 3) return nothing(); B.f[v].spikes++; return ok('Espinhos cobrem o lado adversário!', 'Spikes cover the foe\'s side!', '¡Púas en el campo rival!');
    case 'focus-energy': if (S.focus) return nothing(); S.focus = true; return ok(`${N} está concentrado para um crítico.`, `${N} is getting pumped!`, `${N} se concentra.`);
    case 'whirlwind': case 'roar':
      if (S.trapped || F.ingrain) return nothing();
      if (B.wild) { await ok(`${O} foi para longe!`, `${O} was blown away!`, `¡${O} salió volando!`); return endBattle('run'); }
      if (v === 'foe') { const l = B.trainer.team.filter(x => x.hp > 0 && x !== B.foe); if (!l.length) return nothing(); B.foe = pick(l); B.s.foe = newSide(); await sendOut('foe', t('trainerSent', bi(B.trainer.name), logMon(B.foe))); return onEntry('foe'); }
      { const l = G.party.map((x, i) => i).filter(i => i !== B.me && G.party[i].hp > 0 && !G.party[i].dead); if (!l.length) return nothing(); return switchTo(pick(l)); }
    case 'teleport': if (!B.wild || S.trap || F.mean) return nothing(); await ok(`${N} se teleportou para longe!`, `${N} teleported away!`, `¡${N} se teletransportó!`); return endBattle('run');
    case 'baton-pass': {
      if (u !== 'me') return nothing(); const l = G.party.some((x, i) => i !== B.me && x.hp > 0 && !x.dead); if (!l) return nothing(); const i = await choosePartner(); return switchTo(i, { st: { ...S.st }, sub: S.sub, seed: S.seed, conf: S.conf });
    }
    case 'metronome': { const x = pick(MV.filter(q => !['metronome', 'struggle', 'mimic', 'transform', 'counter', 'mirror-coat', 'sleep-talk', 'protect', 'detect', 'endure', 'baton-pass'].includes(q.slug) && !CHARGE[q.slug])); await ok(`Saiu ${logMove(x)}!`, `It became ${logMove(x)}!`, `¡Salió ${logMove(x)}!`); return perform(u, v, x); }
    case 'mirror-move': { const x = F.last && MV[MVI[F.last]]; if (!x || CHARGE[x.slug] || x.slug === 'mirror-move') return nothing(); return perform(u, v, x); }
    case 'sleep-talk': { if (m.status !== 'slp') return nothing(); const l = movesOf(u).map(x => MV[x.i]).filter(x => x.slug !== 'sleep-talk' && !CHARGE[x.slug]); return l.length ? perform(u, v, pick(l)) : nothing(); }
    case 'rest': if (m.hp === m.max || !canSleep(u)) return nothing(); m.status = 'slp'; m.slp = 3; heal(u, m.max); plate(u); return ok(`${N} dormiu e recuperou tudo.`, `${N} slept and became healthy.`, `${N} durmió y recuperó todo.`);
    case 'refresh': if (!m.status || m.status === 'slp' || m.status === 'frz') return nothing(); m.status = null; plate(u); return say(t('cured', N));
    case 'aromatherapy': (u === 'me' ? G.party : B.trainer ? B.trainer.team : [m]).forEach(x => { x.status = null; x.slp = 0; }); plate(u); return ok('O aroma curou o time.', 'The scent healed the team.', 'El aroma curó al equipo.');
    case 'swallow': if (!S.stock) return nothing(); heal(u, m.max * [0, .25, .5, 1][S.stock]); S.stock = 0; return say(t('healedUp', N, ''));
    case 'stockpile': if (S.stock >= 3) return nothing(); S.stock++; return ok(`${N} estocou ${S.stock}!`, `${N} stockpiled ${S.stock}!`, `¡${N} reservó ${S.stock}!`);
    case 'belly-drum': if (m.hp <= m.max / 2 || S.st.atk >= 6) return nothing(); hurt(u, m.max / 2); S.st.atk = 6; plate(u); return ok(`${N} trocou HP por Ataque máximo!`, `${N} cut its HP and maxed its Attack!`, `¡${N} cambió PS por Ataque máximo!`);
    case 'curse':
      if (typesOf(u).includes('ghost')) { if (F.curse) return nothing(); hurt(u, m.max / 2); F.curse = true; return ok(`${N} amaldiçoou ${O}!`, `${N} laid a curse on ${O}!`, `¡${N} maldijo a ${O}!`); }
      return boost(u, [['spe', -1], ['atk', 1], ['def', 1]], u);
    case 'memento': await boost(v, [['atk', -2], ['spa', -2]], u); hurt(u, m.hp); return;
    case 'destiny-bond': S.destiny = true; return ok(`${N} quer levar o adversário junto.`, `${N} is trying to take its foe with it.`, `${N} quiere llevarse al rival.`);
    case 'spite': { const x = F.lastI >= 0 && movesOf(v).find(q => q.i === F.lastI); if (!x || !x.pp) return nothing(); x.pp = Math.max(0, x.pp - 4); return ok(`${mvName(MV[x.i])} perdeu PP.`, `${mvName(MV[x.i])} lost PP.`, `${mvName(MV[x.i])} perdió PP.`); }
    case 'disable': if (!(F.lastI >= 0) || F.disN) return nothing(); F.dis = F.lastI; F.disN = 4; return ok(`${mvName(MV[F.dis])} foi desativado!`, `${mvName(MV[F.dis])} was disabled!`, `¡${mvName(MV[F.dis])} fue anulado!`);
    case 'encore': { const i = movesOf(v).findIndex(q => q.i === F.lastI && q.pp > 0); if (i < 0 || F.encN) return nothing(); F.enc = i; F.encN = 3; return ok(`${O} pediu bis!`, `${O} got an encore!`, `¡${O} repite!`); }
    case 'mean-look': case 'block': F.mean = true; return ok(`${O} não pode mais fugir!`, `${O} can no longer escape!`, `¡${O} ya no puede huir!`);
    case 'mind-reader': case 'lock-on': S.aim = true; return ok(`${N} mirou em ${O}.`, `${N} took aim at ${O}.`, `${N} apuntó a ${O}.`);
    case 'foresight': case 'odor-sleuth': F.sighted = true; return ok(`${O} foi identificado!`, `${O} was identified!`, `¡${O} fue identificado!`);
    case 'psych-up': S.st = { ...F.st }; plate(u); return ok(`${N} copiou os atributos de ${O}.`, `${N} copied ${O}'s stat changes.`, `${N} copió los cambios de ${O}.`);
    case 'substitute': { const c = Math.floor(m.max / 4); if (S.sub || m.hp <= c) return nothing(); hurt(u, c); S.sub = c; $(u + 'Wrap').classList.add('subbed'); return ok(`${N} criou um substituto!`, `${N} made a substitute!`, `¡${N} creó un sustituto!`); }
    case 'transform': if (F.moves) return nothing(); S.types = typesOf(v).slice(); S.stats = {}; ['atk', 'def', 'spa', 'spd', 'spe'].forEach(k => S.stats[k] = foe[k]); S.st = { ...F.st }; S.moves = foe.moves.map(x => ({ i: x.i, pp: 5, max: 5 })); S.look = foe.id; drawMon(u); plate(u); return ok(`${N} se transformou em ${O}!`, `${N} transformed into ${O}!`, `¡${N} se transformó en ${O}!`);
    case 'mimic': { const x = F.lastI >= 0 && MV[F.lastI]; if (!x || movesOf(u).some(q => q.i === x.i)) return nothing(); S.moves = movesOf(u).map(q => MV[q.i].slug === 'mimic' ? { i: x.i, pp: 5, max: 5 } : q); return ok(`${N} aprendeu ${logMove(x)} por enquanto!`, `${N} learned ${logMove(x)} for now!`, `¡${N} aprendió ${logMove(x)} por ahora!`); }
    case 'conversion': S.types = [MV[movesOf(u)[0].i].t]; return ok(`${N} virou do tipo ${TP(S.types[0])}!`, `${N} became ${TP(S.types[0])} type!`, `¡${N} ahora es de tipo ${TP(S.types[0])}!`);
    case 'conversion-2': { const x = F.last && MV[MVI[F.last]]; if (!x) return nothing(); S.types = [pick(ALLT.filter(q => (TCHART[x.t][q] === undefined ? 1 : TCHART[x.t][q]) < 1).concat(TCHART[x.t] ? [] : ['normal'])) || 'normal']; return ok(`${N} virou do tipo ${TP(S.types[0])}!`, `${N} became ${TP(S.types[0])} type!`, `¡${N} ahora es de tipo ${TP(S.types[0])}!`); }
    case 'water-sport': case 'mud-sport': (B.sport = B.sport || {})[d.slug === 'water-sport' ? 'fire' : 'electric'] = 1; return d.slug === 'water-sport' ? ok('Golpes de Fogo ficaram mais fracos.', 'Fire moves were weakened.', 'Los ataques de Fuego se debilitaron.') : ok('Golpes Elétricos ficaram mais fracos.', 'Electric moves were weakened.', 'Los ataques Eléctricos se debilitaron.');
    case 'role-play': S.abil = abil(v); return ok(`${N} copiou ${abName(S.abil)}.`, `${N} copied ${abName(S.abil)}.`, `${N} copió ${abName(S.abil)}.`);
    case 'camouflage': S.types = [{ grass: 'grass', forest: 'grass', plant: 'grass', water: 'water', cave: 'rock', rock: 'rock', victory: 'rock', ground: 'ground', volcano: 'fire', electric: 'electric', ghost: 'ghost', psychic: 'psychic', poison: 'poison' }[LOC[G.loc].bg] || 'normal']; return ok(`${N} virou do tipo ${TP(S.types[0])}!`, `${N} became ${TP(S.types[0])} type!`, `¡${N} ahora es de tipo ${TP(S.types[0])}!`);
    case 'imprison': F.sealed = movesOf(u).map(x => x.i); return ok(`${N} selou os golpes em comum.`, `${N} sealed shared moves.`, `${N} selló los movimientos en común.`);
    case 'grudge': S.grudge = true; return ok(`${N} quer guardar rancor.`, `${N} wants to bear a grudge.`, `${N} quiere guardar rencor.`);
    case 'splash': return ok('Nada acontece. Foi um belo pulo.', 'Nothing happens. It was a nice hop, though.', 'No pasa nada. Fue un buen salto.');
  }
  if (d.slug === 'charge') S.charged = true; if (d.slug === 'minimize') S.mini = true;
  let did = false;
  if (d.heal) { if (m.hp === m.max) return nothing(); const k = /synthesis|moonlight/.test(d.slug) ? (wx('sun') ? 66 : B.wx ? 25 : 50) : d.heal; const n = heal(u, m.max * k / 100); await say(t('healedUp', N, n)); did = true; }
  if (d.st) { await boost(d.st.self ? u : v, d.st.s, u); did = true; }
  if (d.ail) { await ailment(u, v, d); did = true; }
  if (!did) await nothing();
}
const canSleep = u => abil(u) !== 'insomnia' && abil(u) !== 'vital_spirit';

/* ---------- turno ---------- */
const usable = u => movesOf(u).map((x, i) => i).filter(i => movesOf(u)[i].pp > 0 && !(B.s[u].disN && B.s[u].dis === movesOf(u)[i].i) && !(B.s[u].sealed && B.s[u].sealed.includes(movesOf(u)[i].i)));
/* turno obrigatório: recarga, carga, golpe travado ou bis */
function forced(u) { const S = B.s[u]; if (S.recharge) return 0; if (S.charge !== null && S.charge !== undefined) return S.charge; if (S.lockN && S.last) { const i = movesOf(u).findIndex(x => MV[x.i].slug === S.last); if (i >= 0) return i; } if (S.encN && movesOf(u)[S.enc] && movesOf(u)[S.enc].pp > 0) return S.enc; return null; }
function speedOf(u) { let s = statOf(u, 'spe') * stageMul(B.s[u].st.spe); if (mon(u).status === 'par') s /= 4; if (abil(u) === 'swift_swim' && wx('rain') || abil(u) === 'chlorophyll' && wx('sun')) s *= 2; return s; }
function aiPick() {
  const f = forced('foe'); if (f !== null) return f;
  const l = usable('foe'); if (!l.length) return -1;
  const foe = B.foe, me = cur(), S = B.s.foe, F = B.s.me, smart = !B.trainer ? .35 : B.trainer.boss ? 1 : { easy: .5, normal: .8, hard: 1 }[diffOf()];
  if (Math.random() > smart) return pick(l);
  const sc = l.map(i => {
    const d = MV[movesOf('foe')[i].i]; let s;
    if (d.c !== 's') {
      const r = fixed('foe', 'me', d) || calc('foe', 'me', d, true); s = r.fail || typeMul(d, 'me') === 0 ? 0 : Math.min(1.15, r.dmg / me.hp) * 100 * (d.a ? d.a / 100 : 1);
      if (r.dmg >= me.hp && d.pr) s += 30; if (CHARGE[d.slug] || d.slug === 'hyper-beam') s *= .6; if (/explosion|self-destruct/.test(d.slug)) s *= foe.hp < foe.max * .35 ? .9 : .15; if (d.slug === 'dream-eater' && me.status !== 'slp' || d.slug === 'snore') s = 0;
    } else {
      s = 6; const a = d.ail && d.ail[0];
      if (a && ['slp', 'par', 'psn', 'brn', 'frz'].includes(a)) s = canStatus('me', a) && !F.sub ? (a === 'slp' ? 55 : 38) : 0; else if (a === 'cnf') s = F.conf ? 0 : 30; else if (a === 'seed') s = F.seed || typesOf('me').includes('grass') ? 0 : 34;
      else if (d.heal || d.slug === 'rest') s = foe.hp < foe.max * .45 ? 60 : 0;
      else if (d.st) { const k = d.st.s[0], S2 = d.st.self ? S : F; s = Math.abs(S2.st[k[0]]) >= 2 ? 3 : foe.hp > foe.max * .6 ? 24 : 5; }
      else if (['reflect', 'light-screen', 'safeguard', 'mist'].includes(d.slug)) s = B.f.foe[d.slug === 'light-screen' ? 'lscreen' : d.slug] ? 0 : 16; else if (/splash|teleport/.test(d.slug)) s = 1; else if (d.slug === 'transform') s = S.moves ? 0 : 90;
    }
    return { i, s: s * (.85 + Math.random() * .3) };
  }).sort((a, b) => b.s - a.s);
  return sc[0].i;
}
async function turn(a) {
  if (B.busy || B.over) return;
  B.busy = true; menuLock(); $('ovl').classList.remove('on');
  const meMon = cur(), foeMon = B.foe, fi = aiPick(), prio = (u, i) => { const x = movesOf(u)[i]; return x ? MV[x.i].pr || 0 : 0; };
  B.s.me.hitBy = B.s.foe.hitBy = null; B.s.me.flinch = B.s.foe.flinch = false; B.s.me.protect = B.s.foe.protect = B.s.me.endure = B.s.foe.endure = false; B.turn++;
  const foeAct = async () => {
    if (B.potions > 0 && foeMon.hp < foeMon.max * .3 && forced('foe') === null) { B.potions--; const n = heal('foe', Math.max(60, foeMon.max * .5)); if (diffOf() === 'hard') { foeMon.status = null; plate('foe'); } return say(L(`${bi(B.trainer.name)} usou uma poção! (+${n})`, `${bi(B.trainer.name)} used a potion! (+${n})`, `¡${bi(B.trainer.name)} usó una poción! (+${n})`)); }
    await act('foe', fi);
  };
  let list; B.fresh = false;
  if (a.type === 'move') {
    const pm = prio('me', a.i), pf = prio('foe', fi), sm = speedOf('me'), sf = speedOf('foe'), first = pm !== pf ? pm > pf : sm !== sf ? sm > sf : Math.random() < .5;
    const mineAct = ['me', meMon, () => act('me', a.i)], theirs = ['foe', foeMon, foeAct]; list = first ? [mineAct, theirs] : [theirs, mineAct];
  } else {
    if (a.type === 'switch') { await say(t('comeBack', logMon(cur())), 350); await switchTo(a.i); }
    if (a.type === 'item') { await say(a.msg); plate('me'); }
    if (a.type === 'ball' && await throwBall(a.k)) return;
    if (a.type === 'run' && await tryEscape()) return;
    if (await settle()) return; list = [['foe', B.foe, foeAct]];
  }
  for (const [u, who, fn] of list) {
    if (B.over) return;
    if (mon(u) !== who || who.hp <= 0) continue;      // foi trocado ou caiu antes de agir
    await fn(); if (B.over || await settle()) return;
  }
  if (B.fresh) B.fresh = false;                       // alguém acabou de entrar: não sofre o fim deste turno
  else { await endOfTurn(); if (B.over || await settle()) return; B.fresh = false; }
  ['me', 'foe'].forEach(u => { B.s[u].turns++; if (!B.s[u].protect && !B.s[u].endure) B.s[u].prot = 0; });
  B.busy = false;
  const f = forced('me'); if (f !== null) { await sleep(150); return turn({ type: 'move', i: f }); }
  a.type === 'move' ? menuMoves() : menuMain();
}
async function endOfTurn() {
  if (B.wx) { if (--B.wx.n <= 0) { B.wx = null; delete $('field').dataset.wx; await say(L('O tempo voltou ao normal.', 'The weather cleared.', 'El clima volvió a la normalidad.'), 420); } else if (wx('sand')) for (const u of ['me', 'foe']) if (mon(u).hp > 0 && !typesOf(u).some(x => ['rock', 'ground', 'steel'].includes(x)) && abil(u) !== 'sand_veil') { hurt(u, Math.max(1, mon(u).max / 16)); await say(L(`A areia castiga ${logMon(mon(u))}.`, `${logMon(mon(u))} is buffeted by sand.`, `La arena azota a ${logMon(mon(u))}.`), 380); } }
  for (const u of speedOf('me') >= speedOf('foe') ? ['me', 'foe'] : ['foe', 'me']) {
    const m = mon(u), S = B.s[u], v = other(u), N = logMon(m), f = B.f[u];
    ['reflect', 'lscreen', 'safeguard', 'mist'].forEach(k => { if (f[k]) f[k]--; });
    if (S.disN) S.disN--; if (S.encN) S.encN--;
    if (m.hp <= 0) continue;
    if (S.ingrain && m.hp < m.max) heal(u, m.max / 16);
    if (S.seed && mon(v).hp > 0) { const n = hurt(u, Math.max(1, m.max / 8)); heal(v, n); await say(L(`As sementes sugam ${N}.`, `${N}'s health is sapped by seeds.`, `Las drenadoras absorben a ${N}.`), 420); if (m.hp <= 0) continue; }
    if (m.status === 'psn' || m.status === 'brn') {
      const k = m.status === 'psn' && S.toxic ? m.max * S.toxic++ / 16 : m.max / 8; FX.show(m.status === 'psn' ? 'gas' : 'ember', u === 'me', m.status === 'psn' ? 'poison' : 'fire'); hurt(u, Math.max(1, k));
      await say(t('hurtBy', N, m.status === 'psn' ? t('poisonW') : t('burnW')), 420); if (m.hp <= 0) continue;
    }
    if (S.trap) { S.trap--; if (S.trap) { hurt(u, Math.max(1, m.max / 16)); await say(L(`${S.trapN} machuca ${N}.`, `${N} is hurt by ${S.trapN}.`, `${S.trapN} hiere a ${N}.`), 380); if (m.hp <= 0) continue; } }
    if (S.nightmare && m.status === 'slp') { hurt(u, m.max / 4); await say(L(`O pesadelo consome ${N}.`, `${N} is locked in a nightmare.`, `La pesadilla consume a ${N}.`), 380); if (m.hp <= 0) continue; }
    if (S.curse) { hurt(u, m.max / 4); await say(L(`A maldição fere ${N}.`, `${N} is hurt by the curse.`, `La maldición hiere a ${N}.`), 380); if (m.hp <= 0) continue; }
    if (S.yawn && --S.yawn === 0) await giveStatus(u, 'slp');
    if (S.perish && --S.perish === 0) { hurt(u, m.hp); await say(L(`A canção levou ${N}.`, `${N}'s perish count fell to 0.`, `El canto alcanzó a ${N}.`)); continue; }
    if (abil(u) === 'shed_skin' && m.status && Math.random() < .33) { m.status = null; m.slp = 0; plate(u); await say(t('cured', N), 420); }
  }
}

/* ---------- quedas ---------- */
/* resolve desmaios dos dois lados. Devolve true se a batalha acabou. */
async function settle() {
  if (B.over) return true;
  const foeDown = B.foe.hp <= 0, meDown = cur().hp <= 0;
  if (!foeDown && !meDown) return false;
  if (foeDown) {
    await dropMon('foe'); if (!meDown || G.party.some(m => m.hp > 0)) await gainExp(B.foe);
  }
  if (meDown) {
    await dropMon('me'); const m = cur(); m.friend = Math.max(0, m.friend - 3); m.status = null; m.slp = 0;
    if (G.rules.nuzlocke) { m.dead = true; await say(t('nuzDead', logMon(m))); }
  }
  const nextFoe = foeDown && B.trainer ? B.trainer.team.find(x => x.hp > 0) : null, alive = G.party.some(m => m.hp > 0 && !m.dead);
  if (foeDown && !nextFoe) { if (alive || !meDown) { await win(); return true; } }
  if (!alive) { await blackout(); return true; }
  if (nextFoe) {
    B.foe = nextFoe; B.s.foe = newSide(); B.s.me.trap = 0; B.s.me.mean = false; B.known = !!G.caught[nextFoe.id]; B.wasSeen = !!G.seen[nextFoe.id]; G.seen[nextFoe.id] = 1; B.part = new Set(meDown ? [] : [cur()]);
    await sendOut('foe', t('trainerSent', bi(B.trainer.name), logMon(nextFoe)));
  }
  if (meDown) { const i = await choosePartner(); await switchTo(i); }
  if (nextFoe) await onEntry('foe');
  if (B.foe.hp <= 0 || cur().hp <= 0) return settle();
  B.fresh = true; return false;
}
async function dropMon(u) { const im = $(u + 'Img'); $(u + 'Wrap').classList.remove('subbed'); im.classList.remove('entry'); im.classList.add('faint'); Snd.play('faint'); await sleep(420); await say(t('fainted', logMon(mon(u)))); im.style.visibility = 'hidden'; }
function choosePartner() { return new Promise(ok => { B.pick = i => { B.pick = null; $('ovl').classList.remove('on'); ok(i); }; openParty(true, true); }); }

/* ---------- experiência ---------- */
/* a jornada tem bem menos treinadores que um cartucho, então cada batalha vale mais */
const XP_K = { easy: 3.2, normal: 2.6, hard: 2.2 };
const GYM_CAPS = { boulder: 15, cascade: 21, thunder: 26, rainbow: 32, soul: 43, marsh: 45, volcano: 48, earth: 51 };
/* limite = nível do próximo líder que ainda falta, na ordem da jornada */
function levelCap() {
  const d = diffOf(); if (d === 'easy' || G.badges.includes('champion')) return 100;
  const nx = ['boulder', 'cascade', 'thunder', 'rainbow', 'soul', 'marsh', 'volcano', 'earth'].find(b => !G.badges.includes(b));
  return (nx ? GYM_CAPS[nx] : 66) + (d === 'normal' ? 5 : 2);      // no difícil os líderes têm +2 níveis, e o limite acompanha
}
async function gainExp(foe) {
  const raw = Math.max(1, Math.floor(GD_EXP[foe.id - 1] * foe.lv / 7 * (B.trainer ? 1.5 : 1) * XP_K[diffOf()])), cap = levelCap(), share = G.rules.xpShare ? (OPT.expAll ? .5 : 0) : diffOf() === 'normal' ? .25 : 0;
  const alive = G.party.filter(m => m.hp > 0 && !m.dead), part = alive.filter(m => B.part.has(m)), rest = share ? alive.filter(m => !B.part.has(m)) : [];
  const each = Math.max(1, Math.floor(raw / Math.max(1, Math.min(2, part.length)))), half = Math.max(1, Math.floor(raw * share));
  for (const m of [...part, ...rest]) {
    gainEV(m, foe); if (m.lv >= 100) continue;
    /* quem está atrás do adversário aprende mais rápido: facilita trocar de time */
    let xp = Math.floor((part.includes(m) ? each : half) * clamp(1 + (foe.lv - m.lv) * .06, .5, 1.9));
    if (m.lv >= cap) { m.exp = Math.max(m.exp, Math.min(m.exp + xp, need(m.id, m.lv + 1) - 1)); if (!B.capMsg.has(m)) { B.capMsg.add(m); if (part.includes(m)) await say(t('levelCapMsg', logMon(m), cap)); } continue; }
    if (part.includes(m)) await say(t('gotExp', logMon(m), xp), 460);
    m.exp += xp;
    while (m.lv < cap && m.lv < 100 && m.exp >= need(m.id, m.lv + 1)) await levelUp(m);
    if (m.lv >= cap && m.lv < 100) m.exp = Math.min(m.exp, need(m.id, m.lv + 1) - 1);
    if (m === cur()) { plate('me'); await sleep(200); }
  }
  if (rest.length) await say(L('O resto do time também ganhou experiência.', 'The rest of the team gained experience too.', 'El resto del equipo también ganó experiencia.'), 420);
}
async function levelUp(m) {
  if (m === cur()) { const b = $('plateMe').querySelector('.exp i'); if (b) b.style.width = '100%'; await sleep(220); }
  m.lv++; recalc(m, false); m.friend = Math.min(255, m.friend + 3); Snd.play('level');
  if (m === cur()) { plate('me'); FX.show('up', true, 'electric'); }
  await say(t('levelUp', logMon(m), m.lv), 520);
  for (const nw of learnset(m.id).filter(x => x.lv === m.lv)) await learnMove(m, nw);
  const ev = DEX[m.id - 1].evo; if (ev && m.lv >= ev.lv && !B.evos.includes(m)) B.evos.push(m);
}
async function learnMove(m, nw) {
  if (m.moves.some(x => x.i === nw.i)) return;
  const tell = B && !B.over ? s => say(s) : async s => notify(s);
  if (m.moves.length < 4) { m.moves.push({ i: nw.i, pp: ppOf(nw), max: ppOf(nw) }); return tell(t('learned', logMon(m), logMove(nw))); }
  const j = await pickForget(m, nw);
  if (j < 0) return tell(t('moveNotLearned', logMon(m), mvName(nw)));
  const old = mvName(MV[m.moves[j].i]); m.moves[j] = { i: nw.i, pp: ppOf(nw), max: ppOf(nw) }; return tell(t('forgot', logMon(m), old, mvName(nw)));
}
async function evolveTo(m, id) {
  const old = monName(m), scr = $('evoScreen'), im = $('evoSprite'), tx = $('evoText'), bt = $('evoContinueBtn'), from = m.id, src = i => { im.onerror = () => { im.onerror = null; im.src = iconStatic(i, m.shiny); }; im.src = sprite({ id: i, shiny: m.shiny }); };
  bt.style.display = 'none'; scr.classList.add('on'); Scene.draw($('evoBg'), 'league', 215, 400, { seed: 3 }); src(from); im.className = ''; tx.textContent = t('evolving', old); await pause(900);
  im.className = 'morph'; for (let i = 0; i < 9; i++) { src(i % 2 ? from : id); await sleep(330 - i * 28); }
  src(id); im.className = 'reveal'; Snd.play('evolve'); m.id = id; m.ability = abilityFor(id); recalc(m, false); if (!G.caught[id]) G.money += BOUNTY; register(id); Snd.cry(id);
  tx.textContent = t('evolved', old, dexName(id)); bt.textContent = t('continue2'); bt.style.display = '';
  await new Promise(r => { bt.onclick = r; }); scr.classList.remove('on');
  for (const nw of learnset(id).filter(x => x.lv === m.lv)) await learnMove(m, nw);
}

/* ---------- captura ---------- */
const BOUNTY = 300;   // o professor paga por espécie nova, então completar a Pokédex sustenta a viagem
async function throwBall(k) {
  if (--G.bag[k] <= 0) delete G.bag[k];
  const it = ITEMS[k], foe = B.foe, fx = $('ballFx'), im = $('foeImg'), rate = GD_CATCH[foe.id - 1];
  await say(t('threwBall', bi(it.n)), 250); fx.onerror = () => { fx.onerror = null; fx.src = ITSP + 'poke-ball.png'; }; fx.src = ITSP + it.sprite + '.png'; fx.className = 'throw'; Snd.play('ball');
  await sleep(560); im.classList.remove('entry', 'slide-l'); im.classList.add('absorb'); Snd.play('pop'); FX.show('spin', false, 'normal'); await sleep(320); im.style.visibility = 'hidden'; fx.className = 'throw land'; await sleep(260);
  /* insistir compensa: cada bola que falha deixa a próxima melhor; nos lendários isso vale entre batalhas */
  const T = G.tries = G.tries || {}, tried = B.legend ? T[foe.id] || 0 : B.tried || 0; B.tried = tried + 1; if (B.legend) T[foe.id] = tried + 1;
  let a = (3 * foe.max - 2 * foe.hp) * rate * it.mult / (3 * foe.max) * (foe.status === 'slp' || foe.status === 'frz' ? 2 : foe.status ? 1.5 : 1) * (diffOf() === 'easy' ? 1.6 : 1) * (1 + tried * (B.legend ? .12 : .2)), n = 0;
  if (a >= 255) n = 4; else { const b = 1048560 / Math.sqrt(Math.sqrt(16711680 / a)); while (n < 4 && rnd(0, 65535) < b) n++; }
  for (let i = 0; i < Math.min(3, n + (n < 3 ? 1 : 0)); i++) { fx.className = 'throw land'; void fx.offsetWidth; fx.className = 'throw land wob'; Snd.play('shake'); await sleep(430); if (i >= n) break; }
  if (n >= 4) {
    fx.className = 'throw land got'; Snd.play('caught'); FX.sparkle(false); await say(t('gotcha', logMon(foe)), 900);
    const isNew = !G.caught[foe.id]; foe.exp = need(foe.id, foe.lv); foe.moves.forEach(x => x.pp = Math.max(x.pp, 1));
    const where = addMon(foe); await say(where === 'party' ? t('joinedTeam', logMon(foe)) : t('toBoxMsg', logMon(foe)));
    if (isNew) { G.money += BOUNTY; await say(L(`Registro novo na Pokédex! ${dexCount()}/151. O professor enviou ¥${BOUNTY}.`, `New Pokédex entry! ${dexCount()}/151. The professor sent ¥${BOUNTY}.`, `¡Nuevo registro! ${dexCount()}/151. El profesor envió ¥${BOUNTY}.`), 900); }
    fx.className = ''; await endBattle('caught'); return true;
  }
  fx.className = ''; im.style.visibility = 'visible'; im.classList.remove('absorb'); im.classList.add('entry'); Snd.play('pop');
  await say(n === 0 ? t('escaped0') : n < 3 ? t('escaped1') : t('escaped2')); return false;
}
async function tryEscape() {
  const S = B.s.me; B.runs++;
  if (abil('me') !== 'run_away' && (S.trap || S.mean)) { await say(t('cantRun')); return false; }
  if (abil('me') === 'run_away' || speedOf('me') >= speedOf('foe') || Math.random() < speedOf('me') / speedOf('foe') * .5 + B.runs * .2) { await say(t('ranAway')); await endBattle('run'); return true; }
  await say(t('cantRun')); return false;
}

/* ---------- fim ---------- */
async function win() {
  B.over = true;
  if (B.trainer) {
    Snd.play('caught'); await say(t('defeated', bi(B.trainer.name)));
    if (B.trainer.lose) await say('"' + bi(B.trainer.lose) + '"', 1000);
    const cash = (B.trainer.money || 0) + B.pay; if (cash) { G.money += cash; await say(t('prize', cash)); }
    if (B.badge && !G.badges.includes(B.badge)) {
      G.badges.push(B.badge); Snd.play('badge'); await say(t('gotBadge', bi(BADGE[B.badge])), 1300);
      for (const tm of BADGE_TM[B.badge] || []) { G.bag[tm] = 1; await say(L(`Recebeu a ${bi(ITEMS[tm].n)}! TMs não se gastam.`, `Got ${bi(ITEMS[tm].n)}! TMs never run out.`, `¡Recibiste ${bi(ITEMS[tm].n)}! Las MT no se gastan.`), 1000); }
      if (B.badge === 'champion') { try { localStorage.setItem('kanto_master_unlocked', '1'); } catch (e) { } }
    }
  } else if (B.pay) { G.money += B.pay; await say(t('prize', B.pay)); }
  G.wins++; await endBattle('win');
}
async function endBattle(kind) {
  B.over = true; Snd.music(null); delete $('field').dataset.wx;
  if (kind !== 'run') G.party.forEach(m => { if (m.hp > 0) m.friend = Math.min(255, m.friend + 1); });
  if (kind !== 'run' && cur() && G.party.some(m => m.ability === 'pickup' && m.hp > 0) && Math.random() < .1) { const k = pick(['potion', 'super', 'great', 'cure']); G.bag[k] = (G.bag[k] || 0) + 1; await say(L(`Pickup encontrou: ${bi(ITEMS[k].n)}!`, `Pickup found: ${bi(ITEMS[k].n)}!`, `Recogida encontró: ${bi(ITEMS[k].n)}!`)); }
  /* lendário: fugir ou vencer não perde a chance, ele fica na área até ser capturado */
  const forward = !B.training && B.kind !== 'first' && (kind === 'win' || kind === 'caught' || kind === 'run' && B.legend);
  if (forward) { const l = LOC[G.loc]; G.node = Math.min(l.ev.length, G.node + 1); G.nodeAt[G.loc] = G.node; }
  autosave();
  if (kind === 'win' || kind === 'caught') for (const m of B.evos) { const ev = DEX[m.id - 1].evo; if (ev && m.lv >= ev.lv && !m.dead) await evolveTo(m, ev.to); }
  autosave();
  const l = LOC[G.loc], fin = G.node >= l.ev.length, title = kind === 'caught' ? t('captureT') : kind === 'run' ? t('ranT') : t('victory');
  const sub = B.kind === 'first' ? L('A jornada começa agora.', 'The journey starts now.', 'El viaje empieza ahora.') : B.training ? t('trainDone') : B.legend && kind !== 'caught' ? L(`${dexName(B.foe.id)} continua por aqui. Volte quando quiser tentar de novo.`, `${dexName(B.foe.id)} is still around. Come back to try again.`, `${dexName(B.foe.id)} sigue por aquí. Vuelve cuando quieras.`) : fin && forward ? L(`${bi(l.n)}: concluído.`, `${bi(l.n)}: complete.`, `${bi(l.n)}: completado.`) : t('keepGoing');
  endScreen(title, sub, { fin });
}
async function blackout() {
  B.over = true; Snd.music(null); delete $('field').dataset.wx; await say(t('blackout'), 1000);
  if (B.kind === 'first') { healTeam(); autosave(); return endScreen(`${getRivalName()}: ${L('Ganhei! Mas foi por pouco. Não conta para o vovô.', 'I won! Barely, though. Do not tell Gramps.', '¡Gané! Por poco. No se lo digas al abuelo.')}`, L('A jornada começa agora.', 'The journey starts now.', 'El viaje empieza ahora.'), { lost: true }); }
  const lost = Math.floor(G.money * .1); G.money -= lost;
  if (G.party.every(m => m.dead)) {
    const live = G.box.filter(m => !m.dead).slice(0, 6);
    if (live.length) { G.box = G.box.filter(m => !live.includes(m)).concat(G.party); G.party = live; }
    else { G.rules.nuzlocke = false; [...G.party, ...G.box].forEach(m => { m.dead = false; }); await say(L('O desafio Nuzlocke termina aqui. A jornada continua em modo normal.', 'The Nuzlocke challenge ends here. The journey goes on in normal mode.', 'El reto Nuzlocke termina aquí. El viaje sigue en modo normal.'), 1400); }
  }
  healTeam(); if (lost) await say(t('lostMoney', lost));
  leaveCurrentLoc(); G.loc = LOC[G.lastCenter].noheal ? 0 : G.lastCenter; G.node = G.nodeAt[G.loc] || 0; autosave(); endScreen(t('whiteout'), t('whiteoutSub'), { lost: true });
}
function endScreen(title, sub, o = {}) {
  $('menu').innerHTML = ''; const el = $('toast'), b = (c, k, tx) => `<button class="btn ${c}" onclick="closeEnd('${k}')">${tx}</button>`;
  const nx = LOC[G.loc].ev[G.node], heals = !LOC[G.loc].noheal, hurtTeam = G.party.some(m => m.hp < m.max * .6);
  let bt = '';
  if (o.lost || o.fin && !B.training) bt = b('red', 'map', t('continue2'));
  else if (B.training) bt = b('red', 'train', L('Treinar de novo', 'Train again', 'Entrenar otra vez')) + (heals && hurtTeam ? b('gold', 'healtrain', L('Curar e treinar', 'Heal and train', 'Curar y entrenar')) : '') + b('dark', 'map', t('mapT'));
  else bt = (nx ? b('red', 'next', L('Seguir em frente', 'Keep going', 'Seguir adelante')) : '') + (heals && hurtTeam && nx ? b('gold', 'healnext', L('Curar e seguir', 'Heal and go on', 'Curar y seguir')) : '') + b('dark', 'map', t('mapT'));
  el.innerHTML = `<div class="end-t">${title}</div><p>${sub}</p><div class="end-b">${bt}</div>`; el.classList.add('on');
}
function closeEnd(k) {
  $('toast').classList.remove('on'); if (k.startsWith('heal')) { healTeam(); G.lastCenter = G.loc; Snd.play('heal'); autosave(); }
  if (k.endsWith('train')) return train(); renderMap(); if (k.endsWith('next')) advance();
}
