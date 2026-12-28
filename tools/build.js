/* Gera js/gamedata.js (golpes, captura, XP) a partir de data/ e o index-poke.html (tudo em um arquivo).
   Uso: node tools/build.js */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/^\uFEFF/, '');
const json = n => JSON.parse(read(`data/${n}.json`));

const AIL = { burn: 'brn', poison: 'psn', paralysis: 'par', sleep: 'slp', freeze: 'frz', confusion: 'cnf', trap: 'trap', 'leech-seed': 'seed', yawn: 'yawn', nightmare: 'nightmare', ingrain: 'ingrain', 'perish-song': 'perish' };
const STAT = { attack: 'atk', defense: 'def', 'special-attack': 'spa', 'special-defense': 'spd', speed: 'spe', accuracy: 'acc', evasion: 'eva' };
const names = {};
read('data/move_names.txt').split(/\r?\n/).filter(Boolean).forEach(l => { const [s, pt, es] = l.split('|'); names[s] = [pt, es]; });

const moves = {};
for (const m of Object.values(json('moves'))) {
  const o = { t: m.type, pp: m.pp, p: m.power || 0, a: m.accuracy || 0 }, x = m.meta || {}, cat = x.category ? x.category.name : 'unique';
  if (m.priority) o.pr = m.priority;
  o.cat = cat;
  const ail = x.ailment && AIL[x.ailment.name];
  if (ail) o.ail = [ail, x.ailment_chance || 100];
  if (m.stat_changes.length) {
    const self = cat === 'damage-raise' || (cat !== 'damage-lower' && /user/.test(m.target));
    o.st = { self, ch: x.stat_chance || 100, s: m.stat_changes.map(c => [STAT[c.stat.name], c.change]) };
  }
  if (x.min_hits) o.hits = [x.min_hits, x.max_hits];
  if (x.drain) o.drain = x.drain;
  if (x.healing) o.heal = x.healing;
  if (x.crit_rate) o.crit = x.crit_rate;
  if (x.flinch_chance) o.fl = x.flinch_chance;
  if (names[m.name]) o.n = names[m.name];
  moves[m.name] = o;
}
const mons = json('pokemon');
fs.writeFileSync(path.join(root, 'js/gamedata.js'),
  '/* Gerado por tools/build.js a partir de data/. Não edite à mão. */\n' +
  `const GD_MOVES = ${JSON.stringify(moves)};\n` +
  `const GD_CATCH = ${JSON.stringify(mons.map(p => p.catch_rate))};\n` +
  `const GD_EXP = ${JSON.stringify(mons.map(p => p.base_exp))};\n` +
  `const GD_GROW = ${JSON.stringify(mons.map(p => p.growth_rate))};\n`);

let html = read('index.html');
html = html.replace(/<link rel="stylesheet" href="css\/style\.css">/, () => `<style>\n${read('css/style.css')}\n</style>`);
html = html.replace(/<script src="(js\/[^"]+)"><\/script>/g, (_, f) => `<script>\n${read(f).replace(/<\/script/gi, '<\\/script')}\n</script>`);
fs.writeFileSync(path.join(root, 'index-poke.html'), html);
console.log('ok:', Object.keys(moves).length, 'golpes,', mons.length, 'espécies');
