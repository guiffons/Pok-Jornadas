/* Interface: telas, painéis e o passo a passo da jornada */
/* As imagens vêm do repositório PokeAPI/sprites. Algumas redes bloqueiam o endereço principal,
   então há outros que servem os mesmos arquivos; o jogo usa o primeiro que responder. */
const Net = {
  hosts: [r => `https://raw.githubusercontent.com/PokeAPI/${r}/`, r => `https://raw.githack.com/PokeAPI/${r}/`, r => `https://cdn.jsdelivr.net/gh/PokeAPI/${r.replace('/', '@')}/`, r => `https://cdn.statically.io/gh/PokeAPI/${r}/`],
  ok: new Set(),
  base(k) { return this.hosts[k]('sprites/master'); },
  of(url) { return this.hosts.findIndex((_, k) => url.startsWith(this.base(k))); },
  use(k) {
    SP = this.base(k) + 'sprites/pokemon/'; ITSP = this.base(k) + 'sprites/items/'; BDSP = this.base(k) + 'sprites/badges/'; Snd.cries = this.hosts[k]('cries/main');
    document.querySelectorAll('img').forEach(im => { const j = this.of(im.src); if (j >= 0 && j !== k && !im.naturalWidth) { im.style.visibility = ''; im.src = this.base(k) + im.src.slice(this.base(j).length); } });
  },
  probe(k) {
    return new Promise((yes, no) => { const im = new Image(), end = v => { clearTimeout(tm); im.onload = im.onerror = null; if (v) { this.ok.add(k); yes(k); } else no(k); }, tm = setTimeout(() => end(false), 6000); im.onload = () => end(true); im.onerror = () => end(false); im.src = this.base(k) + 'sprites/pokemon/25.png'; });
  },
  start() {
    /* imagem que falha num endereço morto tenta o próximo; num endereço bom, segue o onerror dela (arquivo que não existe) */
    document.addEventListener('error', e => {
      const im = e.target; if (!im || im.tagName !== 'IMG') return; const k = this.of(im.src); if (k < 0 || this.ok.has(k)) return;
      const n = this.hosts.findIndex((_, j) => this.ok.has(j)); if (n >= 0) { e.stopPropagation(); im.src = this.base(n) + im.src.slice(this.base(k).length); }
    }, true);
    const first = this.probe(0); let late;
    const slow = new Promise(r => { late = setTimeout(r, 1500); }), rest = () => Promise.any([first, ...this.hosts.slice(1).map((_, i) => this.probe(i + 1))]);
    return Promise.race([first, slow.then(() => Promise.reject())]).catch(rest).then(k => { this.use(k); }, () => {
      notify(L('As imagens não carregaram: esta rede parece bloquear os endereços delas. O jogo funciona, mas sem os desenhos.', 'Images did not load: this network seems to block their addresses. The game works, but without the pictures.', 'Las imágenes no cargaron: esta red parece bloquear sus direcciones. El juego funciona, pero sin los dibujos.'), 9000);
    }).finally(() => clearTimeout(late));
  }
};
let SP = Net.base(0) + 'sprites/pokemon/', ITSP = Net.base(0) + 'sprites/items/', BDSP = Net.base(0) + 'sprites/badges/';
const TRSP = 'https://play.pokemonshowdown.com/sprites/trainers/';
const sprite = (m, back) => SP + 'versions/generation-v/black-white/animated/' + (back ? 'back/' : '') + (m.shiny ? 'shiny/' : '') + m.id + '.gif';
const spriteFb = (m, back) => SP + (back ? 'back/' : '') + (m.shiny ? 'shiny/' : '') + m.id + '.png';
const iconStatic = (id, shiny) => SP + (shiny ? 'shiny/' : '') + id + '.png';
const mimg = (m, cls = '', still) => `<img class="pk ${cls}" src="${still ? iconStatic(m.id, m.shiny) : sprite(m)}" onerror="this.onerror=null;this.src='${iconStatic(m.id, m.shiny)}'" alt="${still ? '' : dexName(m.id)}" loading="lazy">`;
const PLSP_FALLBACKS = { boy: ['red', 'red-gen3', 'ethan'].map(x => TRSP + x + '.png'), girl: ['leaf', 'leaf-gen3', 'may'].map(x => TRSP + x + '.png') };
function loadWithFallback(el, list, i = 0) { if (i >= list.length) { el.onerror = null; el.style.visibility = 'hidden'; return; } el.style.visibility = ''; el.onerror = () => loadWithFallback(el, list, i + 1); el.src = list[i]; }
/* nem todo nome de treinador existe no servidor de sprites: tenta os parecidos antes de desistir */
const TR_ALT = { rocket: 'rocketgrunt', rocketgrunt: 'rocket', cooltrainer: 'acetrainer', cooltrainerf: 'acetrainerf', couple: 'youngcouple', swimmer: 'swimmerm', bugcatcher: 'bugcatcher-gen4', supernerd: 'scientist', firebreather: 'burglar', channeler: 'hexmaniac' };
const trSrc = s => [s, TR_ALT[s], s + '-gen3'].filter(Boolean).map(x => TRSP + x + '.png');
const trImg = s => `<img class="tr" data-l="${trSrc(s).slice(1).join(' ')}" src="${trSrc(s)[0]}" onerror="const l=this.dataset.l.split(' '),n=l.shift();this.dataset.l=l.join(' ');n?this.src=n:this.remove()" alt="">`;
const hpColor = p => p > 50 ? 'var(--hp-hi)' : p > 20 ? 'var(--hp-mid)' : 'var(--hp-lo)';
const STPT = { psn: ['VEN', 'PSN', 'ENV'], brn: ['QMD', 'BRN', 'QMD'], par: ['PAR', 'PAR', 'PAR'], slp: ['SON', 'SLP', 'DOR'], frz: ['CNG', 'FRZ', 'CON'] };
const STCOL = { psn: '#8a4bab', brn: '#c9502a', par: '#a8801a', slp: '#656b80', frz: '#2f8ba3' };
const statusTag = s => `<span class="st" style="background:${STCOL[s]}">${STPT[s][LI()]}</span>`;
const tg = ty => `<span class="tag" style="background:${TINK[ty] || '#666'}">${TP(ty)}</span>`;
const LOCALE = () => ({ pt: 'pt-BR', en: 'en-US', es: 'es-ES' })[LANG];
const money = () => G.money.toLocaleString(LOCALE());
const NV = () => LANG === 'en' ? 'Lv' : 'Nv';
const statLbl = k => t('stat' + k[0].toUpperCase() + k.slice(1));
const bar = (pct, cls = '', col) => `<div class="bar ${cls}"><i style="width:${clamp(pct, 0, 100)}%${col ? ';background:' + col : ''}"></i></div>`;
const hpBar = m => bar(m.hp / m.max * 100, '', hpColor(m.hp / m.max * 100));
const shinyMk = m => m.shiny ? '<span class="shiny">★</span>' : '';

/* ---------- ícones em pixel (desenhados aqui, 11 por 11) ---------- */
const GLYPH = {
  ball: '...#####...|..#.....#..|.#.......#.|#.........#|####...####|#..#...#..#|####...####|#.........#|.#.......#.|..#.....#..|...#####...',
  bag: '....###....|...#...#...|..#######..|.#.......#.|#..#####..#|#..#...#..#|#..#####..#|#.........#|#.........#|#.........#|.#########.',
  dex: '#########..|#..##.#.##.|#..##.....#|#.........#|#.#####...#|#.#####...#|#.#####...#|#.........#|#.#...##..#|#.........#|###########',
  map: '.##...##...|#..#.#..#.#|#...#....##|#...#....#.|#.#.#.##..#|#...#....##|#.#.#.##..#|#...#.....#|#...#....##|#..#.#..#.#|.##...##...',
  menu: '...........|.#########.|...........|...........|.#########.|...........|...........|.#########.|...........|...........|...........',
  walk: '....###....|....###....|.....#.....|...#####...|..#.###.#..|..#.###.#..|....###....|....#.#....|...##.##...|...#...#...|..##...##..',
  heal: '....###....|....###....|....###....|....###....|###########|###########|###########|....###....|....###....|....###....|....###....',
  shop: '.#########.|#.#.#.#.#.#|#.#.#.#.#.#|##.##.##.##|.#.......#.|.#.......#.|.#.##.##.#.|.#.##.##.#.|.#.##....#.|.#.##....#.|.#########.',
  grass: '...........|.....#.....|.....#..#..|.#...#..#..|.#..##..#.#|.#..#..##.#|.##.#..#.##|#.#.##.#.#.|#.####.###.|.#########.|..#######..',
  sword: '.........##|........##.|.......##..|......##...|.#...##....|.##.##.....|..###......|..###......|.##.##.....|##...#.....|#..........',
  crown: '...........|.....#.....|#....#....#|##..###..##|#.#.#.#.#.#|#..#...#..#|#.........#|#.........#|###########|...........|###########',
  star: '.....#.....|.....#.....|....###....|....###....|###########|.#########.|..#######..|...#####...|..###.###..|..##...##..|.#.......#.',
  gift: '..##...##..|.#..#.#..#.|..##.#.##..|###########|#....#....#|###########|.#...#...#.|.#...#...#.|.#...#...#.|.#...#...#.|.#########.',
  rocket: '#######....|########...|##....##...|##....##...|########...|#######....|##..##.....|##...##....|##....##...|##.....##..|##......##.',
  bolt: '......##...|.....##....|....##.....|...##......|..#######..|.....##....|....##.....|...##......|..##.......|.##........|.#.........',
  fossil: '...#####...|..#.....#..|.#..###..#.|#..#...#..#|#.#..#..#.#|#.#.###.#.#|#.#..#.#..#|#..#...#.#.|.#..###..#.|..#.....#..|...#####...',
  lock: '...#####...|..##...##..|..#.....#..|..#.....#..|.#########.|.#########.|.####.####.|.####.####.|.#########.|.#########.|...........',
  check: '..........#|.........##|........##.|.......##..|#.....##...|##...##....|.##.##.....|..###......|...#.......|...........|...........',
  find: '..####.....|.#....#....|#......#...|#......#...|#......#...|#......#...|.#....#....|..#####....|.......##..|........##.|.........##',
  grip: '...........|..##...##..|..##...##..|...........|..##...##..|..##...##..|...........|..##...##..|..##...##..|...........|...........',
  sun: '.....#.....|.#.......#.|...#####...|..#######..|..#######..|#.#######.#|..#######..|..#######..|...#####...|.#.......#.|.....#.....',
  moon: '....####...|..####.....|.####......|.###.......|####.......|####.......|####.......|.####.....#|.#####..##.|..#######..|....###....',
  book: '####...####|#...#.#...#|#....#....#|#.##.#.##.#|#....#....#|#.##.#.##.#|#....#....#|#.##.#.##.#|#....#....#|#...###...#|####...####',
  disk: '#########..|#.#...#.##.|#.#...#..##|#.#####...#|#.........#|#.#######.#|#.#.....#.#|#.#.###.#.#|#.#.....#.#|#.#.....#.#|###########',
  gear: '....###....|.#..###..#.|.#########.|..###.###..|####...####|###.....###|####...####|..###.###..|.#########.|.#..###..#.|....###....',
  card: '...........|###########|#.........#|#.###.###.#|#.###.....#|#.###.###.#|#.........#|#.#######.#|#.........#|###########|...........',
  box: '...........|###########|#.........#|###########|.#.......#.|.#..###..#.|.#.......#.|.#.......#.|.#.......#.|.#########.|...........',
  chart: '#..........|#..........|#.......##.|#.......##.|#....##.##.|#....##.##.|#.##.##.##.|#.##.##.##.|#.##.##.##.|#..........|###########',
  info: '...........|....###....|....###....|...........|...####....|....###....|....###....|....###....|....###....|...#####...|...........',
  home: '.....#.....|....###....|...#####...|..#######..|.#########.|###########|.#########.|.###...###.|.###...###.|.###...###.|.###...###.'
};
const ICC = {};
function ic(k, cls = '') {
  if (!ICC[k]) { let d = ''; GLYPH[k].split('|').forEach((r, y) => { for (const m of r.matchAll(/#+/g)) d += `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`; }); ICC[k] = d; }
  return `<svg class="ic ${cls}" viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${ICC[k]}"/></svg>`;
}
const itemSrc = k => { const s = ITEMS[k].sprite; return s.startsWith('data:') ? s : ITSP + s + '.png'; };
const itemImg = k => `<img class="itm" src="${itemSrc(k)}" onerror="this.style.visibility='hidden'" alt="">`;
const badgeImg = (b, on) => `<img class="bdg ${on ? 'on' : ''}" src="${BDSP + (BADGE_ORDER.indexOf(b) + 1)}.png" alt="${bi(BADGE[b])}" title="${bi(BADGE[b])}">`;

/* ---------- telas, avisos e janelas ---------- */
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); }
let noteT = 0;
function notify(msg, ms = 2600) { const n = $('notify'); n.innerHTML = msg; n.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => n.classList.remove('on'), ms); }
function modal(html) { const m = $('modal'); m.innerHTML = `<div class="dlg">${html}</div>`; m.classList.add('on'); }
function closeModal() { $('modal').classList.remove('on'); }
let askYes = null;
function ask(q, yes, okTx, noTx) { askYes = yes; modal(`<p>${q}</p><div class="row2"><button class="btn red" onclick="closeModal();askYes()">${okTx || t('confirm')}</button><button class="btn" onclick="closeModal()">${noTx || t('back')}</button></div>`); }
let choiceOk = null;
/* lista de opções que devolve o índice escolhido (ou -1) */
function choose(title, opts, cancel) {
  return new Promise(ok => { choiceOk = i => { closeModal(); ok(i); }; modal(`<h3>${title}</h3><div class="opts">${opts.map((o, i) => `<button class="row" ${o.off ? 'disabled' : ''} onclick="choiceOk(${i})">${o.html || o}</button>`).join('')}</div>${cancel ? `<button class="btn" onclick="choiceOk(-1)">${cancel}</button>` : ''}`); });
}
function panel(title, body, foot, inBattle) { const o = $(inBattle ? 'ovl' : 'mapOvl'), same = o.dataset.k === title && o.classList.contains('on'), y = same && o.querySelector('.scroll') ? o.querySelector('.scroll').scrollTop : 0; o.dataset.k = title; o.innerHTML = `<h3>${title}</h3><div class="scroll">${body}</div>${foot || ''}`; o.classList.add('on'); if (y) o.querySelector('.scroll').scrollTop = y; }
const backBtn = fn => `<button class="btn back" onclick="${fn}">${t('back')}</button>`;
function openTitleOvl(html) { const o = $('titleOvl'); o.innerHTML = html; o.classList.add('on'); }
function closeTitleOvl() { $('titleOvl').classList.remove('on'); }
const NAV = [['walk', 'renderMap()', ['Jornada', 'Journey', 'Viaje']], ['ball', 'openParty(false)', ['Time', 'Team', 'Equipo']], ['dex', 'openDex()', ['Pokédex', 'Pokédex', 'Pokédex']], ['bag', 'openBag(false)', ['Mochila', 'Bag', 'Mochila']], ['menu', 'openMenu()', ['Mais', 'More', 'Más']]];
function nav(i) { $('nav').innerHTML = NAV.map(([k, fn, n], j) => `<button class="${i === j ? 'on' : ''}" onclick="Snd.play('tap');${fn}">${ic(k)}<span>${n[LI()]}</span>${j === 2 && goalReady() ? '<i class="dot"></i>' : ''}</button>`).join(''); }

/* ---------- título ---------- */
function backToTitle() { if (G) { autosave(); G = null; } Snd.music(null); closeTitleOvl(); $('mapOvl').classList.remove('on'); show('title'); refreshTitle(); }
const anySave = () => Array.from({ length: SLOTS }, (_, i) => i + 1).filter(i => readSlot(i));
function lastSlot() { const l = +Store.get('kanto_last'), s = anySave(); return s.includes(l) ? l : s.sort((a, b) => (readSlot(b).savedAt || 0) - (readSlot(a).savedAt || 0))[0]; }
function refreshTitle() {
  document.documentElement.lang = { pt: 'pt-BR', es: 'es' }[LANG] || 'en'; applySkin();
  const l = lastSlot(), s = l && readSlot(l), b = (id, tx) => { $(id).innerHTML = tx; };
  $('titleSub').textContent = t('sub'); $('gen2Note').textContent = t('gen2Note');
  $('btGo').style.display = s ? '' : 'none';
  if (s) b('btGo', `<span>${L('Continuar', 'Continue', 'Continuar')}</span><small>${s.pname} · ${dexOf(s)}/151 · ${hhmmss(s.playtime || 0).slice(0, 5)}</small><span class="mini">${s.party.slice(0, 6).map(m => mimg(m, '', true)).join('')}</span>`);
  $('btNew').className = 'btn ' + (s ? '' : 'red'); b('btNew', t('newJourney')); b('btCont', t('continue')); b('btImport', t('importSave')); b('btBadges', t('badgeGallery')); b('btCfg', t('settings')); b('btCredits', t('credits'));
  $('btCont').disabled = !s; paintTitle();
}
const dexOf = s => Object.keys(s.caught || {}).length;
function paintTitle() { const c = $('titleBg'), w = c.clientWidth >> 1, h = c.clientHeight >> 1; if (w > 20) Scene.draw(c, { day: 'grass', dusk: 'victory', night: 'league' }[phaseNow()], w, h, { horizon: .5, seed: 2 }); }
function newGame() {
  const full = anySave().length >= SLOTS; NEW_SLOT = 0;
  if (full) return openSaves('new'); screenCreate();
}
let NEW_SLOT = 0;
function pickNewSlot(i) { ask(L(`A jornada do slot ${i} vai ser substituída quando você escolher o inicial.`, `The journey in slot ${i} will be replaced once you pick a starter.`, `La partida del slot ${i} se reemplazará al elegir el inicial.`), () => { NEW_SLOT = i; closeTitleOvl(); screenCreate(); }); }
function slotCard(i, mode) {
  const s = readSlot(i), raw = Store.get(slotKey(i)), btn = (c, f, tx) => `<button class="btn ${c}" onclick="${f}">${tx}</button>`;
  const act = { load: s ? btn('red', `doLoad(${i})`, t('load')) : '', save: btn('red', `doSave(${i})`, t('save')), import: btn('red', `doImportInto(${i})`, L('Usar', 'Use', 'Usar')), new: btn('red', `pickNewSlot(${i})`, L('Usar', 'Use', 'Usar')) }[mode];
  if (!s) return `<div class="card slot"><div class="grow"><b>${i}. ${raw ? L('Save ilegível', 'Unreadable save', 'Partida ilegible') : t('emptySlot')}</b></div><div class="acts">${act}${raw ? btn('', `doErase(${i},'${mode}')`, t('erase')) : ''}</div></div>`;
  const d = new Date(s.savedAt || 0), loc = LOC[s.v >= 2 ? clamp(s.loc || 0, 0, LOC.length - 1) : LOCI[LOC_IDS[clamp(s.loc || 0, 0, LOC_IDS.length - 1)]]];
  return `<div class="card slot ${G && G.slot === i ? 'sel' : ''}"><div class="grow"><b>${i}. ${esc(s.pname || 'Red')}</b><div class="mini">${s.party.slice(0, 6).map(m => mimg(m, '', true)).join('')}</div>
    <small>${bi(loc.n)}</small><small>${(s.badges || []).filter(b => b !== 'champion').length}/8 ${t('badges').toLowerCase()} · ${dexOf(s)}/151 · ${hhmmss(s.playtime || 0)}</small><small>${d.getFullYear() > 2000 ? d.toLocaleString(LOCALE(), { dateStyle: 'short', timeStyle: 'short' }) : ''}</small></div>
    <div class="acts">${act}${mode === 'load' || mode === 'save' ? btn('', `exportSlot(${i})`, L('Exportar', 'Export', 'Exportar')) + btn('', `doErase(${i},'${mode}')`, t('erase')) : ''}</div></div>`;
}
function openSaves(mode) {
  const ti = { load: t('slotsLoad'), save: t('slotsSave'), import: t('importWhere'), new: L('Os 5 slots estão cheios. Qual substituir?', 'All 5 slots are full. Replace which?', 'Los 5 slots están llenos. ¿Cuál reemplazar?') }[mode];
  const body = (storageOK ? '' : `<p class="warn">${t('storageOff')}</p>`) + Array.from({ length: SLOTS }, (_, k) => slotCard(k + 1, mode)).join('');
  if (mode === 'save' && G) { nav(4); panel(ti, `<p class="hint">${L('O jogo salva sozinho a cada passo, com uma cópia de segurança. Aqui você muda de slot ou guarda uma cópia em arquivo.', 'The game saves by itself at every step, with a backup copy. Here you can switch slots or keep a file copy.', 'El juego guarda solo a cada paso, con copia de seguridad. Aquí cambias de slot o guardas un archivo.')}</p>` + body, `<button class="btn" onclick="exportCurrent()">${t('exportSave')}</button>` + backBtn('openMenu()')); }
  else openTitleOvl(`<h3>${ti}</h3><div class="scroll">${body}</div>${backBtn('PENDING_IMPORT=null;closeTitleOvl()')}`);
}
function openCredits() { openTitleOvl(`<h3>${t('credits')}</h3><div class="scroll">${t('creditsBody').split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}<p>${L('Sprites, sons das vozes e dados: PokeAPI. Cenários, efeitos, músicas e a história "O Sinal" foram criados para este jogo.', 'Sprites, cries and data: PokeAPI. Scenery, effects, music and the story "The Signal" were made for this game.', 'Sprites, voces y datos: PokeAPI. Escenarios, efectos, música y la historia "La Señal" se crearon para este juego.')}</p></div>${backBtn('closeTitleOvl()')}`); }
function openBadgeGallery() {
  const own = {}; anySave().forEach(i => (readSlot(i).badges || []).forEach(b => { own[b] = 1; }));
  openTitleOvl(`<h3>${t('badgeGallery')}</h3><div class="scroll"><div class="gal">${BADGE_ORDER.map(b => `<div>${badgeImg(b, own[b])}<small>${bi(BADGE[b])}</small></div>`).join('')}</div>${Object.keys(own).length ? '' : `<p class="hint">${t('noBadgesYet')}</p>`}</div>${backBtn('closeTitleOvl()')}`);
}

/* ---------- configurações ---------- */
const seg = (opts, val, fn) => `<div class="seg">${opts.map(([v, tx]) => `<button class="${v === val ? 'on' : ''}" onclick="${fn(typeof v === 'string' ? `'${v}'` : v)}">${tx}</button>`).join('')}</div>`;
function openSettings(from) {
  const onoff = [[true, t('on')], [false, t('off')]], row = (tx, h, d) => `<div class="card"><b>${tx}</b>${d ? `<small>${d}</small>` : ''}${h}</div>`, so = k => v => `setOpt('${k}',${v},'${from}')`;
  const skins = [['poke', t('skinPoke')], ['great', t('skinGreat')], ['ultra', t('skinUltra')]]; if (masterUnlocked()) skins.push(['master', t('skinMaster')]);
  const body = row(t('language'), seg([['pt', 'Português'], ['en', 'English'], ['es', 'Español']], LANG, v => `setLang(${v},'${from}')`)) + row(t('pkLanguage'), seg([['local', t('pkLocal')], ['en', 'EN'], ['ja', '日本']], PKLANG, v => `setPkLang(${v},'${from}')`))
    + row(t('speed'), seg(SPEEDS.map(s => [s, s + 'x']), OPT.speed, so('speed'))) + row(L('Sons', 'Sound', 'Sonido'), seg(onoff, OPT.sfx, so('sfx'))) + row(L('Música', 'Music', 'Música'), seg(onoff, OPT.music, so('music')))
    + row(L('Efeitos de golpe', 'Move effects', 'Efectos de ataque'), seg([['full', L('Completos', 'Full', 'Completos')], ['low', L('Leves', 'Light', 'Ligeros')], ['off', t('off')]], OPT.fx, so('fx')))
    + row(t('effHint'), seg(onoff, OPT.effHint, so('effHint'))) + (G && G.rules.xpShare ? row(t('expAll'), seg(onoff, OPT.expAll, so('expAll'))) : '') + row(t('skin'), seg(skins, OPT.skin, so('skin')), masterUnlocked() ? '' : t('skinLocked'));
  if (from === 'title') openTitleOvl(`<h3>${t('settings')}</h3><div class="scroll">${body}</div>${backBtn('closeTitleOvl();refreshTitle()')}`); else { nav(4); panel(t('settings'), body, backBtn('openMenu()')); }
}
function setOpt(k, v, from) { OPT[k] = v; applySpeed(); applySkin(); saveOpts(); if (k === 'music') Snd.music(v && G ? 'map' : null); if (k === 'sfx') Snd.play('tap'); openSettings(from); }
function setLang(l, from) { LANG = l; saveOpts(); refreshTitle(); openSettings(from); }
function setPkLang(v, from) { PKLANG = v; saveOpts(); openSettings(from); }

/* ---------- começo da jornada ---------- */
let CR = null;
function screenCreate(reset = true) { if (reset || !CR) CR = { name: '', rivalName: '', gender: 'boy', difficulty: 'normal', nuzlocke: false }; show('create'); $('crTop').textContent = t('create'); renderCreate(); }
function renderCreate() {
  const g = (k, tx) => `<button class="pickg ${CR.gender === k ? 'on' : ''}" onclick="CR.gender='${k}';renderCreate()"><img data-g="${k}" alt=""><span>${tx}</span></button>`;
  $('crBody').innerHTML = `<div class="card"><b>${t('yourName')}</b><input id="nameIn" maxlength="10" value="${esc(CR.name)}" placeholder="${CR.gender === 'boy' ? 'Red' : 'Leaf'}" oninput="CR.name=this.value" autocomplete="off"></div>
    <div class="card"><div class="row2">${g('boy', t('boy'))}${g('girl', t('girl'))}</div></div>
    <div class="card"><b>${L('Nome do rival', "Rival's name", 'Nombre del rival')}</b><input id="rivalIn" maxlength="10" value="${esc(CR.rivalName)}" placeholder="Blue" oninput="CR.rivalName=this.value" autocomplete="off"></div>
    <button class="btn red big" onclick="screenRules()">${t('confirm')}</button><button class="btn" onclick="backToTitle()">${t('back')}</button>`;
  document.querySelectorAll('[data-g]').forEach(im => loadWithFallback(im, PLSP_FALLBACKS[im.dataset.g]));
}
function screenRules() { show('rules'); $('ruTop').textContent = t('newRules'); renderRules(); }
function renderRules() {
  const D = { easy: 'diffEasyD', normal: 'diffNormalD', hard: 'diffHardD' };
  $('ruBody').innerHTML = `<div class="card"><b>${t('diffTitle')}</b>${seg([['easy', t('diffEasy')], ['normal', t('diffNormal')], ['hard', t('diffHard')]], CR.difficulty, v => `CR.difficulty=${v};renderRules()`)}<p>${t(D[CR.difficulty])}</p></div>
    <div class="card"><b>${t('nuzlockeQ')}</b>${seg([[true, t('on')], [false, t('off')]], CR.nuzlocke, v => `CR.nuzlocke=${v};renderRules()`)}<p>${t('nuzlockeD')}</p></div><p class="hint">${t('ruleHint')}</p>
    <button class="btn red big" onclick="finishCreate()">${t('confirm')}</button><button class="btn" onclick="screenCreate(false)">${t('back')}</button>`;
}
async function finishCreate() {
  const d = CR.difficulty;
  G = {
    v: SAVE_V, pname: cleanName(CR.name, 10) || (CR.gender === 'boy' ? 'Red' : 'Leaf'), rivalName: cleanName(CR.rivalName, 10) || 'Blue', gender: CR.gender, slot: null, party: [], box: [], bag: { ball: 10, potion: 3, cure: 1 },
    money: 3000, badges: [], loc: 0, maxLoc: 0, node: 0, nodeAt: { 0: 0 }, lastCenter: 0, seen: {}, caught: {}, wins: 0, shinyCount: 0, playtime: 0, startedAt: Date.now(), savedAt: Date.now(), story: {}, goals: {},
    rules: { difficulty: d, nuzlocke: CR.nuzlocke, xpShare: d === 'easy', effMode: { easy: 'always', normal: 'seen', hard: 'caught' }[d] }
  };
  sessionStart = Date.now(); show('starter'); $('stTop').textContent = t('lab');
  const tip = {
    1: ['Resistente. Leva vantagem nos dois primeiros ginásios.', 'Sturdy. Has the edge in the first two gyms.', 'Resistente. Ventaja en los dos primeros gimnasios.'], 4: ['Começo difícil, final arrasador.', 'Rough start, devastating finish.', 'Inicio difícil, final arrollador.'], 7: ['Defesa alta. O começo mais tranquilo.', 'High defense. The calmest start.', 'Defensa alta. El inicio más tranquilo.']
  };
  $('stBody').innerHTML = `<p class="lead">${t('chooseStarter')}</p>` + [1, 4, 7].map(id => `<button class="card starter" style="--c:${TINK[DEX[id - 1].types[0]]}" onclick="chooseStarter(${id})"><span class="spot">${mimg({ id })}</span><span class="grow"><b>${dexName(id)}</b><span>${DEX[id - 1].types.map(tg).join(' ')}</span><small>${tip[id][LI()]}</small></span></button>`).join('')
    + `<p class="hint">${L('Os outros dois também podem ser seus: a Pokédex dá iniciais de recompensa no caminho.', 'The other two can be yours as well: the Pokédex rewards starters along the way.', 'Los otros dos también pueden ser tuyos: la Pokédex da iniciales como premio.')}</p>`;
  await scene('intro');
}
function chooseStarter(id) {
  if (!G || G.party.length) return;
  G.party = [makeMon(id, 5)]; G.starter = id; register(id); Snd.cry(id);
  G.slot = NEW_SLOT || [1, 2, 3, 4, 5].find(i => !readSlot(i)) || 1; NEW_SLOT = 0; Store.del(bakKey(G.slot)); autosave();
  const rn = getRivalName(), n = { pt: rn, en: rn, es: rn };
  startBattle({ kind: 'first', trainer: { name: n, sprite: 'blue', money: 200, team: [makeMon(RIVAL_PICK[id], 5)], fala: { pt: 'Então eu fico com este. Vamos ver quem escolheu melhor.', en: 'Then I will take this one. Let us see who chose better.', es: 'Entonces yo me quedo con este. A ver quién eligió mejor.' } } });
}

/* ---------- jornada (mapa) ---------- */
const locFin = i => (G.nodeAt[i] || 0) >= LOC[i].ev.length;
const pendingLegend = loc => loc.ev.find(e => e.t === 'L' && !G.caught[e.id]);
const isChamp = () => G.badges.includes('champion');
const missBadges = () => BADGE_ORDER.filter(b => !G.badges.includes(b));
const gymOf = b => LOC.find(l => l.ev.some(e => e.badge === b));
const NODE_IC = { w: 'grass', t: 'sword', g: 'crown', L: 'star', r: 'bolt', R: 'rocket', G: 'gift', C: 'gift', story_gift: 'gift', fossil_choice: 'fossil', amber_gift: 'fossil', second_fossil: 'fossil' };
function nodeLabel(e) {
  if (e.t === 'w') return t('explore'); if (e.t === 'L') return t('legendaryHere', dexName(e.id)); if (e.t === 'story_gift' || e.t === 'G') return t('giftHere', dexName(e.id)); if (e.t === 'C') return t('giftHere', e.ids.map(dexName).join(' / '));
  if (e.t === 'fossil_choice') return L('Escolher um fóssil', 'Choose a fossil', 'Elegir un fósil'); if (e.t === 'amber_gift') return L('Visitar o museu', 'Visit the museum', 'Visitar el museo'); if (e.t === 'second_fossil') return L('Falar com o laboratório', 'Talk to the lab', 'Hablar con el laboratorio');
  if (e.t === 'r') return L(`${getRivalName()} está esperando`, `${getRivalName()} is waiting`, `${getRivalName()} te espera`); if (e.t === 'R') return L('Encarar a Equipe Rocket', 'Face Team Rocket', 'Enfrentar al Team Rocket'); return e.t === 't' ? t('fightTrainer') : t('challenge', bi(e.x.name));
}
function gateText(i) {
  const id = LOC[i] && LOC[i].id;
  if (id === 'vitoria' && missBadges().length) return L('Faltam insígnias: ', 'Missing badges: ', 'Faltan medallas: ') + missBadges().map(b => `${bi(BADGE[b])} (${bi(gymOf(b).n)})`).join(', ');
  if (id === 'caverna' && !isChamp()) return L('Só o campeão da Liga pode entrar.', 'Only the League champion may enter.', 'Solo entra el campeón de la Liga.'); return '';
}
function renderMap() {
  if (!G) return backToTitle();
  show('map'); nav(0); $('mapOvl').classList.remove('on'); $('mapOvl').dataset.k = ''; Snd.music('map');
  const loc = LOC[G.loc], done = G.node, fin = done >= loc.ev.length, next = G.loc + 1, has = next < LOC.length, gate = fin && has && next > G.maxLoc ? gateText(next) : '', ph = phaseNow(), ch = chapterOf(G.loc);
  $('tbName').textContent = bi(loc.n); $('tbMoney').textContent = '¥' + money();
  const lab = fin ? (has ? t('goTo', bi(LOC[next].n)) : t('journeyDone')) : nodeLabel(loc.ev[done]), leg = fin && pendingLegend(loc), gym = loc.ev.find(e => e.t === 'g');
  const sp = wildTable(loc).map(x => x[0]), got = sp.filter(id => G.caught[id]).length, extra = [];
  if (leg) extra.push(`<button class="btn gold" onclick="retryLegend()">${ic('star')}${L(`Procurar ${dexName(leg.id)}`, `Look for ${dexName(leg.id)}`, `Buscar a ${dexName(leg.id)}`)}</button>`);
  if (loc.wild.length) extra.push(`<button class="btn" onclick="train()">${ic('grass')}${t('train')}</button>`);
  if (fin && loc.wild.length) extra.push(`<button class="btn" onclick="roamer()">${ic('sword')}${L('Desafiar quem passar', 'Challenge a passerby', 'Retar a quien pase')}</button>`);
  if (fin && gym && isChamp()) extra.push(`<button class="btn" onclick="rematch()">${ic('crown')}${loc.id === 'liga' ? L('Encarar a Liga de novo', 'Face the League again', 'Enfrentar la Liga otra vez') : L('Pedir revanche', 'Ask for a rematch', 'Pedir la revancha')}</button>`);
  $('mapBody').innerHTML = `
    <div class="banner"><canvas id="bnr"></canvas><div class="dn-${loc.bg === 'cave' ? '' : ph}"></div><img class="bn-me" id="bnMe" alt=""><img class="bn-pk" src="${sprite(G.party[0])}" onerror="this.onerror=null;this.src='${iconStatic(G.party[0].id)}'" alt="">
      <span class="chip">${ic(ph === 'night' ? 'moon' : 'sun')}${phaseLabel(ph)}</span></div>
    <div class="card quest"><button class="chap" onclick="openDiary()">${ic('book')}<span>${L('Capítulo', 'Chapter', 'Capítulo')} ${ch + 1}: ${CHAPTERS[ch].n[LI()]}</span></button><p>${bi(loc.d)}</p>
      <div class="nodes">${loc.ev.map((e, i) => `<span class="node ${i < done ? 'done' : i === done ? 'now' : ''} n-${e.t}">${ic(i < done ? 'check' : NODE_IC[e.t] || 'sword')}</span>`).join('<i></i>')}</div>
      ${gate ? `<p class="warn">${gate}</p>` : ''}<button class="btn red big" id="cta" onclick="${fin ? 'nextLoc()' : 'advance()'}" ${fin && !has || gate ? 'disabled' : ''}>${lab}</button>${extra.length ? `<div class="stack">${extra.join('')}</div>` : ''}</div>
    ${loc.wild.length ? `<button class="card area" onclick="openArea()"><span class="grow"><b>${L('Quem vive aqui', 'Who lives here', 'Quién vive aquí')}</b><small>${got}/${sp.length} ${t('caught').toLowerCase()}</small></span><span class="mini">${sp.filter(id => !G.caught[id]).slice(0, 5).map(id => mimg({ id }, G.seen[id] ? '' : 'sil', true)).join('') || ic('check')}</span></button>` : ''}
    <div class="row2"><button class="btn heal" onclick="healAll()">${ic('heal')}${t('center')}</button><button class="btn shop" onclick="openShop()">${ic('shop')}${t('shop')}</button></div>
    <div class="strip">${Array.from({ length: 6 }, (_, i) => { const m = G.party[i]; return m ? `<button class="${m.hp <= 0 ? 'fnt' : ''}" onclick="monDetail('p',${i})">${mimg(m)}<small>${NV()}${m.lv}</small>${hpBar(m)}</button>` : '<span class="void"></span>'; }).join('')}</div>`;
  const cv = $('bnr'), w = Math.max(100, cv.parentElement.clientWidth >> 1), h = cv.parentElement.clientHeight >> 1; Scene.draw(cv, loc.bg, w, h, { horizon: .56, seed: G.loc }); loadWithFallback($('bnMe'), PLSP_FALLBACKS[G.gender]);
  autosave(); storyTick();
}
/* cenas que dependem só do progresso: chegar, concluir, fechar a Pokédex */
let telling = false;
async function storyTick() {
  if (telling || !G || B && !B.over) return; telling = true; const g = G, id = LOC[G.loc].id;
  try {
    await scene('in_' + id);
    if (G === g && G.node >= LOC[G.loc].ev.length && !G.story['out_' + id]) { await scene('out_' + id); G.story['out_' + id] = 1; if (id === 'liga') await fame('liga'); if (id === 'caverna') await fame('fim'); }
    if (G === g && dexCount() >= 151 && !G.story.dex) { await scene('dex'); await fame('dex'); }
  } finally { telling = false; }
}
function fame(k) {
  return new Promise(ok => {
    const T = { liga: [L('Hall da Fama', 'Hall of Fame', 'Hall de la Fama'), L('Campeão da Liga de Kanto', 'Kanto League Champion', 'Campeón de la Liga de Kanto')], fim: [L('Fim de "O Sinal"', 'End of "The Signal"', 'Fin de "La Señal"'), L('Kanto dorme em silêncio. A Pokédex, porém, ainda chama.', 'Kanto sleeps in silence. The Pokédex, though, still calls.', 'Kanto duerme en silencio. Pero la Pokédex aún llama.')], dex: [L('Diploma', 'Diploma', 'Diploma'), L('Pokédex de Kanto completa', 'Kanto Pokédex complete', 'Pokédex de Kanto completa')] }[k];
    Snd.play('badge'); const o = $('fame'); fameOk = () => { o.classList.remove('on'); ok(); };
    o.innerHTML = `<canvas id="fameBg"></canvas><div class="fm"><h2>${T[0]}</h2><p>${T[1]}</p><div class="fm-team">${G.party.map(m => `<span>${mimg(m)}<small>${monName(m)} ${NV()}${m.lv}</small></span>`).join('')}</div>
      <table><tr><td>${t('yourName')}</td><td>${G.pname}</td></tr><tr><td>${t('playtime')}</td><td>${hhmmss(totalSeconds())}</td></tr><tr><td>${t('wins')}</td><td>${G.wins}</td></tr><tr><td>${t('dex')}</td><td>${dexCount()}/151</td></tr></table>
      <button class="btn red big" onclick="fameOk()">${t('continue2')}</button></div>`; o.classList.add('on'); Scene.draw($('fameBg'), 'league', 215, 430, { seed: 5 });
  });
}
let fameOk = null;
function nextLoc() { if (gateText(G.loc + 1) && G.loc + 1 > G.maxLoc) return; travelTo(G.loc + 1, true); }
function leaveCurrentLoc() { const l = LOC[G.loc]; if (l.resetOnLeave && G.node < l.ev.length) delete G.nodeAt[G.loc]; else G.nodeAt[G.loc] = G.node; }
function travelTo(i, open) { if (i > G.maxLoc && !open) return; leaveCurrentLoc(); G.loc = i; G.maxLoc = Math.max(G.maxLoc, i); G.node = clamp(G.nodeAt[i] || 0, 0, LOC[i].ev.length); G.nodeAt[i] = G.node; autosave(); renderMap(); }
function finishEvent() { const l = LOC[G.loc]; G.node = Math.min(l.ev.length, G.node + 1); G.nodeAt[G.loc] = G.node; autosave(); renderMap(); }
function healAll() { if (LOC[G.loc].noheal) return notify(t('healLocked')); healTeam(); G.lastCenter = G.loc; Snd.play('heal'); renderMap(); notify(t('healed')); }
const canFight = () => { if (G.party.some(m => m.hp > 0 && !m.dead)) return true; if (LOC[G.loc].noheal) { healTeam(); leaveCurrentLoc(); G.loc = G.lastCenter; G.node = G.nodeAt[G.loc] || 0; renderMap(); } notify(t('allFainted')); return false; };
const dlv = () => ({ easy: -2, normal: 0, hard: 2 })[diffOf()];
const LOSE = {
  brock: ['Rocha também racha. Bom trabalho.', 'Rock cracks too. Good work.', 'La roca también se quiebra. Buen trabajo.'], misty: ['Você nada contra a corrente e gosta. Respeito.', 'You swim against the current and like it. Respect.', 'Nadas contra corriente y te gusta. Respeto.'], ltsurge: ['Curto-circuito! Que energia, recruta!', 'Short circuit! What energy, rookie!', '¡Cortocircuito! ¡Qué energía, recluta!'], erika: ['Perdi com gosto. O jardim está aberto para você.', 'A lovely loss. The garden is open to you.', 'Perdí con gusto. El jardín está abierto para ti.'],
  koga: ['Você enxergou por trás da fumaça.', 'You saw through the smoke.', 'Viste a través del humo.'], sabrina: ['Eu previ isto. Só esperava estar errada.', 'I foresaw this. I had hoped to be wrong.', 'Lo preví. Esperaba equivocarme.'], blaine: ['Virei cinza! Resposta certa.', 'Burnt to ash! Correct answer.', '¡Quedé hecho ceniza! Respuesta correcta.'], giovanni: ['Então ajudar pesa mais. Vou precisar pensar nisso.', 'So helping weighs more. I will need to think about that.', 'Entonces ayudar pesa más. Tendré que pensarlo.'], blue: ['...Tá. Você é melhor. Hoje.', '...Fine. You are better. Today.', '...Vale. Eres mejor. Hoy.']
};
function mkTrainer(x, o = {}) {
  let mons = x.mons;
  if (x.sprite === 'blue' && o.badge === 'champion') { const f = RIVAL_PICK[G.starter]; mons = [[18, 61], [112, 59], ...{ 1: [[59, 61], [130, 63]], 4: [[103, 61], [130, 63]], 7: [[103, 61], [59, 63]] }[f], [65, 65], [finalEvo(f), 65]]; x = { ...x, name: { pt: 'Campeão ' + getRivalName(), en: 'Champion ' + getRivalName(), es: 'Campeón ' + getRivalName() } }; }
  const ls = LOSE[x.sprite]; return { ...x, boss: !!o.boss, lose: ls && { pt: ls[0], en: ls[1], es: ls[2] }, team: mons.map(([id, lv]) => makeMon(id, clamp(lv + dlv() + (o.up || 0), 2, 100))) };
}
function rivalTrainer(ev) {
  const rn = getRivalName(), s = RIVAL_PICK[G.starter]; let line = s; const stg = k => { let id = s; while (k-- > 0 && DEX[id - 1].evo) id = DEX[id - 1].evo.to; return id; };
  return { name: { pt: rn, en: rn, es: rn }, sprite: 'blue', money: ev.money, fala: ev.rivalMsg, lose: { pt: LOSE.blue[0], en: LOSE.blue[1], es: LOSE.blue[2] }, team: RIVAL_TEAMS[ev.stage].map(([id, lv, k]) => makeMon(id === 's' ? stg(k) : id, Math.max(2, lv + dlv()))) };
}
/* cartão de evento: figura, texto e botões */
function eventCard(title, img, text, btns) { panel(title, `<div class="card ev">${img}<p>${text}</p></div><div class="stack">${btns.map(([tx, fn, c]) => `<button class="btn ${c || ''}" onclick="${fn}">${tx}</button>`).join('')}</div>`); }
async function advance() {
  const loc = LOC[G.loc], ev = loc.ev[G.node]; if (!ev || !canFight()) return;
  Snd.play('tap');
  if (ev.t === 'w') {
    const r = Math.random();
    if (G.wins > 4 && r < .07) { const lv = rnd(...loc.lv) + 1, T = L('Emboscada!', 'Ambush!', '¡Emboscada!'); amb = { kind: 'rocket', trainer: { name: { pt: 'Recruta Rocket', en: 'Rocket Grunt', es: 'Recluta Rocket' }, sprite: 'rocketgrunt', money: lv * 40, fala: { pt: 'Entrega os cristais! Que cristais? Qualquer cristal!', en: 'Hand over the crystals! Which ones? Any crystals!', es: '¡Entrega los cristales! ¿Cuáles? ¡Los que sean!' }, team: [makeMon(pick([41, 109, 19, 23, 100]), lv), makeMon(pick([41, 109, 19, 23, 100]), lv)] } }; return eventCard(T, trImg('rocketgrunt'), L('Um recruta da Equipe Rocket pula da moita.', 'A Team Rocket grunt jumps out of the bushes.', 'Un recluta del Team Rocket salta del arbusto.'), [[t('fight'), 'startBattle(amb)', 'red']]); }
    if (r > .94) { const k = pick(itemUnlocked('ultra') ? ['ultra', 'hyper', 'revive', 'ether'] : ['great', 'super', 'cure', 'potion']); G.bag[k] = (G.bag[k] || 0) + 2; Snd.play('heal'); G.node++; G.nodeAt[G.loc] = G.node; autosave(); return eventCard(L('Mochila esquecida', 'Forgotten backpack', 'Mochila olvidada'), itemImg(k), L(`Alguém deixou isto para trás: ${bi(ITEMS[k].n)} ×2.`, `Someone left this behind: ${bi(ITEMS[k].n)} ×2.`, `Alguien dejó esto: ${bi(ITEMS[k].n)} ×2.`), [[t('continue2'), 'renderMap()', 'red']]); }
    return startBattle({ wild: makeMon(rollWild(loc), rnd(...loc.lv), true) });
  }
  if (ev.t === 'L') return G.caught[ev.id] ? finishEvent() : startBattle({ wild: makeMon(ev.id, ev.lv, true), legend: true });
  if (ev.t === 'story_gift' || ev.t === 'G') {
    const tx = ev.id === 133 ? L('No último andar há uma Pokébola sobre a mesa e um bilhete: "Ele pode virar três coisas diferentes. Não tenha pressa de escolher."', 'On the top floor there is a Poké Ball on a table and a note: "It can become three different things. Take your time choosing."', 'En el último piso hay una Poké Ball y una nota: "Puede ser tres cosas distintas. Elige sin prisa."') : L('Uma funcionária da Silph segura uma Pokébola com as duas mãos: "Ele ficou preso aqui com a gente. Leva ele para ver o mar."', 'A Silph worker holds a Poké Ball with both hands: "It was trapped in here with us. Take it to see the ocean."', 'Una empleada de Silph sostiene una Poké Ball: "Estuvo atrapado aquí con nosotros. Llévalo a ver el mar."');
    return eventCard(dexName(ev.id), mimg({ id: ev.id }, 'lg'), tx, [[L('Aceitar', 'Accept', 'Aceptar'), `takeGift(${ev.id},${ev.lv})`, 'red']]);
  }
  if (ev.t === 'C') return eventCard(t('pickGift'), '', L('O mestre do dojo aponta para duas Pokébolas: "Uma é sua. A outra você encontra depois, se merecer."', 'The dojo master points at two Poké Balls: "One is yours. The other you will find later, if you earn it."', 'El maestro del dojo señala dos Poké Balls: "Una es tuya. La otra la hallarás luego, si la mereces."'), ev.ids.map(id => [mimg({ id }) + dexName(id), `takeGift(${id},${ev.lv})`, 'mon']));
  if (ev.t === 'fossil_choice') return G.fossilChosen ? finishEvent() : eventCard(L('Dois fósseis', 'Two fossils', 'Dos fósiles'), trImg('supernerd'), L('Miguel ajeita os óculos: "Certo, um para cada. O que você não quiser vai comigo para o laboratório de Cinnabar."', 'Miguel fixes his glasses: "Fine, one each. The one you leave goes with me to the Cinnabar lab."', 'Miguel se ajusta las gafas: "Vale, uno cada uno. El otro va conmigo al laboratorio de Canela."'), ['helixfossil', 'domefossil'].map(k => [itemImg(k) + bi(ITEMS[k].n) + ` <small>(${dexName(ITEMS[k].revive)})</small>`, `takeFossil('${k}')`, 'mon']));
  if (ev.t === 'amber_gift') return G.gotOldAmber ? finishEvent() : eventCard(L('Museu de Pewter', 'Pewter Museum', 'Museo de Plateada'), itemImg('oldamber'), L('A curadora destranca a vitrine: "Cansei de ver isso parado. Em Cinnabar há uma máquina que pode acordar o que está dentro."', 'The curator unlocks the case: "I am tired of seeing it sit still. In Cinnabar there is a machine that can wake what is inside."', 'La curadora abre la vitrina: "Me cansé de verlo quieto. En Canela hay una máquina que puede despertar lo que hay dentro."'), [[L('Aceitar', 'Accept', 'Aceptar'), "takeFossil('oldamber')", 'red']]);
  if (ev.t === 'second_fossil') { const k = G.fossilChosen === 'domefossil' ? 'helixfossil' : 'domefossil'; return G.gotSecondFossil ? finishEvent() : eventCard(L('Laboratório de Cinnabar', 'Cinnabar Lab', 'Laboratorio de Canela'), itemImg(k), L('Miguel acena do balcão: "Já estudei o outro fóssil inteiro. Leva. E use a máquina, ela está ligada para você."', 'Miguel waves from the counter: "I have studied the other fossil end to end. Take it. And use the machine, it is on for you."', 'Miguel saluda: "Ya estudié el otro fósil. Llévatelo. Y usa la máquina, está encendida para ti."'), [[L('Aceitar', 'Accept', 'Aceptar'), `takeFossil('${k}',1)`, 'red']]); }
  if (ev.t === 'r') { return startBattle({ kind: 'rival', trainer: rivalTrainer(ev) }); }
  startBattle({ kind: ev.t === 'R' ? 'rocket' : '', trainer: mkTrainer(ev.x, { boss: ev.t === 'g', badge: ev.badge }), badge: ev.badge });
}
let amb = null;
function giveMon(id, lv) { const m = makeMon(id, lv, false), isNew = !G.caught[id], w = addMon(m); if (isNew) G.money += BOUNTY; Snd.cry(id); notify(t('receivedGift', dexName(id)) + (w === 'box' ? ' ' + t('toBoxMsg', dexName(id)) : '')); return m; }
function takeGift(id, lv) { const e = LOC[G.loc].ev[G.node]; if (!e || !(e.id === id || e.ids && e.ids.includes(id))) return; giveMon(id, lv); finishEvent(); }
function takeFossil(k, second) { G.bag[k] = (G.bag[k] || 0) + 1; if (k === 'oldamber') G.gotOldAmber = true; else if (second) G.gotSecondFossil = true; else G.fossilChosen = k; Snd.play('heal'); notify(L(`Guardou: ${bi(ITEMS[k].n)}.`, `Stored: ${bi(ITEMS[k].n)}.`, `Guardaste: ${bi(ITEMS[k].n)}.`)); finishEvent(); }
function train() { const l = LOC[G.loc]; if (l.wild.length && canFight()) startBattle({ wild: makeMon(rollWild(l), rnd(...l.lv), true), training: true }); }
function retryLegend() { const e = pendingLegend(LOC[G.loc]); if (e && canFight()) startBattle({ wild: makeMon(e.id, e.lv, true), legend: true, training: true }); }
const PASSERS = [['youngster', 'Novato', 'Youngster', 'Joven'], ['lass', 'Mochileira', 'Backpacker', 'Mochilera'], ['hiker', 'Montanhista', 'Hiker', 'Montañero'], ['scientist', 'Cientista', 'Scientist', 'Científico'], ['fisherman', 'Pescador', 'Fisherman', 'Pescador'], ['cooltrainer', 'Ás', 'Ace Trainer', 'As']];
/* forma que a espécie já teria nesse nível */
const grown = (id, lv) => { while (DEX[id - 1].evo && DEX[id - 1].evo.lv <= lv) id = DEX[id - 1].evo.to; return id; };
/* depois de concluir a área sempre há com quem lutar: dinheiro e experiência não acabam.
   O nível acompanha o seu time, para treinar perto de casa ainda valer a pena */
function roamer() {
  const l = LOC[G.loc]; if (!canFight()) return; const [sp, pt, en, es] = pick(PASSERS), avg = Math.round(G.party.reduce((a, m) => a + m.lv, 0) / G.party.length), lv = Math.max(l.lv[1] + 2, Math.min(avg, levelCap() - 2));
  startBattle({ training: true, trainer: { name: { pt, en, es }, sprite: sp, money: lv * 45, fala: { pt: 'Cinco minutinhos de batalha?', en: 'Got five minutes for a battle?', es: '¿Cinco minutos de combate?' }, team: Array.from({ length: l.lv[1] > 20 ? 3 : 2 }, () => makeMon(grown(rollWild(l), lv), lv + dlv())) } });
}
function rematch() {
  const l = LOC[G.loc]; if (!canFight()) return; if (l.id === 'liga') { G.node = 0; G.nodeAt[G.loc] = 0; renderMap(); return; }
  const e = l.ev.find(x => x.t === 'g'), top = Math.max(...e.x.mons.map(m => m[1])); startBattle({ training: true, trainer: mkTrainer({ ...e.x, money: 6000, fala: { pt: 'Agora sem segurar nada.', en: 'No holding back this time.', es: 'Esta vez sin contenerme.' } }, { boss: true, up: 62 - top }) });
}

/* ---------- área: quem vive aqui ---------- */
const TRACK_COST = 200;
function openArea() {
  const l = LOC[G.loc], w = wildTable(l), sum = w.reduce((a, x) => a + x[1], 0), free = isChamp();
  panel(L('Quem vive aqui', 'Who lives here', 'Quién vive aquí'), `<p class="hint">${L(`Rastrear custa ¥${TRACK_COST} e leva direto à espécie que você já viu.`, `Tracking costs ¥${TRACK_COST} and leads straight to a species you have seen.`, `Rastrear cuesta ¥${TRACK_COST} y lleva directo a una especie ya vista.`)}${free ? ' ' + L('Campeões rastreiam qualquer uma.', 'Champions can track any.', 'Los campeones rastrean cualquiera.') : ''}</p>`
    + w.sort((a, b) => b[1] - a[1]).map(([id, k]) => { const s = G.seen[id], p = k / sum * 100, r = p >= 12 ? L('comum', 'common', 'común') : p >= 6 ? L('incomum', 'uncommon', 'poco común') : L('raro', 'rare', 'raro'); return `<div class="row">${mimg({ id }, s ? '' : 'sil', true)}<span class="grow"><b>${s ? dexName(id) : '???'}${G.caught[id] ? '<i class="own"></i>' : ''}</b><small>${r} · ${Math.max(1, Math.round(p))}%</small></span><button class="btn" ${(s || free) && G.money >= TRACK_COST ? '' : 'disabled'} onclick="track(${id})">${ic('find')}${L('Rastrear', 'Track', 'Rastrear')}</button></div>`; }).join(''), backBtn('renderMap()'));
}
function track(id) { const l = LOC[G.loc]; if (G.money < TRACK_COST || !canFight()) return; G.money -= TRACK_COST; startBattle({ wild: makeMon(id, rnd(...l.lv), true), training: true }); }

/* ---------- mapa de viagem ---------- */
function openWorldMap() {
  nav(4);
  panel(t('travelT'), LOC.map((l, i) => {
    if (i > G.maxLoc) return `<div class="row lock">${ic('lock')}<span class="grow"><b>???</b></span></div>`;
    const sp = [...new Set(l.w.map(x => x[0]))], got = sp.filter(id => G.caught[id]).length, leg = pendingLegend(l), here = i === G.loc, f = here ? G.node >= l.ev.length : locFin(i);
    return `<button class="row ${here ? 'sel' : ''}" ${here ? 'disabled' : ''} onclick="travelTo(${i})"><span class="mk ${f ? 'ok' : ''}">${ic(l.ev.some(e => e.t === 'g') ? 'crown' : f ? 'check' : 'walk')}</span><span class="grow"><b>${bi(l.n)}</b><small>${here ? t('youAreHere') : f ? L('concluído', 'complete', 'completado') : L('em andamento', 'in progress', 'en curso')}${sp.length ? ` · ${got}/${sp.length}` : ''}${l.noheal ? ' · ' + L('sem Centro', 'no Center', 'sin Centro') : ''}</small></span>${leg ? `<span class="legt">${ic('star')}</span>` : ''}</button>`;
  }).join(''), backBtn('openMenu()'));
}

/* ---------- menu, diário, cartão ---------- */
function openMenu() {
  nav(4); const it = [['map', 'openWorldMap()', t('travelT')], ['book', 'openDiary()', L('Diário', 'Diary', 'Diario')], ['chart', 'openAdvice()', L('Análise do time', 'Team analysis', 'Análisis del equipo')], ['box', 'openPC()', t('pc')], ['card', 'openCard()', t('card')], ['disk', "openSaves('save')", t('save')], ['gear', "openSettings('map')", t('settings')], ['home', 'backToTitle()', L('Tela inicial', 'Title screen', 'Pantalla inicial')]];
  panel(L('Mais', 'More', 'Más'), `<div class="menu8">${it.map(([k, f, n]) => `<button class="card" onclick="Snd.play('tap');${f}">${ic(k)}<span>${n}</span></button>`).join('')}</div>`);
}
function openDiary() {
  nav(4); const ch = chapterOf(G.maxLoc), seen = Object.keys(STORY).filter(k => G.story[k]);
  const ord = ['intro', ...LOC.flatMap(l => ['in_' + l.id, 'out_' + l.id]), 'dex'].filter(k => seen.includes(k)), at = k => k === 'intro' || k === 'dex' ? (k === 'dex' ? CHAPTERS.length - 1 : 0) : chapterOf(LOCI[k.replace(/^(in|out)_/, '')]);
  panel(L('Diário: O Sinal', 'Diary: The Signal', 'Diario: La Señal'), CHAPTERS.slice(0, ch + 1).map((c, i) => `<div class="card"><b>${i + 1}. ${c.n[LI()]}</b><div class="stack">${ord.filter(k => at(k) === i).map(k => `<button class="link" onclick="playScene(STORY['${k}'])">${k === 'intro' ? t('lab') : k === 'dex' ? t('dex') : bi(LOC[LOCI[k.replace(/^(in|out)_/, '')]].n) + (k[0] === 'i' ? L(', chegada', ', arrival', ', llegada') : L(', depois', ', afterwards', ', después'))}</button>`).join('') || `<small>${L('Ainda em branco.', 'Still blank.', 'Aún en blanco.')}</small>`}</div></div>`).join(''), backBtn('openMenu()'));
}
const CARD_COL = ['#c9933a', '#3a6fa8', '#b0486a', '#3f8a52', '#5b6172', '#76509e'];
function openCard() {
  nav(4); const r = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;
  panel(t('card'), `<div class="tcard" style="--c:${CARD_COL[G.cardBg || 0]}"><div class="tc-h"><b>${G.pname}</b><span>${isChamp() ? bi(BADGE.champion) : ''}</span></div><div class="tc-b"><img id="cdMe" alt=""><table>${r(t('playtime'), hhmmss(totalSeconds())) + r(t('money'), '¥' + money()) + r(t('dex'), dexCount() + '/151') + r(t('wins'), G.wins) + r(t('shinyC'), G.shinyCount)}</table></div><div class="tc-g">${BADGE_ORDER.map(b => badgeImg(b, G.badges.includes(b))).join('')}</div></div>
    <div class="sw">${CARD_COL.map((c, i) => `<button class="${(G.cardBg || 0) === i ? 'on' : ''}" style="background:${c}" onclick="G.cardBg=${i};autosave();openCard()" aria-label="${i + 1}"></button>`).join('')}</div>`, backBtn('openMenu()'));
  loadWithFallback($('cdMe'), PLSP_FALLBACKS[G.gender]);
}

/* ---------- análise do time: contra quem montar ---------- */
const beats = ty => ALLT.filter(a => a !== 'fairy' && a !== 'none' && eff(a, ty) > 1);
function nextBoss() { const b = missBadges()[0]; if (b) { const e = gymOf(b).ev.find(x => x.badge === b); return [e.x]; } return isChamp() ? null : LOC[LOCI.liga].ev.map(e => e.x); }
function openAdvice() {
  nav(4); const P = G.party, atk = m => [...new Set(m.moves.map(x => MV[x.i]).filter(d => d.c !== 's' && d.t !== 'none').map(d => d.t))], bs = nextBoss(); let h = '';
  if (bs) {
    const foes = bs.flatMap(x => x.mons), max = Math.max(...foes.map(m => m[1])) + dlv(), need = {}; foes.forEach(([id]) => beats(DEX[id - 1].types).forEach(a => { need[a] = (need[a] || 0) + 1; }));
    const best = Object.entries(need).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]), who = P.filter(m => atk(m).some(a => best.includes(a)));
    const here = [...new Set(LOC.slice(0, G.maxLoc + 1).flatMap(l => l.w.map(x => x[0])))].filter(id => G.seen[id] && !P.some(m => m.id === id) && DEX[id - 1].types.some(x => best.includes(x))).slice(0, 6);
    h += `<div class="card"><b>${L('Próximo desafio', 'Next challenge', 'Próximo reto')}: ${bs.length > 1 ? bi(LOC[LOCI.liga].n) : bi(bs[0].name)}</b><p>${L(`Até o nível ${max}. Golpes que mais ajudam:`, `Up to level ${max}. Most useful move types:`, `Hasta el nivel ${max}. Tipos más útiles:`)}</p><div class="tags">${best.map(tg).join('')}</div>
      <p>${who.length ? L('No seu time: ', 'On your team: ', 'En tu equipo: ') + who.map(monName).join(', ') + '.' : L('Ninguém do time cobre isso ainda.', 'Nobody on the team covers that yet.', 'Nadie del equipo cubre eso aún.')}</p>${here.length ? `<p>${L('Vale procurar:', 'Worth looking for:', 'Vale la pena buscar:')}</p><div class="mini">${here.map(id => `<button onclick="dexEntry(${id})">${mimg({ id }, '', true)}</button>`).join('')}</div>` : ''}</div>`;
  }
  const T = ALLT.filter(a => a !== 'fairy'), bad = T.map(a => [a, P.filter(m => eff(a, m.types) > 1).length, P.filter(m => eff(a, m.types) < 1).length]).filter(x => x[1] >= 2 && x[1] > x[2]).sort((a, b) => b[1] - a[1]), all = [...new Set(P.flatMap(atk))], hole = T.filter(d => !all.some(a => eff(a, [d]) > 1));
  h += `<div class="card"><b>${L('Fraquezas repetidas', 'Shared weaknesses', 'Debilidades repetidas')}</b>${bad.length ? `<div class="tags">${bad.map(x => `<span>${tg(x[0])}<small>×${x[1]}</small></span>`).join('')}</div><p>${L('Vários do time sofrem com o mesmo tipo. Troque um deles.', 'Several members fear the same type. Swap one out.', 'Varios sufren con el mismo tipo. Cambia alguno.')}</p>` : `<p>${L('Nenhuma preocupante. Bom equilíbrio.', 'None worrying. Good balance.', 'Ninguna preocupante. Buen equilibrio.')}</p>`}</div>
    <div class="card"><b>${L('Tipos que ninguém ataca bem', 'Types nobody hits hard', 'Tipos sin respuesta')}</b>${hole.length ? `<div class="tags">${hole.map(tg).join('')}</div>` : `<p>${L('Cobertura completa.', 'Full coverage.', 'Cobertura completa.')}</p>`}</div>`;
  panel(L('Análise do time', 'Team analysis', 'Análisis del equipo'), h, backBtn('openMenu()'));
}

/* ---------- loja e mochila ---------- */
const SHOP_TABS = [['ball', ['Bolas', 'Balls', 'Bolas'], ['ball']], ['cure', ['Cura', 'Healing', 'Cura'], ['heal', 'cure', 'revive', 'fullrestore', 'ppone', 'ppall']], ['evo', ['Evolução', 'Evolution', 'Evolución'], ['stone', 'mint', 'candy', 'fossil']], ['key', ['Especiais', 'Special', 'Especiales'], ['key', 'tm']]];
let shopTab = 'ball', bagTab = 'ball';
const tabs = (cur, fn) => `<div class="seg">${SHOP_TABS.map(([k, n]) => `<button class="${cur === k ? 'on' : ''}" onclick="${fn}('${k}')">${n[LI()]}</button>`).join('')}</div>`;
const inTab = (k, tab) => SHOP_TABS.find(x => x[0] === tab)[2].includes(ITEMS[k].kind);
const shopItems = () => Object.keys(ITEMS).filter(k => { const it = ITEMS[k]; if (!it.price || it.kind === 'tm') return false; if (it.kind === 'fossil' || it.kind === 'candy') return isChamp(); if (k === 'expall') return diffOf() === 'normal' && !G.rules.xpShare; return it.kind !== 'key'; });
function openShop(tab) {
  if (tab) shopTab = tab; nav(-1); const l = shopItems().filter(k => inTab(k, shopTab));
  panel(`${t('shop')} · ¥${money()}`, tabs(shopTab, 'openShop') + (l.map(k => { const it = ITEMS[k], lock = !itemUnlocked(k), one = it.kind === 'key'; return `<div class="row ${lock ? 'lock' : ''}">${itemImg(k)}<span class="grow"><b>${bi(it.n)}</b><small>${lock ? L(`Precisa de ${ITEM_TIER[k]} insígnias`, `Needs ${ITEM_TIER[k]} badges`, `Necesita ${ITEM_TIER[k]} medallas`) : bi(it.d)}</small><small>¥${it.price}${G.bag[k] ? ` · ${L('você tem', 'you have', 'tienes')} ${G.bag[k]}` : ''}</small></span>${lock ? ic('lock') : `<span class="acts2"><button class="btn gold" ${G.money < it.price ? 'disabled' : ''} onclick="buy('${k}',1)">+1</button>${one ? '' : `<button class="btn gold" ${G.money < it.price * 5 ? 'disabled' : ''} onclick="buy('${k}',5)">+5</button>`}</span>`}</div>`; }).join('') || `<p class="hint">${L('Nada à venda nesta seção.', 'Nothing for sale here.', 'Nada a la venta aquí.')}</p>`), backBtn('renderMap()'));
}
function buy(k, n) { const it = ITEMS[k]; if (G.money < it.price * n || !itemUnlocked(k)) return; G.money -= it.price * n; Snd.play('tap'); if (k === 'expall') { G.rules.xpShare = true; notify(t('boughtExpall')); } else G.bag[k] = (G.bag[k] || 0) + n; autosave(); openShop(); }
const BATTLE_KINDS = ['ball', 'heal', 'cure', 'revive', 'fullrestore', 'ppall'];
function openBag(inB, tab) {
  if (tab) bagTab = tab; else if (inB && !['ball', 'cure'].includes(bagTab)) bagTab = 'ball'; if (!inB) nav(3);
  const l = Object.keys(G.bag).filter(k => G.bag[k] > 0 && ITEMS[k] && inTab(k, bagTab));
  const head = inB ? `<div class="seg">${SHOP_TABS.slice(0, 2).map(([k, n]) => `<button class="${bagTab === k ? 'on' : ''}" onclick="openBag(true,'${k}')">${n[LI()]}</button>`).join('')}</div>` : tabs(bagTab, 'openBag.bind(null,false)');
  panel(t('bag'), head + (l.map(k => { const it = ITEMS[k], use = inB ? BATTLE_KINDS.includes(it.kind) && !(it.kind === 'ball' && !B.wild) : it.kind !== 'ball' && it.kind !== 'key', sell = !inB && it.price && !['key', 'tm', 'fossil'].includes(it.kind); return `<div class="row">${itemImg(k)}<span class="grow"><b>${bi(it.n)}${it.kind === 'tm' ? '' : ' ×' + G.bag[k]}</b><small>${bi(it.d)}</small></span><span class="acts2">${use ? `<button class="btn red" onclick="useItem('${k}',${!!inB})">${t('use')}</button>` : ''}${sell ? `<button class="btn" onclick="sellItem('${k}')">${t('sell')}</button>` : ''}</span></div>`; }).join('') || `<p class="hint">${bagTab === 'key' ? t('noKeyItems') : L('Nada por aqui.', 'Nothing here.', 'Nada por aquí.')}</p>`), inB ? backBtn("$('ovl').classList.remove('on')") : '', inB);
}
function takeItem(k) { if (ITEMS[k].kind === 'tm') return; if (--G.bag[k] <= 0) delete G.bag[k]; }
function sellItem(k) { const v = Math.floor(ITEMS[k].price / 2); ask(t('sellConfirm', bi(ITEMS[k].n), v), () => { if (!G.bag[k]) return; takeItem(k); G.money += v; autosave(); openBag(false); }); }
function useItem(k, inB) {
  const it = ITEMS[k]; if (inB && B.busy) return;
  if (it.kind === 'ball') { if (!inB || !B.wild) return notify(t('cantCatch')); return turn({ type: 'ball', k }); }
  if (it.kind === 'fossil') return reviveFossil(k);
  const can = m => it.kind === 'stone' ? !!(STONE_EVO[m.id] && STONE_EVO[m.id][it.stone]) : it.kind === 'tm' ? (TM_COMPAT[m.id] || []).includes(it.move) && !m.moves.some(x => MV[x.i].slug === it.move) : it.kind === 'revive' ? m.hp <= 0 && !m.dead : it.kind === 'heal' ? m.hp > 0 && m.hp < m.max : it.kind === 'cure' ? !!m.status : it.kind === 'fullrestore' ? m.hp > 0 && (m.hp < m.max || !!m.status) : it.kind === 'ppall' || it.kind === 'ppone' ? m.moves.some(x => x.pp < x.max) : it.kind === 'candy' ? m.lv < Math.min(100, levelCap()) : true;
  panel(t('useOn', bi(it.n)), G.party.map((m, i) => monRow(m, { fn: `applyItem('${k}',${i},${inB})`, off: !can(m) })).join(''), backBtn(`openBag(${inB})`), inB);
}
async function applyItem(k, i, inB) {
  const it = ITEMS[k], m = G.party[i], done = msg => { takeItem(k); autosave(); Snd.play('heal'); if (inB) return turn({ type: 'item', msg }); notify(msg); if (G.bag[k]) useItem(k, false); else openBag(false); };
  if (!m || !G.bag[k]) return;
  switch (it.kind) {
    case 'heal': { const h = Math.min(it.heal, m.max - m.hp); m.hp += h; return done(t('healedUp', monName(m), h)); }
    case 'fullrestore': m.hp = m.max; m.status = null; m.slp = 0; return done(t('cured', monName(m)));
    case 'cure': m.status = null; m.slp = 0; if (inB && m === cur()) { B.s.me.toxic = 0; B.s.me.conf = 0; } return done(t('cured', monName(m)));
    case 'revive': m.hp = it.full ? m.max : m.max >> 1; m.status = null; return done(t('revived', monName(m)));
    case 'ppall': m.moves.forEach(x => { x.pp = Math.min(x.max, x.pp + it.pp); }); return done(t('ppRestored', monName(m)));
    case 'ppone': { const j = await choose(t('pickMoveForPP'), m.moves.map(x => ({ html: moveRow(x), off: x.pp >= x.max })), t('back')); if (j < 0) return; m.moves[j].pp = Math.min(m.moves[j].max, m.moves[j].pp + it.pp); return done(t('ppRestored', monName(m))); }
    case 'stone': { const to = STONE_EVO[m.id] && STONE_EVO[m.id][it.stone]; if (!to) return; takeItem(k); await evolveTo(m, to); autosave(); return monDetail('p', i); }
    case 'candy': { takeItem(k); m.lv++; m.exp = need(m.id, m.lv); recalc(m, false); Snd.play('level'); notify(t('levelUp', monName(m), m.lv)); for (const nw of learnset(m.id).filter(x => x.lv === m.lv)) await learnMove(m, nw); const ev = DEX[m.id - 1].evo; if (ev && m.lv >= ev.lv) await evolveTo(m, ev.to); autosave(); return G.bag[k] ? useItem(k, false) : openBag(false); }
    case 'mint': { const j = await choose(t('pickNature'), NATURES.map(nt => ({ html: `<span class="grow"><b>${natureName(nt)}</b><small>${nt.up ? `+${statLbl(nt.up)} / -${statLbl(nt.down)}` : t('natureNeutral')}</small></span>`, off: false })), t('back')); if (j < 0) return; m.nature = j; recalc(m, false); return done(t('natureSet', monName(m), natureName(NATURES[j]))); }
    case 'tm': { const d = MV[MVI[it.move]]; await learnMove(m, d); autosave(); return useItem(k, false); }
  }
}
function reviveFossil(k) { if (G.maxLoc < LOCI.cinnabar) return notify(L('A máquina que revive fósseis fica na Ilha Cinnabar.', 'The fossil machine is on Cinnabar Island.', 'La máquina de fósiles está en Isla Canela.')); const id = ITEMS[k].revive; takeItem(k); FXglow(); giveMon(id, 30); autosave(); eventCard(dexName(id), mimg({ id }, 'lg'), L('A máquina zumbe, a luz pisca, e algo que não respirava há milhões de anos espirra.', 'The machine hums, the light flickers, and something that has not breathed in millions of years sneezes.', 'La máquina zumba, la luz parpadea, y algo que no respiraba hace millones de años estornuda.'), [[t('continue2'), 'openBag(false)', 'red']]); }
const FXglow = () => Snd.play('evolve');

/* ---------- time ---------- */
function monRow(m, o = {}) {
  const tag = o.fn ? 'button' : 'div';
  return `<${tag} class="row mon ${m.hp <= 0 ? 'fnt' : ''} ${o.cls || ''}" ${o.attr || ''} ${o.off ? 'disabled' : ''} ${o.fn ? `onclick="${o.fn}"` : ''}>${mimg(m)}<span class="grow"><b>${shinyMk(m)}${monName(m)} <em>${NV()}${m.lv}</em> ${m.status ? statusTag(m.status) : ''}${m.dead ? `<span class="st" style="background:#333">${t('nuzTag')}</span>` : ''}</b>${hpBar(m)}<small>${m.hp}/${m.max} HP${o.note ? ' · ' + o.note : ''}</small></span>${o.end || ''}</${tag}>`;
}
function openParty(inB, forcedPick) {
  if (!inB) nav(1);
  const rows = G.party.map((m, i) => inB ? monRow(m, { fn: `battlePick(${i})`, off: m.hp <= 0 || m.dead || i === B.me, note: i === B.me ? t('inField') : m.types.map(TP).join('/') }) : monRow(m, { fn: `monDetail('p',${i})`, attr: `data-idx="${i}"`, note: m.types.map(TP).join('/'), end: G.party.length > 1 ? `<span class="grip" onclick="event.stopPropagation()" onpointerdown="dragRow(event,G.party,'openParty(false)')">${ic('grip')}</span>` : '' })).join('');
  panel(inB ? (forcedPick ? t('chooseNext') : t('switchTitle')) : t('team'), (inB ? '' : `<p class="hint">${L('O primeiro da lista entra em campo. Segure os pontinhos para reordenar.', 'The first on the list goes into battle. Hold the dots to reorder.', 'El primero de la lista entra en combate. Mantén los puntos para reordenar.')}</p>`) + rows, inB ? (forcedPick ? '' : backBtn("$('ovl').classList.remove('on')")) : `<div class="row2"><button class="btn" onclick="openPC()">${ic('box')}${t('pc')} (${G.box.length})</button><button class="btn" onclick="openAdvice()">${ic('chart')}${L('Análise', 'Analysis', 'Análisis')}</button></div>`, inB);
}
function battlePick(i) {
  const m = G.party[i]; if (!m || m.hp <= 0 || m.dead || i === B.me) return;
  if (B.pick) return B.pick(i); if (B.busy) return;
  const S = B.s.me; if (S.trap || S.mean) { $('ovl').classList.remove('on'); return notify(L(`${monName(cur())} está preso e não pode sair.`, `${monName(cur())} is trapped and cannot leave.`, `${monName(cur())} está atrapado.`)); } turn({ type: 'switch', i });
}
/* segurar e arrastar para reordenar (time e golpes) */
function dragRow(ev, arr, redraw) {
  ev.preventDefault(); ev.stopPropagation(); let i = +ev.currentTarget.closest('[data-idx]').dataset.idx; const mark = () => { const r = document.querySelector(`#mapOvl [data-idx="${i}"]`); if (r) r.classList.add('drag'); }; mark();
  const mv = e => { const el = document.elementFromPoint(e.clientX, e.clientY), r = el && el.closest('#mapOvl [data-idx]'); if (!r) return; const j = +r.dataset.idx; if (j !== i && arr[j]) { [arr[i], arr[j]] = [arr[j], arr[i]]; i = j; (0, eval)(redraw); mark(); } };
  const up = () => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); autosave(); (0, eval)(redraw); };
  document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
const catLabel = d => d.c === 's' ? t('catStatus') : d.c === 'f' ? t('catPhysical') : t('catSpecial');
/* descrição montada a partir dos dados do golpe */
function moveDesc(d) {
  const o = [], ST = k => STN[k] ? t(STN[k]) : k === 'acc' ? L('precisão', 'accuracy', 'precisión') : L('evasão', 'evasion', 'evasión'), U = {
    protect: ['Evita o ataque do turno.', "Blocks this turn's attack.", 'Evita el ataque del turno.'], detect: ['Evita o ataque do turno.', "Blocks this turn's attack.", 'Evita el ataque del turno.'], endure: ['Resiste com 1 HP.', 'Hangs on with 1 HP.', 'Resiste con 1 PS.'], substitute: ['Troca 1/4 do HP por um substituto.', 'Trades 1/4 HP for a substitute.', 'Cambia 1/4 de PS por un sustituto.'], rest: ['Dorme e recupera todo o HP.', 'Sleeps and restores all HP.', 'Duerme y recupera todos los PS.'], transform: ['Copia o adversário.', 'Copies the foe.', 'Copia al rival.'], metronome: ['Usa um golpe ao acaso.', 'Uses a random move.', 'Usa un movimiento al azar.'],
    'rain-dance': ['Chuva: Água mais forte por 5 turnos.', 'Rain: stronger Water for 5 turns.', 'Lluvia: Agua más fuerte 5 turnos.'], 'sunny-day': ['Sol: Fogo mais forte por 5 turnos.', 'Sun: stronger Fire for 5 turns.', 'Sol: Fuego más fuerte 5 turnos.'], reflect: ['Corta o dano físico pela metade.', 'Halves physical damage.', 'Reduce a la mitad el daño físico.'], 'light-screen': ['Corta o dano especial pela metade.', 'Halves special damage.', 'Reduce a la mitad el daño especial.'], haze: ['Zera todas as mudanças de atributo.', 'Resets all stat changes.', 'Elimina los cambios de atributos.'], roar: ['Expulsa o adversário.', 'Drives the foe away.', 'Ahuyenta al rival.'], whirlwind: ['Expulsa o adversário.', 'Drives the foe away.', 'Ahuyenta al rival.'], teleport: ['Foge de batalhas selvagens.', 'Flees wild battles.', 'Huye de combates salvajes.'], 'hyper-beam': ['Precisa descansar no turno seguinte.', 'Must recharge next turn.', 'Descansa el turno siguiente.'], 'seismic-toss': ['Dano igual ao nível.', 'Damage equals level.', 'Daño igual al nivel.'], 'night-shade': ['Dano igual ao nível.', 'Damage equals level.', 'Daño igual al nivel.'], 'super-fang': ['Tira metade do HP.', 'Halves HP.', 'Quita la mitad de PS.'], 'dragon-rage': ['Sempre causa 40 de dano.', 'Always deals 40 damage.', 'Siempre causa 40.'], 'sonic-boom': ['Sempre causa 20 de dano.', 'Always deals 20 damage.', 'Siempre causa 20.'], explosion: ['Quem usa desmaia.', 'The user faints.', 'El usuario se debilita.'], 'self-destruct': ['Quem usa desmaia.', 'The user faints.', 'El usuario se debilita.'], 'dream-eater': ['Só funciona se o alvo dorme.', 'Only works on a sleeping foe.', 'Solo si el rival duerme.'], 'belly-drum': ['Perde metade do HP, Ataque no máximo.', 'Halves HP, maxes Attack.', 'Pierde la mitad de PS, Ataque máximo.'], splash: ['Pula. Só isso.', 'Hops. That is all.', 'Salta. Nada más.'], counter: ['Devolve o golpe físico em dobro.', 'Returns physical damage doubled.', 'Devuelve el daño físico doble.']
  }[d.slug];
  if (U) o.push(U[LI()]); if (CHARGE[d.slug]) o.push(L('Carrega um turno, ataca no outro.', 'Charges one turn, strikes the next.', 'Carga un turno y ataca al siguiente.')); if (d.cat === 'ohko') o.push(L('Derruba de uma vez, se acertar.', 'One-hit KO if it lands.', 'Derriba de un golpe si acierta.'));
  if (d.pr > 0) o.push(L('Ataca primeiro.', 'Strikes first.', 'Ataca primero.')); if (d.hits) o.push(d.hits[0] === d.hits[1] ? L(`Acerta ${d.hits[0]} vezes.`, `Hits ${d.hits[0]} times.`, `Acierta ${d.hits[0]} veces.`) : L('Acerta de 2 a 5 vezes.', 'Hits 2 to 5 times.', 'Acierta de 2 a 5 veces.'));
  if (d.drain > 0) o.push(L('Recupera parte do dano.', 'Recovers part of the damage.', 'Recupera parte del daño.')); if (d.drain < 0) o.push(L('Quem usa sofre recuo.', 'The user takes recoil.', 'El usuario sufre retroceso.')); if (d.heal && !U) o.push(L(`Recupera ${d.heal}% do HP.`, `Restores ${d.heal}% HP.`, `Recupera ${d.heal}% de PS.`)); if (d.crit) o.push(L('Crítico fácil.', 'High critical rate.', 'Crítico frecuente.'));
  const pc = n => n && n < 100 && d.c !== 's' ? ` (${n}%)` : '';
  if (d.ail) { const n = { brn: ['Queima', 'Burns', 'Quema'], psn: ['Envenena', 'Poisons', 'Envenena'], par: ['Paralisa', 'Paralyzes', 'Paraliza'], slp: ['Faz dormir', 'Puts to sleep', 'Duerme'], frz: ['Congela', 'Freezes', 'Congela'], cnf: ['Confunde', 'Confuses', 'Confunde'], trap: ['Prende por alguns turnos', 'Traps for a few turns', 'Atrapa unos turnos'], seed: ['Suga HP a cada turno', 'Saps HP each turn', 'Drena PS cada turno'] }[d.ail[0]]; if (n) o.push(n[LI()] + pc(d.ail[1]) + '.'); }
  if (d.st) o.push(d.st.s.map(([k, n]) => `${n > 0 ? '+' : ''}${n} ${ST(k)}`).join(', ') + (d.st.self ? '' : L(' do alvo', ' on the foe', ' del rival')) + pc(d.st.ch) + '.'); if (d.fl) o.push(L('Pode assustar', 'May cause flinching', 'Puede amedrentar') + pc(d.fl) + '.');
  return o.join(' ') || L('Dano direto.', 'Direct damage.', 'Daño directo.');
}
const moveInfo = d => `${catLabel(d)}${d.p ? ` · ${t('power')} ${d.p}` : ''}${d.a ? ` · ${d.a}%` : ''}`;
const moveRow = x => { const d = MV[x.i]; return `<span class="grow"><b>${tg(d.t)} ${mvName(d)} ${x.max ? `<em>${x.pp}/${x.max}</em>` : ''}</b><small>${moveInfo(d)}</small><small>${moveDesc(d)}</small></span>`; };
function effPanel(types) {
  const g = { w: [], r: [], i: [] }; ALLT.forEach(a => { const e = eff(a, types); if (e === 0) g.i.push(tg(a)); else if (e > 1) g.w.push(tg(a) + (e === 4 ? '<small>×4</small>' : '')); else if (e < 1) g.r.push(tg(a)); });
  const row = (n, l) => `<div class="tags"><b>${n}</b>${l.length ? l.join('') : `<small>${t('nothing')}</small>`}</div>`; return row(t('weakTo'), g.w) + row(t('resists'), g.r) + row(t('immuneTo'), g.i);
}
const listOf = w => w === 'p' ? G.party : G.box;
function monDetail(w, i) {
  const m = listOf(w)[i]; if (!m) return openParty(false); nav(1);
  const a = need(m.id, m.lv), nx = need(m.id, m.lv + 1) - a, c = m.exp - a, nt = NATURES[m.nature || 0], evs = evoWays(m.id), statRow = k => `<div class="stat"><span class="${nt.up === k ? 'up' : nt.down === k ? 'dn' : ''}">${k === 'hp' ? 'HP' : statLbl(k)}</span><b>${k === 'hp' ? m.max : m[k]}</b>${bar((k === 'hp' ? m.max / 2 : m[k]) / (m.lv * 2.6 + 20) * 100, 'thin')}<small>IV ${m.iv[k]} · EV ${m.ev[k] || 0}</small></div>`;
  panel(`${shinyMk(m)}${monName(m)}`, `<div class="card hero" style="--c:${TINK[m.types[0]]}"><span class="spot">${mimg(m, 'lg')}</span><span class="grow"><b>#${String(m.id).padStart(3, '0')} ${dexName(m.id)} · ${NV()}${m.lv}</b><span>${m.types.map(tg).join(' ')}</span>${hpBar(m)}<small>${m.hp}/${m.max} HP ${m.status ? statusTag(m.status) : ''}</small>${m.lv < 100 ? bar(c / nx * 100, 'exp') + `<small>${t('expTo', c, nx, m.lv + 1)}</small>` : ''}</span></div>
    ${evs ? `<div class="card"><b>${L('Próxima forma', 'Next form', 'Siguiente forma')}</b><p>${evs}</p></div>` : ''}
    <div class="card"><b>${t('moves')}</b>${m.moves.map((x, j) => `<div class="row mv" data-idx="${j}">${moveRow(x)}<span class="grip" onpointerdown="dragRow(event,listOf('${w}')[${i}].moves,'monDetail(\\'${w}\\',${i})')">${ic('grip')}</span></div>`).join('')}<button class="btn" onclick="moveReminder('${w}',${i})">${t('moveReminder')}</button></div>
    <div class="card">${STATKEYS.map(statRow).join('')}<p>${t('natureLabel')}: <b>${natureName(nt)}</b> · ${t('abilityLabel')}: <b>${abName(m.ability)}</b></p><small>${ABIL[m.ability] ? bi(ABIL[m.ability].d) : ''}</small></div>
    <div class="card">${effPanel(m.types)}</div>
    <div class="row2"><button class="btn" onclick="nick('${w}',${i})">${t('setNick')}</button>${w === 'p' ? (G.party.length > 1 ? `<button class="btn" onclick="toBox(${i})">${L('Guardar no PC', 'Store in PC', 'Guardar en el PC')}</button>` : '') : `<button class="btn" onclick="pcWithdraw(${i})">${t('withdraw')}</button>`}</div>${w === 'b' ? `<button class="btn" onclick="pcRelease(${i})">${t('release')}</button>` : ''}`, backBtn(w === 'p' ? 'openParty(false)' : 'openPC()'));
}
function nick(w, i) { const m = listOf(w)[i]; modal(`<h3>${t('nickname')}</h3><input id="nickIn" maxlength="12" value="${esc(m.nick || '')}" placeholder="${esc(dexName(m.id))}"><p class="hint">${t('nickHint')}</p><div class="row2"><button class="btn red" onclick="listOf('${w}')[${i}].nick=cleanName($('nickIn').value)||null;closeModal();autosave();monDetail('${w}',${i})">${t('confirm')}</button><button class="btn" onclick="closeModal()">${t('back')}</button></div>`); $('nickIn').focus(); }
function toBox(i) { if (G.party.length < 2 || !G.party.some((m, j) => j !== i && m.hp > 0)) return notify(L('Alguém de pé precisa ficar no time.', 'Someone able to fight must stay.', 'Alguien en pie debe quedarse.')); G.box.push(G.party.splice(i, 1)[0]); autosave(); openParty(false); }
let boxSort = 'new';
function openPC(s) {
  if (s) boxSort = s; nav(1); const l = G.box.map((m, i) => [m, i]); if (boxSort === 'new') l.reverse(); else l.sort((a, b) => boxSort === 'lv' ? b[0].lv - a[0].lv : a[0].id - b[0].id);
  panel(`${t('pc')} · ${G.box.length}`, seg([['new', L('Recentes', 'Recent', 'Recientes')], ['lv', L('Nível', 'Level', 'Nivel')], ['id', L('Número', 'Number', 'Número')]], boxSort, v => `openPC(${v})`) + (l.map(([m, i]) => monRow(m, { fn: `monDetail('b',${i})`, note: m.types.map(TP).join('/') })).join('') || `<p class="hint">${t('pcEmpty')}</p>`), backBtn('openParty(false)'));
}
async function pcWithdraw(i) {
  if (G.party.length < 6) G.party.push(G.box.splice(i, 1)[0]);
  else { const j = await choose(L('Trocar por quem?', 'Swap with whom?', '¿Cambiar por quién?'), G.party.map(m => ({ html: mimg(m) + `<span class="grow"><b>${monName(m)} ${NV()}${m.lv}</b></span>` })), t('back')); if (j < 0) return; const x = G.party[j]; G.party[j] = G.box[i]; G.box[i] = x; }
  autosave(); openParty(false);
}
function pcRelease(i) { ask(t('releaseConfirm', monName(G.box[i])), () => { G.box.splice(i, 1); autosave(); openPC(); }, t('release')); }
/* qual golpe esquecer; -1 = nenhum */
function pickForget(m, nw) { return choose(`${monName(m)}: ${mvName(nw)}`, [...m.moves.map(x => ({ html: moveRow(x) }))], t('learnSkip')).then(j => j).finally(() => { }); }
async function moveReminder(w, i) {
  const m = listOf(w)[i], l = learnset(m.id).filter(d => d.lv <= m.lv && !m.moves.some(x => x.i === d.i)).filter((d, j, a) => a.findIndex(q => q.i === d.i) === j);
  if (!l.length) return notify(L('Ele já sabe tudo que podia.', 'It already knows all it can.', 'Ya sabe todo lo que podía.'));
  const j = await choose(t('reminderHint', monName(m)), l.map(d => ({ html: moveRow({ i: d.i }) })), t('back')); if (j < 0) return; await learnMove(m, l[j]); autosave(); monDetail(w, i);
}

/* ---------- Pokédex ---------- */
const goalReady = () => G && DEX_GOALS.some(g => dexCount() >= g.n && !G.goals[g.n]);
const goalText = g => g.item ? `${bi(ITEMS[g.item[0]].n)} ×${g.item[1]}` : g.mon === 'starter' ? L('outro inicial', 'another starter', 'otro inicial') : g.mon === 'hitmon' ? 'Hitmonlee / Hitmonchan' : g.mon ? dexName(g.mon) : L('Amuleto Brilhante (shinies 8x)', 'Shiny Charm (8x shinies)', 'Amuleto Iris (shinies x8)');
let dexTab = 'all';
function openDex(tab) {
  if (tab) dexTab = tab; nav(2); const n = dexCount(), g = DEX_GOALS.find(x => !G.goals[x.n]), here = new Set(wildTable(LOC[G.loc]).map(x => x[0]));
  const l = DEX.filter(p => dexTab === 'all' || dexTab === 'miss' && !G.caught[p.id] || dexTab === 'here' && here.has(p.id));
  panel(`${t('dex')} · ${n}/151`, `${bar(n / 1.51, 'exp')}${g ? `<div class="card goal"><span class="grow"><b>${L('Meta', 'Goal', 'Meta')}: ${g.n}</b><small>${L('Prêmio', 'Reward', 'Premio')}: ${goalText(g)}</small></span>${n >= g.n ? `<button class="btn red" onclick="claim(${g.n})">${L('Receber', 'Claim', 'Recibir')}</button>` : `<em>${L('faltam', 'left:', 'faltan')} ${g.n - n}</em>`}</div>` : ''}
    ${seg([['all', L('Todos', 'All', 'Todos')], ['miss', L('Faltam', 'Missing', 'Faltan')], ['here', L('Nesta área', 'In this area', 'En esta zona')]], dexTab, v => `openDex(${v})`)}<div class="dexgrid">${l.map(p => `<button class="${G.caught[p.id] ? 'got' : G.seen[p.id] ? 'saw' : 'unk'}" onclick="dexEntry(${p.id})">${mimg({ id: p.id }, '', true)}<small>${String(p.id).padStart(3, '0')}</small></button>`).join('')}</div>`);
}
async function claim(n) {
  const g = DEX_GOALS.find(x => x.n === n); if (!g || dexCount() < n || G.goals[n]) return;
  if (g.item) { G.bag[g.item[0]] = (G.bag[g.item[0]] || 0) + g.item[1]; notify(`${goalText(g)}`); }
  else if (g.charm) { G.charm = true; notify(goalText(g)); }
  else {
    let ids = g.mon === 'starter' ? [1, 4, 7].filter(x => !G.caught[x]) : g.mon === 'hitmon' ? [106, 107].filter(x => !G.caught[x]) : [g.mon]; if (!ids.length) ids = g.mon === 'starter' ? [1, 4, 7] : [106, 107];
    let j = 0; if (ids.length > 1) { j = await choose(t('pickGift'), ids.map(id => ({ html: mimg({ id }) + `<span class="grow"><b>${dexName(id)}</b></span>` })), t('back')); if (j < 0) return; }
    if (G.goals[n]) return; giveMon(ids[j], g.mon === 151 ? 30 : clamp(Math.round(n / 3), 5, 30));
  }
  G.goals[n] = 1; Snd.play('caught'); autosave(); openDex(); if (dexCount() >= 151) storyTick();
}
const stoneName = s => bi((Object.values(ITEMS).find(i => i.stone === s) || { n: { pt: s, en: s, es: s } }).n);
function evoWays(id) { const e = DEX[id - 1].evo, s = STONE_EVO[id], nm = x => G.seen[x] ? dexName(x) : '???', o = []; if (e) o.push(L(`${nm(e.to)} no nível ${e.lv}`, `${nm(e.to)} at level ${e.lv}`, `${nm(e.to)} en nivel ${e.lv}`)); for (const k in s || {}) o.push(L(`${nm(s[k])} com ${stoneName(k)}`, `${nm(s[k])} with ${stoneName(k)}`, `${nm(s[k])} con ${stoneName(k)}`)); return o.join(' · '); }
/* todas as formas de conseguir uma espécie, para a Pokédex nunca virar adivinhação */
function dexSources(id) {
  const o = [], champ = isChamp();
  LOC.forEach((l, i) => {
    const nm = i <= G.maxLoc ? bi(l.n) : L('área ainda não visitada', 'area not visited yet', 'zona aún no visitada'), w = l.w.find(x => x[0] === id), wp = l.wp.find(x => x[0] === id), sum = l.w.reduce((a, x) => a + x[1], 0);
    if (w) o.push([i <= G.maxLoc ? 0 : 3, `${nm} (${Math.max(1, Math.round(w[1] / sum * 100))}%)`]); if (wp) o.push([champ ? 0 : 2, `${bi(l.n)}, ${L('depois da Liga', 'after the League', 'después de la Liga')}`]);
    l.ev.forEach(e => { if (e.id === id || e.ids && e.ids.includes(id)) o.push([i <= G.maxLoc ? 0 : 3, nm]); });
  });
  const p = PREVO[id]; if (p) o.push([1, p.stone ? L(`${dexName(p.from)} com ${stoneName(p.stone)}`, `${dexName(p.from)} with ${stoneName(p.stone)}`, `${dexName(p.from)} con ${stoneName(p.stone)}`) : L(`${dexName(p.from)} no nível ${p.lv}`, `${dexName(p.from)} at level ${p.lv}`, `${dexName(p.from)} en nivel ${p.lv}`)]);
  const f = { 138: 'helixfossil', 140: 'domefossil', 142: 'oldamber' }[id]; if (f) o.push([1, L(`${bi(ITEMS[f].n)}, na máquina de Cinnabar`, `${bi(ITEMS[f].n)}, at the Cinnabar machine`, `${bi(ITEMS[f].n)}, en la máquina de Canela`)]);
  DEX_GOALS.forEach(g => { if (!G.goals[g.n] && (g.mon === id || g.mon === 'starter' && [1, 4, 7].includes(id) || g.mon === 'hitmon' && [106, 107].includes(id))) o.push([1, L(`Meta de ${g.n} registros`, `${g.n} entries goal`, `Meta de ${g.n} registros`)]); });
  const s = [...new Set(o.sort((a, b) => a[0] - b[0]).map(x => x[1]))]; return s.length ? s : [L('Escolha do inicial', 'Starter choice', 'Elección del inicial')];
}
function dexEntry(id) {
  nav(2); const p = DEX[id - 1], s = G.seen[id], c = G.caught[id], here = !!wildTable(LOC[G.loc]).find(x => x[0] === id);
  panel(`#${String(id).padStart(3, '0')} ${s ? dexName(id) : '???'}`, `<div class="card hero col" style="--c:${s ? TINK[p.types[0]] : '#3a4060'}"><span class="spot">${mimg({ id }, 'lg' + (s ? '' : ' sil'))}</span>${s ? `<span>${p.types.map(tg).join(' ')}</span>` : ''}${s && LANG === 'pt' ? `<p>${DEX_DESC[id] || ''}</p>` : ''}${s ? `<button class="btn" onclick="Snd.cry(${id})">${L('Ouvir', 'Listen', 'Escuchar')}</button>` : ''}</div>
    <div class="card"><b>${L('Como conseguir', 'How to get it', 'Cómo conseguirlo')}</b><ul>${dexSources(id).map(x => `<li>${x}</li>`).join('')}</ul>${evoWays(id) ? `<b>${L('Evolui para', 'Evolves into', 'Evoluciona a')}</b><p>${evoWays(id)}</p>` : ''}${here ? `<button class="btn" onclick="openArea()">${ic('find')}${L('Vive nesta área', 'Lives in this area', 'Vive en esta zona')}</button>` : ''}</div>
    ${c ? `<div class="card">${STATKEYS.map(k => `<div class="stat"><span>${k === 'hp' ? 'HP' : statLbl(k)}</span><b>${p.base[k]}</b>${bar(p.base[k] / 1.6, 'thin')}</div>`).join('')}</div><div class="card">${effPanel(p.types)}</div>` : `<p class="hint">${t('notRegistered')}</p>`}`, `<div class="row3"><button class="btn" ${id > 1 ? '' : 'disabled'} onclick="dexEntry(${id - 1})">‹</button>${backBtn('openDex()')}<button class="btn" ${id < 151 ? '' : 'disabled'} onclick="dexEntry(${id + 1})">›</button></div>`);
}

/* ---------- menus da batalha ---------- */
const effAllowed = () => { if (!OPT.effHint) return false; const m = G.rules.effMode; return m === 'always' || B.known || m === 'seen' && B.wasSeen; };
function menuLock() { $('menu').innerHTML = '<div class="wait">…</div>'; }
function menuMain() {
  if (!B || B.over || B.busy) return;
  $('menu').innerHTML = `<div class="grid2"><button class="btn red big" onclick="menuMoves()">${t('fight')}</button><button class="btn big" onclick="openBag(true)">${t('bag')}</button><button class="btn big" onclick="openParty(true)">${t('switchMon')}</button><button class="btn big" onclick="tryRun()">${B.wild ? t('run') : t('giveUp')}</button></div>
    <div class="quick">${B.wild ? quickBall() : ''}<button class="btn sm" onclick="showAnalysis()">${ic('info')}${t('info')}</button><button class="btn sm" onclick="cycleSpeed()">${OPT.speed}x</button></div>`;
}
/* melhor bola à mão, a um toque */
function quickBall() { const k = ['ultra', 'great', 'ball'].find(x => G.bag[x] > 0); return k ? `<button class="btn sm" onclick="useItem('${k}',true)">${itemImg(k)}×${G.bag[k]}</button>` : ''; }
function cycleSpeed() { OPT.speed = SPEEDS[(SPEEDS.indexOf(OPT.speed) + 1) % SPEEDS.length]; applySpeed(); saveOpts(); menuMain(); }
function menuMoves() {
  if (!B || B.over || B.busy) return; const l = usable('me'); if (!l.length) return turn({ type: 'move', i: -1 });
  $('menu').innerHTML = `<div class="grid2">${movesOf('me').map((x, i) => { const d = MV[x.i], e = typeMul(d, 'foe'); const mk = effAllowed() && d.c !== 's' ? `<span class="eff ${e > 1 ? 'hi' : e === 0 ? 'no' : e < 1 ? 'lo' : ''}">${e === 1 ? '' : '×' + ({ .5: '½', .25: '¼' }[e] || e)}</span>` : ''; return `<button class="btn move" style="--c:${TINK[d.t] || '#666'}" ${l.includes(i) ? '' : 'disabled'} onclick="turn({type:'move',i:${i}})"><b>${mvName(d)}</b><small>${TP(d.t)} · ${d.c === 's' ? catLabel(d) : d.p || '—'}<em class="${x.pp <= x.max / 4 ? 'low' : ''}">${x.pp}/${x.max}</em></small>${mk}</button>`; }).join('')}</div>
    <div class="quick"><button class="btn sm" onclick="B.busy||menuMain()">${t('back')}</button><button class="btn sm" onclick="moveSheet()">${ic('info')}${L('Detalhes', 'Details', 'Detalles')}</button></div>`;
}
function moveSheet() { modal(`<h3>${t('moves')}</h3><div class="opts">${movesOf('me').map(x => `<div class="row">${moveRow(x)}</div>`).join('')}</div><button class="btn red" onclick="closeModal()">${t('ok')}</button>`); }
function showAnalysis() { const f = B.foe; panel(t('analysis', monName(f)), `<div class="card hero" style="--c:${TINK[f.types[0]]}"><span class="spot">${mimg(f, 'lg')}</span><span class="grow"><b>${monName(f)} · ${NV()}${f.lv}</b><span>${typesOf('foe').map(tg).join(' ')}</span>${hpBar(f)}</span></div><div class="card">${B.known ? effPanel(typesOf('foe')) : `<p>${t('notRegistered')}</p>`}</div>`, backBtn("$('ovl').classList.remove('on')"), true); }
function tryRun() { if (B.busy) return; if (B.wild) return turn({ type: 'run' }); ask(t('forfeitConfirm'), async () => { if (B.busy || B.over) return; B.busy = true; menuLock(); await say(t('forfeitMsg')); await blackout(); }, t('giveUp')); }

/* ---------- arranque ---------- */
function boot() {
  loadOpts(); refreshTitle(); show('title'); Net.start();
  $('battle').addEventListener('pointerdown', e => { if (skipWait && !e.target.closest('button,.ovl,.toast')) skipWait(); });
  let rz = 0; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if ($('title').classList.contains('on')) paintTitle(); if (B && !B.over) { paintField(LOC[G.loc].bg); drawMon('me'); drawMon('foe'); } }, 200); });
}
boot();
