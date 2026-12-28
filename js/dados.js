/* =========================================================================
   151 POKÉMON — nome | tipos | hp,atk,def,spa,spd,spe | evolui,nível | nome japonês
   evoluções por pedra ficam em STONE_EVO (sem nível)
   ========================================================================= */
const RAW = [
  "Bulbasaur|grass,poison|45,49,49,65,65,45|2,16|Fushigidane",
  "Ivysaur|grass,poison|60,62,63,80,80,60|3,32|Fushigisou",
  "Venusaur|grass,poison|80,82,83,100,100,80||Fushigibana",
  "Charmander|fire|39,52,43,60,50,65|5,16|Hitokage",
  "Charmeleon|fire|58,64,58,80,65,80|6,36|Lizardo",
  "Charizard|fire,flying|78,84,78,109,85,100||Lizardon",
  "Squirtle|water|44,48,65,50,64,43|8,16|Zenigame",
  "Wartortle|water|59,63,80,65,80,58|9,36|Kameil",
  "Blastoise|water|79,83,100,85,105,78||Kamex",
  "Caterpie|bug|45,30,35,20,20,45|11,7|Caterpie",
  "Metapod|bug|50,20,55,25,25,30|12,10|Trancell",
  "Butterfree|bug,flying|60,45,50,90,80,70||Butterfree",
  "Weedle|bug,poison|40,35,30,20,20,50|14,7|Beedle",
  "Kakuna|bug,poison|45,25,50,25,25,35|15,10|Cocoon",
  "Beedrill|bug,poison|65,90,40,45,80,75||Spear",
  "Pidgey|normal,flying|40,45,40,35,35,56|17,18|Poppo",
  "Pidgeotto|normal,flying|63,60,55,50,50,71|18,36|Pigeon",
  "Pidgeot|normal,flying|83,80,75,70,70,101||Pigeot",
  "Rattata|normal|30,56,35,25,35,72|20,20|Koratta",
  "Raticate|normal|55,81,60,50,70,97||Ratta",
  "Spearow|normal,flying|40,60,30,31,31,70|22,20|Onisuzume",
  "Fearow|normal,flying|65,90,65,61,61,100||Onidrill",
  "Ekans|poison|35,60,44,40,54,55|24,22|Arbo",
  "Arbok|poison|60,95,69,65,79,80||Arbok",
  "Pikachu|electric|35,55,40,50,50,90||Pikachu",
  "Raichu|electric|60,90,55,90,80,110||Raichu",
  "Sandshrew|ground|50,75,85,20,30,40|28,22|Sand",
  "Sandslash|ground|75,100,110,45,55,65||Sandpan",
  "Nidoran♀|poison|55,47,52,40,40,41|30,16|Nidoran",
  "Nidorina|poison|70,62,67,55,55,56||Nidorina",
  "Nidoqueen|poison,ground|90,92,87,75,85,76||Nidoqueen",
  "Nidoran♂|poison|46,57,40,40,40,50|33,16|Nidoran",
  "Nidorino|poison|61,72,57,55,55,65||Nidorino",
  "Nidoking|poison,ground|81,102,77,85,75,85||Nidoking",
  "Clefairy|fairy|70,45,48,60,65,35||Pippi",
  "Clefable|fairy|95,70,73,95,90,60||Pixy",
  "Vulpix|fire|38,41,40,50,65,65||Rokon",
  "Ninetales|fire|73,76,75,81,100,100||Kyukon",
  "Jigglypuff|normal,fairy|115,45,20,45,25,20||Purin",
  "Wigglytuff|normal,fairy|140,70,45,85,50,45||Pukurin",
  "Zubat|poison,flying|40,45,35,30,40,55|42,22|Zubat",
  "Golbat|poison,flying|75,80,70,65,75,90||Golbat",
  "Oddish|grass,poison|45,50,55,75,65,30|44,21|Nazonokusa",
  "Gloom|grass,poison|60,65,70,85,75,40||Kusaihana",
  "Vileplume|grass,poison|75,80,85,110,90,50||Ruffresia",
  "Paras|bug,grass|35,70,55,45,55,25|47,24|Paras",
  "Parasect|bug,grass|60,95,80,60,80,30||Parasect",
  "Venonat|bug,poison|60,55,50,40,55,45|49,31|Kongpang",
  "Venomoth|bug,poison|70,65,60,90,75,90||Morphon",
  "Diglett|ground|10,55,25,35,45,95|51,26|Digda",
  "Dugtrio|ground|35,100,50,50,70,120||Dugtrio",
  "Meowth|normal|40,45,35,40,40,90|53,28|Nyarth",
  "Persian|normal|65,70,60,65,65,115||Persian",
  "Psyduck|water|50,52,48,65,50,55|55,33|Koduck",
  "Golduck|water|80,82,78,95,80,85||Golduck",
  "Mankey|fighting|40,80,35,35,45,70|57,28|Mankey",
  "Primeape|fighting|65,105,60,60,70,95||Okorizaru",
  "Growlithe|fire|55,70,45,70,50,60||Gardie",
  "Arcanine|fire|90,110,80,100,80,95||Windie",
  "Poliwag|water|40,50,40,40,40,90|61,25|Nyoromo",
  "Poliwhirl|water|65,65,65,50,50,90||Nyorozo",
  "Poliwrath|water,fighting|90,95,95,70,90,70||Nyorobon",
  "Abra|psychic|25,20,15,105,55,90|64,16|Casey",
  "Kadabra|psychic|40,35,30,120,70,105|65,37|Yungerer",
  "Alakazam|psychic|55,50,45,135,95,120||Foodin",
  "Machop|fighting|70,80,50,35,35,35|67,28|Wanriky",
  "Machoke|fighting|80,100,70,50,60,45|68,40|Goriky",
  "Machamp|fighting|90,130,80,65,85,55||Kairiky",
  "Bellsprout|grass,poison|50,75,35,70,30,40|70,21|Madatsubomi",
  "Weepinbell|grass,poison|65,90,50,85,45,55||Utsudon",
  "Victreebel|grass,poison|80,105,65,100,70,70||Utsubot",
  "Tentacool|water,poison|40,40,35,50,100,70|73,30|Menokurage",
  "Tentacruel|water,poison|80,70,65,80,120,100||Dokukurage",
  "Geodude|rock,ground|40,80,100,30,30,20|75,25|Isitsubute",
  "Graveler|rock,ground|55,95,115,45,45,35|76,40|Golone",
  "Golem|rock,ground|80,120,130,55,65,45||Golonya",
  "Ponyta|fire|50,85,55,65,65,90|78,40|Ponyta",
  "Rapidash|fire|65,100,70,80,80,105||Gallop",
  "Slowpoke|water,psychic|90,65,65,40,40,15|80,37|Yadon",
  "Slowbro|water,psychic|95,75,110,100,80,30||Yadoran",
  "Magnemite|electric,steel|25,35,70,95,55,45|82,30|Coil",
  "Magneton|electric,steel|50,60,95,120,70,70||Rarecoil",
  "Farfetch'd|normal,flying|52,90,55,58,62,60||Kamonegi",
  "Doduo|normal,flying|35,85,45,35,35,75|85,31|Dodo",
  "Dodrio|normal,flying|60,110,70,60,60,110||Dodorio",
  "Seel|water|65,45,55,45,70,45|87,34|Pawou",
  "Dewgong|water,ice|90,70,80,70,95,70||Jugon",
  "Grimer|poison|80,80,50,40,50,25|89,38|Betbeter",
  "Muk|poison|105,105,75,65,100,50||Betbeton",
  "Shellder|water|30,65,100,45,25,40||Shellder",
  "Cloyster|water,ice|50,95,180,85,45,70||Parshen",
  "Gastly|ghost,poison|30,35,30,100,35,80|93,25|Ghos",
  "Haunter|ghost,poison|45,50,45,115,55,95|94,40|Ghost",
  "Gengar|ghost,poison|60,65,60,130,75,110||Gengar",
  "Onix|rock,ground|35,45,160,30,45,70||Iwark",
  "Drowzee|psychic|60,48,45,43,90,42|97,26|Sleepe",
  "Hypno|psychic|85,73,70,73,115,67||Sleeper",
  "Krabby|water|30,105,90,25,25,50|99,28|Crab",
  "Kingler|water|55,130,115,50,50,75||Kingler",
  "Voltorb|electric|40,30,50,55,55,100|101,30|Biriridama",
  "Electrode|electric|60,50,70,80,80,150||Marumine",
  "Exeggcute|grass,psychic|60,40,80,60,45,40||Tamatama",
  "Exeggutor|grass,psychic|95,95,85,125,75,55||Nassy",
  "Cubone|ground|50,50,95,40,50,35|105,28|Karakara",
  "Marowak|ground|60,80,110,50,80,45||Garagara",
  "Hitmonlee|fighting|50,120,53,35,110,87||Sawamular",
  "Hitmonchan|fighting|50,105,79,35,110,76||Ebiwalar",
  "Lickitung|normal|90,55,75,60,75,30||Beroringa",
  "Koffing|poison|40,65,95,60,45,35|110,35|Dogars",
  "Weezing|poison|65,90,120,85,70,60||Matadogas",
  "Rhyhorn|ground,rock|80,85,95,30,30,25|112,42|Sihorn",
  "Rhydon|ground,rock|105,130,120,45,45,40||Sidon",
  "Chansey|normal|250,5,5,35,105,50||Lucky",
  "Tangela|grass|65,55,115,100,40,60||Monjara",
  "Kangaskhan|normal|105,95,80,40,80,90||Garura",
  "Horsea|water|30,40,70,70,25,60|117,32|Tattu",
  "Seadra|water|55,65,95,95,45,85||Seadra",
  "Goldeen|water|45,67,60,35,50,63|119,33|Tosakinto",
  "Seaking|water|80,92,65,65,80,68||Azumao",
  "Staryu|water|30,45,55,70,55,85||Hitodeman",
  "Starmie|water,psychic|60,75,85,100,85,115||Starmie",
  "Mr. Mime|psychic,fairy|40,45,65,100,120,90||Barrierd",
  "Scyther|bug,flying|70,110,80,55,80,105||Strike",
  "Jynx|ice,psychic|65,50,35,115,95,95||Rougela",
  "Electabuzz|electric|65,83,57,95,85,105||Eleboo",
  "Magmar|fire|65,95,57,100,85,93||Boober",
  "Pinsir|bug|65,125,100,55,70,85||Kailios",
  "Tauros|normal|75,100,95,40,70,110||Kentauros",
  "Magikarp|water|20,10,55,15,20,80|130,20|Koiking",
  "Gyarados|water,flying|95,125,79,60,100,81||Gyarados",
  "Lapras|water,ice|130,85,80,85,95,60||Laplace",
  "Ditto|normal|48,48,48,48,48,48||Metamon",
  "Eevee|normal|55,55,50,45,65,55||Eievui",
  "Vaporeon|water|130,65,60,110,95,65||Showers",
  "Jolteon|electric|65,65,60,110,95,130||Thunders",
  "Flareon|fire|65,130,60,95,110,65||Booster",
  "Porygon|normal|65,60,70,85,75,40||Porygon",
  "Omanyte|rock,water|35,40,100,90,55,35|139,40|Omnite",
  "Omastar|rock,water|70,60,125,115,70,55||Omstar",
  "Kabuto|rock,water|30,80,90,55,45,55|141,40|Kabuto",
  "Kabutops|rock,water|60,115,105,65,70,80||Kabutops",
  "Aerodactyl|rock,flying|80,105,65,60,75,130||Ptera",
  "Snorlax|normal|160,110,65,65,110,30||Kabigon",
  "Articuno|ice,flying|90,85,100,95,125,85||Freezer",
  "Zapdos|electric,flying|90,90,85,125,90,100||Thunder",
  "Moltres|fire,flying|90,100,90,125,85,90||Fire",
  "Dratini|dragon|41,64,45,50,50,50|148,30|Miniryu",
  "Dragonair|dragon|61,84,65,70,70,70|149,55|Hakuryu",
  "Dragonite|dragon,flying|91,134,95,100,100,80||Kairyu",
  "Mewtwo|psychic|106,110,90,154,90,130||Mewtwo",
  "Mew|psychic|100,100,100,100,100,100||Mew"
];
const DEX = RAW.map((s, i) => {
  const p = s.split('|'), st = p[2].split(',').map(Number), ev = p[3] ? p[3].split(',').map(Number) : null;
  return {
    id: i + 1, name: p[0], ja: p[4] || p[0], types: p[1].split(','),
    base: { hp: st[0], atk: st[1], def: st[2], spa: st[3], spd: st[4], spe: st[5] },
    bst: st.reduce((a, b) => a + b, 0), evo: ev ? { to: ev[0], lv: ev[1] } : null
  };
});
/* nome exibido conforme PKLANG (PT e ES usam os nomes globais, iguais ao inglês) */
function dexName(id) { const p = DEX[id - 1]; return PKLANG === 'ja' ? p.ja : p.name; }

/* evoluções por pedra: id -> {pedra: idAlvo} */
const TM_COMPAT = {"1":["toxic","giga-drain"],"2":["toxic","giga-drain"],"3":["earthquake","toxic","giga-drain"],"4":["toxic","fire-blast"],"5":["toxic","fire-blast"],"6":["earthquake","toxic","fire-blast"],"7":["toxic","water-pulse"],"8":["toxic","water-pulse"],"9":["earthquake","toxic","water-pulse"],"10":[],"11":[],"12":["toxic","giga-drain"],"13":[],"14":[],"15":["toxic","giga-drain"],"16":["toxic"],"17":["toxic"],"18":["toxic"],"19":["toxic","shock-wave"],"20":["toxic","shock-wave"],"21":["toxic"],"22":["toxic"],"23":["earthquake","toxic","giga-drain"],"24":["earthquake","toxic","giga-drain"],"25":["toxic","shock-wave"],"26":["toxic","shock-wave"],"27":["earthquake","toxic","rock-tomb"],"28":["earthquake","toxic","rock-tomb"],"29":["toxic","shock-wave","water-pulse"],"30":["toxic","shock-wave","water-pulse"],"31":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"32":["toxic","shock-wave","water-pulse"],"33":["toxic","shock-wave","water-pulse"],"34":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"35":["toxic","fire-blast","calm-mind","shock-wave","water-pulse"],"36":["toxic","fire-blast","calm-mind","shock-wave","water-pulse"],"37":["toxic","fire-blast"],"38":["toxic","fire-blast"],"39":["toxic","fire-blast","shock-wave","water-pulse"],"40":["toxic","fire-blast","shock-wave","water-pulse"],"41":["toxic","giga-drain"],"42":["toxic","giga-drain"],"43":["toxic","giga-drain"],"44":["toxic","giga-drain"],"45":["toxic","giga-drain"],"46":["toxic","giga-drain"],"47":["toxic","giga-drain"],"48":["toxic","giga-drain"],"49":["toxic","giga-drain"],"50":["earthquake","toxic","rock-tomb"],"51":["earthquake","toxic","rock-tomb"],"52":["toxic","shock-wave","water-pulse"],"53":["toxic","shock-wave","water-pulse"],"54":["toxic","calm-mind","water-pulse"],"55":["toxic","calm-mind","water-pulse"],"56":["earthquake","toxic","rock-tomb"],"57":["earthquake","toxic","rock-tomb"],"58":["toxic","fire-blast"],"59":["toxic","fire-blast"],"60":["toxic","water-pulse"],"61":["earthquake","toxic","water-pulse"],"62":["earthquake","toxic","rock-tomb","water-pulse"],"63":["toxic","calm-mind","shock-wave"],"64":["toxic","calm-mind","shock-wave"],"65":["toxic","calm-mind","shock-wave"],"66":["earthquake","toxic","fire-blast","rock-tomb"],"67":["earthquake","toxic","fire-blast","rock-tomb"],"68":["earthquake","toxic","fire-blast","rock-tomb"],"69":["toxic","giga-drain"],"70":["toxic","giga-drain"],"71":["toxic","giga-drain"],"72":["toxic","giga-drain","water-pulse"],"73":["toxic","giga-drain","water-pulse"],"74":["earthquake","toxic","fire-blast","rock-tomb"],"75":["earthquake","toxic","fire-blast","rock-tomb"],"76":["earthquake","toxic","fire-blast","rock-tomb"],"77":["toxic","fire-blast"],"78":["toxic","fire-blast"],"79":["earthquake","toxic","fire-blast","calm-mind","water-pulse"],"80":["earthquake","toxic","fire-blast","calm-mind","water-pulse"],"81":["toxic","shock-wave"],"82":["toxic","shock-wave"],"83":["toxic"],"84":["toxic"],"85":["toxic"],"86":["toxic","water-pulse"],"87":["toxic","water-pulse"],"88":["toxic","fire-blast","giga-drain","rock-tomb","shock-wave"],"89":["toxic","fire-blast","giga-drain","rock-tomb","shock-wave"],"90":["toxic","water-pulse"],"91":["toxic","water-pulse"],"92":["toxic","giga-drain"],"93":["toxic","giga-drain"],"94":["toxic","giga-drain"],"95":["earthquake","toxic","rock-tomb"],"96":["toxic","calm-mind"],"97":["toxic","calm-mind"],"98":["toxic","rock-tomb","water-pulse"],"99":["toxic","rock-tomb","water-pulse"],"100":["toxic","shock-wave"],"101":["toxic","shock-wave"],"102":["toxic","giga-drain"],"103":["toxic","giga-drain"],"104":["earthquake","toxic","fire-blast","rock-tomb"],"105":["earthquake","toxic","fire-blast","rock-tomb"],"106":["earthquake","toxic","rock-tomb"],"107":["earthquake","toxic","rock-tomb"],"108":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"109":["toxic","fire-blast","shock-wave"],"110":["toxic","fire-blast","shock-wave"],"111":["earthquake","toxic","fire-blast","rock-tomb","shock-wave"],"112":["earthquake","toxic","fire-blast","rock-tomb","shock-wave"],"113":["earthquake","toxic","fire-blast","rock-tomb","calm-mind","shock-wave","water-pulse"],"114":["toxic","giga-drain"],"115":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"116":["toxic","water-pulse"],"117":["toxic","water-pulse"],"118":["toxic","water-pulse"],"119":["toxic","water-pulse"],"120":["toxic","water-pulse"],"121":["toxic","water-pulse"],"122":["toxic","calm-mind","shock-wave"],"123":["toxic"],"124":["toxic","calm-mind","water-pulse"],"125":["toxic","shock-wave"],"126":["toxic","fire-blast"],"127":["earthquake","toxic","rock-tomb"],"128":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"129":[],"130":["earthquake","toxic","fire-blast","water-pulse"],"131":["toxic","shock-wave","water-pulse"],"132":[],"133":["toxic"],"134":["toxic","water-pulse"],"135":["toxic","shock-wave"],"136":["toxic","fire-blast"],"137":["toxic","shock-wave"],"138":["toxic","rock-tomb","water-pulse"],"139":["toxic","rock-tomb","water-pulse"],"140":["toxic","giga-drain","rock-tomb","water-pulse"],"141":["toxic","giga-drain","rock-tomb","water-pulse"],"142":["earthquake","toxic","fire-blast","rock-tomb"],"143":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"144":["toxic","water-pulse"],"145":["toxic","shock-wave"],"146":["toxic","fire-blast"],"147":["toxic","fire-blast","shock-wave","water-pulse"],"148":["toxic","fire-blast","shock-wave","water-pulse"],"149":["earthquake","toxic","fire-blast","rock-tomb","shock-wave","water-pulse"],"150":["earthquake","toxic","fire-blast","rock-tomb","calm-mind","shock-wave","water-pulse"],"151":["earthquake","toxic","fire-blast","giga-drain","rock-tomb","calm-mind","shock-wave","water-pulse"]};
/* quem aprende Surf */
[7, 8, 9, 31, 34, 54, 55, 60, 61, 62, 72, 73, 79, 80, 86, 87, 90, 91, 98, 99, 108, 112, 115, 116, 117, 118, 119, 120, 121, 128, 130, 131, 134, 138, 139, 140, 141, 143, 147, 148, 149, 151].forEach(id => (TM_COMPAT[id] = TM_COMPAT[id] || []).push('surf'));
const STONE_EVO = {
  25: { thunder: 26 }, 30: { moon: 31 }, 33: { moon: 34 }, 35: { moon: 36 }, 37: { fire: 38 }, 39: { moon: 40 },
  44: { leaf: 45 }, 58: { fire: 59 }, 61: { water: 62 }, 70: { leaf: 71 }, 90: { water: 91 }, 102: { leaf: 103 },
  120: { water: 121 }, 133: { water: 134, thunder: 135, fire: 136 }
};

/* =========================================================================
   TIPOS
   ========================================================================= */
const TCOLOR = {
  normal: '#9099a1', fire: '#e8703a', water: '#4a90d9', grass: '#5cb85c', electric: '#e8c33a',
  ice: '#66c7d8', fighting: '#c0392b', poison: '#9b59b6', ground: '#c9a24d', flying: '#7aa6e0',
  psychic: '#e0578a', bug: '#8bbf3a', rock: '#a8934f', ghost: '#6f5a9e', dragon: '#5a4fd6',
  dark: '#5a5048', steel: '#8a9aa8', fairy: '#e79bc4'
};
const TNAME = {
  pt: {
    normal: 'Normal', fire: 'Fogo', water: 'Água', grass: 'Planta', electric: 'Elétrico', ice: 'Gelo',
    fighting: 'Lutador', poison: 'Venenoso', ground: 'Terrestre', flying: 'Voador', psychic: 'Psíquico',
    bug: 'Inseto', rock: 'Pedra', ghost: 'Fantasma', dragon: 'Dragão', dark: 'Sombrio', steel: 'Aço', fairy: 'Fada'
  },
  en: {
    normal: 'Normal', fire: 'Fire', water: 'Water', grass: 'Grass', electric: 'Electric', ice: 'Ice',
    fighting: 'Fighting', poison: 'Poison', ground: 'Ground', flying: 'Flying', psychic: 'Psychic',
    bug: 'Bug', rock: 'Rock', ghost: 'Ghost', dragon: 'Dragon', dark: 'Dark', steel: 'Steel', fairy: 'Fairy'
  },
  es: {
    normal: 'Normal', fire: 'Fuego', water: 'Agua', grass: 'Planta', electric: 'Eléctrico', ice: 'Hielo',
    fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador', psychic: 'Psíquico',
    bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón', dark: 'Siniestro', steel: 'Acero', fairy: 'Hada'
  }
};
const TP = k => (TNAME[LANG] || TNAME.pt)[k];
const TCHART = {
  normal: { rock: .5, ghost: 0, steel: .5 },
  fire: { fire: .5, water: .5, grass: 2, ice: 2, bug: 2, rock: .5, dragon: .5, steel: 2 },
  water: { fire: 2, water: .5, grass: .5, ground: 2, rock: 2, dragon: .5 },
  electric: { water: 2, electric: .5, grass: .5, ground: 0, flying: 2, dragon: .5 },
  grass: { fire: .5, water: 2, grass: .5, poison: .5, ground: 2, flying: .5, bug: .5, rock: 2, dragon: .5, steel: .5 },
  ice: { fire: .5, water: .5, grass: 2, ice: .5, ground: 2, flying: 2, dragon: 2, steel: .5 },
  fighting: { normal: 2, ice: 2, poison: .5, flying: .5, psychic: .5, bug: .5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: .5 },
  poison: { grass: 2, poison: .5, ground: .5, rock: .5, ghost: .5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: .5, poison: 2, flying: 0, bug: .5, rock: 2, steel: 2 },
  flying: { electric: .5, grass: 2, fighting: 2, bug: 2, rock: .5, steel: .5 },
  psychic: { fighting: 2, poison: 2, psychic: .5, dark: 0, steel: .5 },
  bug: { fire: .5, grass: 2, fighting: .5, poison: .5, flying: .5, psychic: 2, ghost: .5, dark: 2, steel: .5, fairy: .5 },
  rock: { fire: 2, ice: 2, fighting: .5, ground: .5, flying: 2, bug: 2, steel: .5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: .5 },
  dragon: { dragon: 2, steel: .5, fairy: 0 },
  dark: { fighting: .5, psychic: 2, ghost: 2, dark: .5, fairy: .5 },
  steel: { fire: .5, water: .5, electric: .5, ice: 2, rock: 2, steel: .5, fairy: 2 },
  fairy: { fire: .5, fighting: 2, poison: .5, dragon: 2, dark: 2, steel: .5 }
};
const ALLT = Object.keys(TCHART);
function eff(a, dts) { let m = 1, r = TCHART[a] || {}; dts.forEach(x => { m *= (r[x] === undefined ? 1 : r[x]) }); return m; }

/* =========================================================================
   GOLPES — [pt, en, es, ja, poder, precisão, cat, nível, efeito]
   ========================================================================= */

const MV_RAW = [
  ['Chicote de Cipó', 'Vine Whip', 'Látigo Cepa', 'Tsuru no Muchi', 45, 100, 'e', 25],
  ['Investida', 'Tackle', 'Placaje', 'Taiatari', 40, 100, 'f', 35],
  ['Grunhido', 'Growl', 'Gruñido', 'Naki Goe', 0, 100, 's', 40],
  ['leech-seed', 'leech-seed', 'leech-seed', 'leech-seed', 0, 90, 's', 10],
  ['growth', 'growth', 'growth', 'growth', 0, 100, 's', 20],
  ['Folha Navalha', 'Razor Leaf', 'Hoja Afilada', 'Happa Cutter', 55, 95, 'e', 25],
  ['Raio Solar', 'Solar Beam', 'Rayo Solar', 'Solar Beam', 120, 100, 'e', 10],
  ['Pó Venenoso', 'Poison Powder', 'Polvo Veneno', 'Dokunoko', 0, 75, 's', 35],
  ['Pó do Sono', 'Sleep Powder', 'Somnífero', 'Nemurigona', 0, 75, 's', 15],
  ['sweet-scent', 'sweet-scent', 'sweet-scent', 'sweet-scent', 0, 100, 's', 20],
  ['synthesis', 'synthesis', 'synthesis', 'synthesis', 0, 100, 's', 5],
  ['Arranhada', 'Scratch', 'Arañazo', 'Hikkaku', 40, 100, 'f', 35],
  ['Brasa', 'Ember', 'Ascuas', 'Hinoko', 40, 100, 'e', 25],
  ['Lança-Chamas', 'Flamethrower', 'Lanzallamas', 'Kaenhousha', 90, 100, 'e', 15],
  ['dragon-rage', 'dragon-rage', 'dragon-rage', 'dragon-rage', 0, 100, 'e', 10],
  ['fire-spin', 'fire-spin', 'fire-spin', 'fire-spin', 35, 85, 'e', 15],
  ['smokescreen', 'smokescreen', 'smokescreen', 'smokescreen', 0, 100, 's', 20],
  ['slash', 'slash', 'slash', 'slash', 70, 100, 'f', 20],
  ['scary-face', 'scary-face', 'scary-face', 'scary-face', 0, 100, 's', 10],
  ['Garra de Metal', 'Metal Claw', 'Garra Metal', 'Metal Claw', 50, 95, 'f', 35],
  ['Ataque Aéreo', 'Wing Attack', 'Ataque Ala', 'Tsubasa de Utsu', 60, 100, 'f', 35],
  ['heat-wave', 'heat-wave', 'heat-wave', 'heat-wave', 95, 90, 'e', 10],
  ['Cauda Chicote', 'Tail Whip', 'Látigo Cola', 'Shippo wo Furu', 0, 100, 's', 30],
  ['Mordida', 'Bite', 'Mordisco', 'Kamitsuku', 60, 100, 'e', 25],
  ['water-gun', 'water-gun', 'water-gun', 'water-gun', 40, 100, 'e', 25],
  ['Hidro Bomba', 'Hydro Pump', 'Hidrobomba', 'Haipaa Poison', 110, 80, 'e', 5],
  ['withdraw', 'withdraw', 'withdraw', 'withdraw', 0, 100, 's', 40],
  ['skull-bash', 'skull-bash', 'skull-bash', 'skull-bash', 130, 100, 'f', 10],
  ['bubble', 'bubble', 'bubble', 'bubble', 40, 100, 'e', 30],
  ['protect', 'protect', 'protect', 'protect', 0, 100, 's', 10, { priority: 4 }],
  ['rapid-spin', 'rapid-spin', 'rapid-spin', 'rapid-spin', 50, 100, 'f', 40],
  ['rain-dance', 'rain-dance', 'rain-dance', 'rain-dance', 0, 100, 's', 5],
  ['string-shot', 'string-shot', 'string-shot', 'string-shot', 0, 95, 's', 40],
  ['harden', 'harden', 'harden', 'harden', 0, 100, 's', 30],
  ['Rajada de Vento', 'Gust', 'Tornado', 'Kazeokoshi', 40, 100, 'f', 35],
  ['whirlwind', 'whirlwind', 'whirlwind', 'whirlwind', 0, 100, 's', 20],
  ['supersonic', 'supersonic', 'supersonic', 'supersonic', 0, 55, 's', 20],
  ['Psicoraio', 'Psybeam', 'Psicorrayo', 'Psycho Kousen', 65, 100, 'e', 20],
  ['stun-spore', 'stun-spore', 'stun-spore', 'stun-spore', 0, 75, 's', 30],
  ['Confusão', 'Confusion', 'Confusión', 'Nenriki', 50, 100, 'e', 25],
  ['safeguard', 'safeguard', 'safeguard', 'safeguard', 0, 100, 's', 25],
  ['silver-wind', 'silver-wind', 'silver-wind', 'silver-wind', 60, 100, 'f', 5],
  ['Picada Venenosa', 'Poison Sting', 'Picotazo Veneno', 'Dokubari', 15, 100, 'f', 35],
  ['fury-attack', 'fury-attack', 'fury-attack', 'fury-attack', 15, 85, 'f', 20],
  ['twineedle', 'twineedle', 'twineedle', 'twineedle', 25, 100, 'f', 20],
  ['pin-missile', 'pin-missile', 'pin-missile', 'pin-missile', 25, 95, 'f', 20],
  ['agility', 'agility', 'agility', 'agility', 0, 100, 's', 30],
  ['rage', 'rage', 'rage', 'rage', 20, 100, 'f', 20],
  ['focus-energy', 'focus-energy', 'focus-energy', 'focus-energy', 0, 100, 's', 30],
  ['Perseguição', 'Pursuit', 'Persecución', 'Oiuchi', 40, 100, 'e', 20],
  ['endeavor', 'endeavor', 'endeavor', 'endeavor', 0, 100, 'f', 5],
  ['sand-attack', 'sand-attack', 'sand-attack', 'sand-attack', 0, 100, 's', 15],
  ['Ataque Rápido', 'Quick Attack', 'Ataque Rápido', 'Denkousekka', 40, 100, 'f', 30, { priority: 1 }],
  ['mirror-move', 'mirror-move', 'mirror-move', 'mirror-move', 0, 100, 's', 20],
  ['feather-dance', 'feather-dance', 'feather-dance', 'feather-dance', 0, 100, 's', 15],
  ['hyper-fang', 'hyper-fang', 'hyper-fang', 'hyper-fang', 80, 90, 'f', 15],
  ['super-fang', 'super-fang', 'super-fang', 'super-fang', 0, 90, 'f', 10],
  ['leer', 'leer', 'leer', 'leer', 0, 100, 's', 30],
  ['peck', 'peck', 'peck', 'peck', 35, 100, 'f', 35],
  ['Bico Perfurante', 'Drill Peck', 'Pico Taladro', 'Drill Kuchibashi', 80, 100, 'f', 20],
  ['aerial-ace', 'aerial-ace', 'aerial-ace', 'aerial-ace', 60, 100, 'f', 20],
  ['wrap', 'wrap', 'wrap', 'wrap', 15, 90, 'f', 20],
  ['Ácido', 'Acid', 'Ácido', 'Yousekai', 40, 100, 'f', 30],
  ['screech', 'screech', 'screech', 'screech', 0, 85, 's', 40],
  ['haze', 'haze', 'haze', 'haze', 0, 100, 's', 30],
  ['glare', 'glare', 'glare', 'glare', 0, 100, 's', 30],
  ['stockpile', 'stockpile', 'stockpile', 'stockpile', 0, 100, 's', 20],
  ['spit-up', 'spit-up', 'spit-up', 'spit-up', 0, 100, 'f', 10],
  ['swallow', 'swallow', 'swallow', 'swallow', 0, 100, 's', 10],
  ['slam', 'slam', 'slam', 'slam', 80, 75, 'f', 20],
  ['Choque do Trovão', 'Thunder Shock', 'Impactrueno', 'Denkishock', 40, 100, 'e', 30],
  ['Trovoada', 'Thunderbolt', 'Rayo', '10manboruto', 90, 100, 'e', 15],
  ['Onda de Trovão', 'Thunder Wave', 'Onda Trueno', 'Denjiha', 0, 90, 's', 20],
  ['Trovão', 'Thunder', 'Trueno', 'Kaminari', 110, 70, 'e', 10],
  ['double-team', 'double-team', 'double-team', 'double-team', 0, 100, 's', 15],
  ['light-screen', 'light-screen', 'light-screen', 'light-screen', 0, 100, 's', 30],
  ['defense-curl', 'defense-curl', 'defense-curl', 'defense-curl', 0, 100, 's', 40],
  ['swift', 'swift', 'swift', 'swift', 60, 100, 'f', 20],
  ['Arranhão Fúria', 'Fury Swipes', 'Golpes Furia', 'Midare Hikkaki', 18, 80, 'f', 15],
  ['sandstorm', 'sandstorm', 'sandstorm', 'sandstorm', 0, 100, 's', 10],
  ['sand-tomb', 'sand-tomb', 'sand-tomb', 'sand-tomb', 35, 85, 'f', 15],
  ['double-kick', 'double-kick', 'double-kick', 'double-kick', 30, 100, 'f', 30],
  ['crunch', 'crunch', 'crunch', 'crunch', 80, 100, 'e', 15],
  ['flatter', 'flatter', 'flatter', 'flatter', 0, 100, 's', 15],
  ['helping-hand', 'helping-hand', 'helping-hand', 'helping-hand', 0, 100, 's', 20, { priority: 5 }],
  ['body-slam', 'body-slam', 'body-slam', 'body-slam', 85, 100, 'f', 15],
  ['superpower', 'superpower', 'superpower', 'superpower', 120, 100, 'f', 5],
  ['horn-attack', 'horn-attack', 'horn-attack', 'horn-attack', 65, 100, 'f', 25],
  ['horn-drill', 'horn-drill', 'horn-drill', 'horn-drill', 0, 30, 'f', 5],
  ['thrash', 'thrash', 'thrash', 'thrash', 120, 100, 'f', 10],
  ['megahorn', 'megahorn', 'megahorn', 'megahorn', 120, 85, 'f', 10],
  ['pound', 'pound', 'pound', 'pound', 40, 100, 'f', 35],
  ['double-slap', 'double-slap', 'double-slap', 'double-slap', 15, 85, 'f', 10],
  ['sing', 'sing', 'sing', 'sing', 0, 55, 's', 15],
  ['minimize', 'minimize', 'minimize', 'minimize', 0, 100, 's', 10],
  ['metronome', 'metronome', 'metronome', 'metronome', 0, 100, 's', 10],
  ['encore', 'encore', 'encore', 'encore', 0, 100, 's', 5],
  ['moonlight', 'moonlight', 'moonlight', 'moonlight', 0, 100, 's', 5],
  ['follow-me', 'follow-me', 'follow-me', 'follow-me', 0, 100, 's', 20, { priority: 2 }],
  ['meteor-mash', 'meteor-mash', 'meteor-mash', 'meteor-mash', 90, 90, 'f', 10],
  ['cosmic-power', 'cosmic-power', 'cosmic-power', 'cosmic-power', 0, 100, 's', 20],
  ['roar', 'roar', 'roar', 'roar', 0, 100, 's', 20],
  ['confuse-ray', 'confuse-ray', 'confuse-ray', 'confuse-ray', 0, 100, 's', 10],
  ['will-o-wisp', 'will-o-wisp', 'will-o-wisp', 'will-o-wisp', 0, 85, 's', 15],
  ['imprison', 'imprison', 'imprison', 'imprison', 0, 100, 's', 10],
  ['grudge', 'grudge', 'grudge', 'grudge', 0, 100, 's', 5],
  ['double-edge', 'double-edge', 'double-edge', 'double-edge', 120, 100, 'f', 15],
  ['disable', 'disable', 'disable', 'disable', 0, 100, 's', 20],
  ['mimic', 'mimic', 'mimic', 'mimic', 0, 100, 's', 10],
  ['rest', 'rest', 'rest', 'rest', 0, 100, 's', 5],
  ['rollout', 'rollout', 'rollout', 'rollout', 30, 90, 'f', 20],
  ['hyper-voice', 'hyper-voice', 'hyper-voice', 'hyper-voice', 90, 100, 'f', 10],
  ['leech-life', 'leech-life', 'leech-life', 'leech-life', 80, 100, 'f', 10],
  ['mean-look', 'mean-look', 'mean-look', 'mean-look', 0, 100, 's', 5],
  ['poison-fang', 'poison-fang', 'poison-fang', 'poison-fang', 50, 100, 'f', 15],
  ['astonish', 'astonish', 'astonish', 'astonish', 30, 100, 'f', 15],
  ['air-cutter', 'air-cutter', 'air-cutter', 'air-cutter', 60, 95, 'f', 25],
  ['absorb', 'absorb', 'absorb', 'absorb', 20, 100, 'e', 25],
  ['petal-dance', 'petal-dance', 'petal-dance', 'petal-dance', 120, 100, 'e', 10],
  ['mega-drain', 'mega-drain', 'mega-drain', 'mega-drain', 40, 100, 'e', 15],
  ['aromatherapy', 'aromatherapy', 'aromatherapy', 'aromatherapy', 0, 100, 's', 5],
  ['spore', 'spore', 'spore', 'spore', 0, 100, 's', 15],
  ['giga-drain', 'giga-drain', 'giga-drain', 'giga-drain', 75, 100, 'e', 10],
  ['Psíquico', 'Psychic', 'Psíquico', 'Psycho Kinesis', 90, 100, 'e', 10],
  ['foresight', 'foresight', 'foresight', 'foresight', 0, 100, 's', 40],
  ['Terremoto', 'Earthquake', 'Terremoto', 'Jishin', 100, 100, 'f', 10],
  ['fissure', 'fissure', 'fissure', 'fissure', 0, 30, 'f', 5],
  ['dig', 'dig', 'dig', 'dig', 80, 100, 'f', 10],
  ['mud-slap', 'mud-slap', 'mud-slap', 'mud-slap', 20, 100, 'f', 10],
  ['magnitude', 'magnitude', 'magnitude', 'magnitude', 0, 100, 'f', 30],
  ['tri-attack', 'tri-attack', 'tri-attack', 'tri-attack', 80, 100, 'f', 10],
  ['pay-day', 'pay-day', 'pay-day', 'pay-day', 40, 100, 'f', 20],
  ['feint-attack', 'feint-attack', 'feint-attack', 'feint-attack', 60, 100, 'e', 20],
  ['swagger', 'swagger', 'swagger', 'swagger', 0, 85, 's', 15],
  ['fake-out', 'fake-out', 'fake-out', 'fake-out', 40, 100, 'f', 10, { priority: 3 }],
  ['psych-up', 'psych-up', 'psych-up', 'psych-up', 0, 100, 's', 10],
  ['water-sport', 'water-sport', 'water-sport', 'water-sport', 0, 100, 's', 15],
  ['Caratê', 'Karate Chop', 'Golpe Kárate', 'Karate Chop', 50, 100, 'f', 25],
  ['Chute Baixo', 'Low Kick', 'Patada Baja', 'Kawarawari', 0, 100, 'f', 20],
  ['seismic-toss', 'seismic-toss', 'seismic-toss', 'seismic-toss', 0, 100, 'f', 20],
  ['cross-chop', 'cross-chop', 'cross-chop', 'cross-chop', 100, 80, 'f', 5],
  ['take-down', 'take-down', 'take-down', 'take-down', 90, 85, 'f', 20],
  ['flame-wheel', 'flame-wheel', 'flame-wheel', 'flame-wheel', 60, 100, 'e', 25],
  ['odor-sleuth', 'odor-sleuth', 'odor-sleuth', 'odor-sleuth', 0, 100, 's', 40],
  ['extreme-speed', 'extreme-speed', 'extreme-speed', 'extreme-speed', 80, 100, 'f', 5, { priority: 2 }],
  ['Hipnose', 'Hypnosis', 'Hipnosis', 'Saiminjutsu', 0, 60, 's', 20],
  ['belly-drum', 'belly-drum', 'belly-drum', 'belly-drum', 0, 100, 's', 10],
  ['submission', 'submission', 'submission', 'submission', 80, 80, 'f', 20],
  ['mind-reader', 'mind-reader', 'mind-reader', 'mind-reader', 0, 100, 's', 5],
  ['teleport', 'teleport', 'teleport', 'teleport', 0, 100, 's', 20],
  ['recover', 'recover', 'recover', 'recover', 0, 100, 's', 5],
  ['reflect', 'reflect', 'reflect', 'reflect', 0, 100, 's', 20],
  ['kinesis', 'kinesis', 'kinesis', 'kinesis', 0, 80, 's', 15],
  ['future-sight', 'future-sight', 'future-sight', 'future-sight', 120, 100, 'e', 10],
  ['trick', 'trick', 'trick', 'trick', 0, 100, 's', 10],
  ['role-play', 'role-play', 'role-play', 'role-play', 0, 100, 's', 10],
  ['calm-mind', 'calm-mind', 'calm-mind', 'calm-mind', 0, 100, 's', 20],
  ['dynamic-punch', 'dynamic-punch', 'dynamic-punch', 'dynamic-punch', 100, 50, 'f', 5],
  ['vital-throw', 'vital-throw', 'vital-throw', 'vital-throw', 70, 100, 'f', 10],
  ['revenge', 'revenge', 'revenge', 'revenge', 60, 100, 'f', 10],
  ['Bolha Explosiva', 'Bubble Beam', 'Rayo Burbuja', 'Awa', 65, 100, 'e', 20],
  ['barrier', 'barrier', 'barrier', 'barrier', 0, 100, 's', 20],
  ['constrict', 'constrict', 'constrict', 'constrict', 10, 100, 'f', 35],
  ['Jogada de Pedra', 'Rock Throw', 'Lanzarrocas', 'Iwaotoshi', 50, 90, 'f', 15],
  ['self-destruct', 'self-destruct', 'self-destruct', 'self-destruct', 200, 100, 'f', 5],
  ['explosion', 'explosion', 'explosion', 'explosion', 250, 100, 'f', 5],
  ['mud-sport', 'mud-sport', 'mud-sport', 'mud-sport', 0, 100, 's', 15],
  ['rock-blast', 'rock-blast', 'rock-blast', 'rock-blast', 25, 90, 'f', 10],
  ['stomp', 'stomp', 'stomp', 'stomp', 65, 100, 'f', 20],
  ['Explosão de Fogo', 'Fire Blast', 'Llamarada', 'Daimonji', 110, 85, 'e', 5],
  ['bounce', 'bounce', 'bounce', 'bounce', 85, 85, 'f', 5],
  ['Cabeçada', 'Headbutt', 'Golpe Cabeza', 'Zutsuki', 70, 100, 'f', 15],
  ['amnesia', 'amnesia', 'amnesia', 'amnesia', 0, 100, 's', 20],
  ['curse', 'curse', 'curse', 'curse', 0, 100, 's', 10],
  ['yawn', 'yawn', 'yawn', 'yawn', 0, 100, 's', 10],
  ['sonic-boom', 'sonic-boom', 'sonic-boom', 'sonic-boom', 0, 90, 'f', 20],
  ['zap-cannon', 'zap-cannon', 'zap-cannon', 'zap-cannon', 120, 50, 'e', 5],
  ['lock-on', 'lock-on', 'lock-on', 'lock-on', 0, 100, 's', 5],
  ['Faísca', 'Spark', 'Chispa', 'Spark', 65, 100, 'e', 20],
  ['metal-sound', 'metal-sound', 'metal-sound', 'metal-sound', 0, 85, 's', 40],
  ['Dança da Espada', 'Swords Dance', 'Danza Espada', 'Tsurugi no Mai', 0, 100, 's', 20],
  ['false-swipe', 'false-swipe', 'false-swipe', 'false-swipe', 40, 100, 'f', 40],
  ['fury-cutter', 'fury-cutter', 'fury-cutter', 'fury-cutter', 40, 95, 'f', 20],
  ['knock-off', 'knock-off', 'knock-off', 'knock-off', 65, 100, 'e', 20],
  ['uproar', 'uproar', 'uproar', 'uproar', 90, 100, 'f', 10],
  ['Raio de Gelo', 'Ice Beam', 'Rayo Hielo', 'Reitou Beam', 90, 100, 'e', 10],
  ['aurora-beam', 'aurora-beam', 'aurora-beam', 'aurora-beam', 65, 100, 'e', 20],
  ['Vento Gelado', 'Icy Wind', 'Viento Hielo', 'Koori no Kaze', 55, 95, 'e', 15],
  ['signal-beam', 'signal-beam', 'signal-beam', 'signal-beam', 75, 100, 'f', 15],
  ['sheer-cold', 'sheer-cold', 'sheer-cold', 'sheer-cold', 0, 30, 'e', 5],
  ['sludge', 'sludge', 'sludge', 'sludge', 65, 100, 'f', 20],
  ['poison-gas', 'poison-gas', 'poison-gas', 'poison-gas', 0, 90, 's', 40],
  ['acid-armor', 'acid-armor', 'acid-armor', 'acid-armor', 0, 100, 's', 20],
  ['Bomba de Lodo', 'Sludge Bomb', 'Bomba Lodo', 'Headoro Bakudan', 90, 100, 'f', 10],
  ['memento', 'memento', 'memento', 'memento', 0, 100, 's', 10],
  ['clamp', 'clamp', 'clamp', 'clamp', 35, 85, 'e', 15],
  ['icicle-spear', 'icicle-spear', 'icicle-spear', 'icicle-spear', 25, 100, 'e', 30],
  ['spike-cannon', 'spike-cannon', 'spike-cannon', 'spike-cannon', 20, 100, 'f', 15],
  ['spikes', 'spikes', 'spikes', 'spikes', 0, 100, 's', 20],
  ['night-shade', 'night-shade', 'night-shade', 'night-shade', 0, 100, 'f', 15],
  ['Lambida', 'Lick', 'Lengüetazo', 'Shitade Nameru', 30, 100, 'f', 30],
  ['dream-eater', 'dream-eater', 'dream-eater', 'dream-eater', 100, 100, 'e', 15],
  ['nightmare', 'nightmare', 'nightmare', 'nightmare', 0, 100, 's', 15],
  ['spite', 'spite', 'spite', 'spite', 0, 100, 's', 10],
  ['destiny-bond', 'destiny-bond', 'destiny-bond', 'destiny-bond', 0, 100, 's', 5],
  ['Bola Sombria', 'Shadow Ball', 'Bola Sombra', 'Shadow Ball', 80, 100, 'f', 15],
  ['shadow-punch', 'shadow-punch', 'shadow-punch', 'shadow-punch', 60, 100, 'f', 20],
  ['bind', 'bind', 'bind', 'bind', 15, 85, 'f', 20],
  ['Sopro do Dragão', 'Dragon Breath', 'Dragoaliento', 'Ryuu no Ibuki', 60, 100, 'e', 20],
  ['iron-tail', 'iron-tail', 'iron-tail', 'iron-tail', 100, 75, 'f', 15],
  ['meditate', 'meditate', 'meditate', 'meditate', 0, 100, 's', 40],
  ['vice-grip', 'vice-grip', 'vice-grip', 'vice-grip', 55, 100, 'f', 30],
  ['guillotine', 'guillotine', 'guillotine', 'guillotine', 0, 30, 'f', 5],
  ['crabhammer', 'crabhammer', 'crabhammer', 'crabhammer', 100, 90, 'e', 10],
  ['flail', 'flail', 'flail', 'flail', 0, 100, 'f', 15],
  ['mud-shot', 'mud-shot', 'mud-shot', 'mud-shot', 55, 95, 'f', 15],
  ['mirror-coat', 'mirror-coat', 'mirror-coat', 'mirror-coat', 0, 100, 'e', 20],
  ['charge', 'charge', 'charge', 'charge', 0, 100, 's', 20],
  ['barrage', 'barrage', 'barrage', 'barrage', 15, 85, 'f', 20],
  ['egg-bomb', 'egg-bomb', 'egg-bomb', 'egg-bomb', 100, 75, 'f', 10],
  ['Golpe de Ossos', 'Bone Club', 'Hueso Palo', 'Hone Konbou', 65, 85, 'f', 20],
  ['bonemerang', 'bonemerang', 'bonemerang', 'bonemerang', 50, 90, 'f', 10],
  ['bone-rush', 'bone-rush', 'bone-rush', 'bone-rush', 25, 90, 'f', 10],
  ['mega-kick', 'mega-kick', 'mega-kick', 'mega-kick', 120, 75, 'f', 5],
  ['jump-kick', 'jump-kick', 'jump-kick', 'jump-kick', 100, 95, 'f', 10],
  ['rolling-kick', 'rolling-kick', 'rolling-kick', 'rolling-kick', 60, 85, 'f', 15],
  ['Chute Giratório', 'High Jump Kick', 'Patada Salto Alta', 'Tobihiza Geri', 130, 90, 'f', 10],
  ['reversal', 'reversal', 'reversal', 'reversal', 0, 100, 'f', 15],
  ['endure', 'endure', 'endure', 'endure', 0, 100, 's', 10, { priority: 4 }],
  ['Golpe de Tijolo', 'Brick Break', 'Demolición', 'Kawarawari', 75, 100, 'f', 15],
  ['comet-punch', 'comet-punch', 'comet-punch', 'comet-punch', 18, 85, 'f', 15],
  ['mega-punch', 'mega-punch', 'mega-punch', 'mega-punch', 80, 85, 'f', 20],
  ['fire-punch', 'fire-punch', 'fire-punch', 'fire-punch', 75, 100, 'e', 15],
  ['ice-punch', 'ice-punch', 'ice-punch', 'ice-punch', 75, 100, 'e', 15],
  ['thunder-punch', 'thunder-punch', 'thunder-punch', 'thunder-punch', 75, 100, 'e', 15],
  ['counter', 'counter', 'counter', 'counter', 0, 100, 'f', 20],
  ['mach-punch', 'mach-punch', 'mach-punch', 'mach-punch', 40, 100, 'f', 30, { priority: 1 }],
  ['detect', 'detect', 'detect', 'detect', 0, 100, 's', 5, { priority: 4 }],
  ['sky-uppercut', 'sky-uppercut', 'sky-uppercut', 'sky-uppercut', 85, 90, 'f', 15],
  ['refresh', 'refresh', 'refresh', 'refresh', 0, 100, 's', 20],
  ['smog', 'smog', 'smog', 'smog', 30, 70, 'f', 20],
  ['soft-boiled', 'soft-boiled', 'soft-boiled', 'soft-boiled', 0, 100, 's', 5],
  ['ingrain', 'ingrain', 'ingrain', 'ingrain', 0, 100, 's', 20],
  ['tickle', 'tickle', 'tickle', 'tickle', 0, 100, 's', 20],
  ['dizzy-punch', 'dizzy-punch', 'dizzy-punch', 'dizzy-punch', 70, 100, 'f', 10],
  ['twister', 'twister', 'twister', 'twister', 40, 100, 'e', 20],
  ['dragon-dance', 'dragon-dance', 'dragon-dance', 'dragon-dance', 0, 100, 's', 20],
  ['waterfall', 'waterfall', 'waterfall', 'waterfall', 80, 100, 'e', 15],
  ['camouflage', 'camouflage', 'camouflage', 'camouflage', 0, 100, 's', 20],
  ['substitute', 'substitute', 'substitute', 'substitute', 0, 100, 's', 10],
  ['baton-pass', 'baton-pass', 'baton-pass', 'baton-pass', 0, 100, 's', 40],
  ['recycle', 'recycle', 'recycle', 'recycle', 0, 100, 's', 10],
  ['magical-leaf', 'magical-leaf', 'magical-leaf', 'magical-leaf', 60, 100, 'e', 20],
  ['Nevasca', 'Blizzard', 'Ventisca', 'Fubuki', 110, 70, 'e', 5],
  ['lovely-kiss', 'lovely-kiss', 'lovely-kiss', 'lovely-kiss', 0, 75, 's', 10],
  ['powder-snow', 'powder-snow', 'powder-snow', 'powder-snow', 40, 100, 'e', 25],
  ['perish-song', 'perish-song', 'perish-song', 'perish-song', 0, 100, 's', 5],
  ['fake-tears', 'fake-tears', 'fake-tears', 'fake-tears', 0, 100, 's', 20],
  ['sunny-day', 'sunny-day', 'sunny-day', 'sunny-day', 0, 100, 's', 5],
  ['splash', 'splash', 'splash', 'splash', 0, 100, 's', 40],
  ['Hiper Raio', 'Hyper Beam', 'Hiperrayo', 'Hakai Kousen', 150, 90, 'f', 5],
  ['mist', 'mist', 'mist', 'mist', 0, 100, 's', 30],
  ['transform', 'transform', 'transform', 'transform', 0, 100, 's', 10],
  ['sharpen', 'sharpen', 'sharpen', 'sharpen', 0, 100, 's', 30],
  ['conversion', 'conversion', 'conversion', 'conversion', 0, 100, 's', 30],
  ['conversion-2', 'conversion-2', 'conversion-2', 'conversion-2', 0, 100, 's', 30],
  ['ancient-power', 'ancient-power', 'ancient-power', 'ancient-power', 60, 100, 'f', 5],
  ['snore', 'snore', 'snore', 'snore', 50, 100, 'f', 15],
  ['sleep-talk', 'sleep-talk', 'sleep-talk', 'sleep-talk', 0, 100, 's', 10],
  ['block', 'block', 'block', 'block', 0, 100, 's', 5],
  ['covet', 'covet', 'covet', 'covet', 60, 100, 'f', 25],
  ['sky-attack', 'sky-attack', 'sky-attack', 'sky-attack', 140, 90, 'f', 5],
  ['outrage', 'outrage', 'outrage', 'outrage', 120, 100, 'e', 10],
  ['rock-tomb', 'rock-tomb', 'rock-tomb', 'rock-tomb', 50, 80, 'f', 10],
  ['water-pulse', 'water-pulse', 'water-pulse', 'water-pulse', 60, 100, 'e', 20],
  ['shock-wave', 'shock-wave', 'shock-wave', 'shock-wave', 60, 0, 'e', 20],
  ['toxic', 'toxic', 'toxic', 'toxic', 0, 85, 's', 10],
  ['surf', 'surf', 'surf', 'surf', 95, 100, 'e', 15]
];
/* só existem como TM, por isso não vêm nos learnsets de data/ */
Object.assign(GD_MOVES, {
  'rock-tomb': { t: 'rock', pp: 10, cat: 'damage', st: { self: false, ch: 100, s: [['spe', -1]] }, n: ['Tumba de Pedra', 'Tumba Rocas'] },
  'water-pulse': { t: 'water', pp: 20, cat: 'damage', ail: ['cnf', 20], n: ["Pulso d'Água", 'Hidropulso'] },
  'shock-wave': { t: 'electric', pp: 20, cat: 'damage', n: ['Onda de Choque', 'Onda Voltio'] },
  toxic: { t: 'poison', pp: 10, cat: 'ailment', ail: ['psn', 100], n: ['Tóxico', 'Tóxico'] },
  surf: { t: 'water', pp: 15, cat: 'damage', n: ['Surfe', 'Surf'] }
});
/* Junta nomes/ordem (os índices ficam gravados nos saves) com os efeitos reais de gamedata.js */
const titleCase = s => s.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
const MV = MV_RAW.map((r, i) => {
  const slug = r[1].toLowerCase().replace(/ /g, '-'), g = GD_MOVES[slug], en = r[0] === r[1] ? titleCase(slug) : r[1];
  const n = g.n ? { pt: g.n[0], en, es: g.n[1], ja: en } : { pt: r[0], en, es: r[2], ja: r[3] };
  return { ...g, i, slug, n, p: r[4], a: r[5], c: r[6] };
});
const MVI = Object.fromEntries(MV.map(m => [m.slug, m.i]));
const mvName = d => d.n[PKLANG === 'local' ? LANG : PKLANG] || d.n.en;
const STRUGGLE = { i: -1, slug: 'struggle', n: { pt: 'Desespero', en: 'Struggle', es: 'Combate', ja: 'Warugaki' }, t: 'none', p: 50, a: 0, c: 'f', pp: 1, cat: 'damage', drain: -25 };
const LEARNSET_OVERRIDE = {
  1: [[1, 1], [2, 4], [3, 7], [0, 10], [7, 15], [8, 15], [5, 20], [9, 25], [4, 32], [10, 39], [6, 46]],
  2: [[1, 1], [2, 1], [3, 1], [0, 10], [7, 15], [8, 15], [5, 22], [9, 29], [4, 38], [10, 47], [6, 56]],
  3: [[0, 1], [1, 1], [2, 1], [3, 1], [7, 15], [8, 15], [5, 22], [9, 29], [4, 41], [10, 53], [6, 65]],
  4: [[11, 1], [2, 1], [12, 7], [19, 13], [16, 19], [18, 25], [13, 31], [17, 37], [14, 43], [15, 49]],
  5: [[11, 1], [2, 1], [12, 1], [19, 13], [16, 20], [18, 27], [13, 34], [17, 41], [14, 48], [15, 55]],
  6: [[11, 1], [2, 1], [12, 1], [19, 1], [21, 1], [16, 20], [18, 27], [13, 34], [20, 36], [17, 44], [14, 54], [15, 64]],
  7: [[1, 1], [22, 4], [28, 7], [26, 10], [24, 13], [23, 18], [30, 23], [29, 28], [31, 33], [27, 40], [25, 47]],
  8: [[1, 1], [22, 1], [28, 1], [26, 10], [24, 13], [23, 19], [30, 25], [29, 31], [31, 37], [27, 45], [25, 53]],
  9: [[1, 1], [22, 1], [26, 1], [28, 1], [24, 13], [23, 19], [30, 25], [29, 31], [31, 42], [27, 55], [25, 68]],
  10: [[1, 1], [32, 1]],
  11: [[33, 1]],
  12: [[39, 1], [7, 13], [38, 14], [8, 15], [36, 18], [35, 23], [34, 28], [37, 34], [40, 40], [41, 47]],
  13: [[42, 1], [32, 1]],
  14: [[33, 1]],
  15: [[43, 1], [48, 15], [44, 20], [47, 25], [49, 30], [45, 35], [46, 40], [50, 45]],
  16: [[1, 1], [51, 5], [34, 9], [52, 13], [35, 19], [20, 25], [54, 31], [46, 39], [53, 47]],
  17: [[34, 1], [51, 1], [1, 1], [52, 13], [35, 20], [20, 27], [54, 34], [46, 43], [53, 52]],
  18: [[34, 1], [51, 1], [1, 1], [52, 1], [35, 20], [20, 27], [54, 34], [46, 48], [53, 62]],
  19: [[1, 1], [22, 1], [52, 7], [55, 13], [48, 20], [49, 27], [56, 34], [50, 41]],
  20: [[1, 1], [22, 1], [52, 1], [55, 13], [18, 20], [49, 30], [56, 40], [50, 50]],
  21: [[2, 1], [58, 1], [57, 7], [43, 13], [49, 19], [60, 25], [53, 31], [59, 37], [46, 43]],
  22: [[43, 1], [57, 1], [2, 1], [58, 1], [49, 26], [53, 32], [59, 40], [46, 47]],
  23: [[61, 1], [57, 1], [42, 8], [23, 13], [65, 20], [63, 25], [62, 32], [66, 37], [67, 37], [68, 37], [64, 44]],
  24: [[61, 1], [42, 1], [57, 1], [23, 1], [65, 20], [63, 28], [62, 38], [66, 46], [67, 46], [68, 46], [64, 56]],
  25: [[2, 1], [70, 1], [22, 6], [72, 8], [52, 11], [74, 15], [69, 20], [71, 26], [46, 33], [73, 41], [75, 50]],
  26: [[22, 1], [70, 1], [71, 1], [52, 1]],
  27: [[11, 1], [76, 6], [51, 11], [42, 17], [17, 23], [77, 30], [78, 37], [80, 45], [79, 53]],
  28: [[11, 1], [51, 1], [76, 1], [42, 17], [17, 24], [77, 33], [78, 42], [80, 52], [79, 62]],
  29: [[11, 1], [2, 1], [22, 8], [81, 12], [42, 17], [23, 20], [84, 23], [78, 30], [83, 38], [82, 47]],
  30: [[11, 1], [2, 1], [22, 8], [81, 12], [42, 18], [23, 22], [84, 26], [78, 34], [83, 43], [82, 53]],
  31: [[11, 1], [81, 1], [22, 1], [42, 1], [85, 22], [86, 43]],
  32: [[57, 1], [58, 1], [48, 8], [81, 12], [42, 17], [87, 20], [84, 23], [43, 30], [83, 38], [88, 47]],
  33: [[57, 1], [58, 1], [48, 8], [81, 12], [42, 18], [87, 22], [84, 26], [43, 34], [83, 43], [88, 53]],
  34: [[81, 1], [42, 1], [58, 1], [48, 1], [89, 22], [90, 43]],
  35: [[91, 1], [2, 1], [96, 5], [93, 9], [92, 13], [98, 17], [94, 21], [76, 25], [95, 29], [100, 33], [97, 37], [75, 41], [99, 45]],
  36: [[92, 1], [93, 1], [94, 1], [95, 1]],
  37: [[12, 1], [22, 5], [101, 9], [52, 13], [103, 17], [102, 21], [104, 25], [13, 29], [40, 33], [105, 37], [15, 41]],
  38: [[12, 1], [52, 1], [102, 1], [40, 1], [15, 45]],
  39: [[93, 1], [76, 4], [91, 9], [107, 14], [110, 19], [92, 24], [109, 29], [85, 34], [108, 39], [111, 44], [106, 49]],
  40: [[92, 1], [93, 1], [107, 1], [76, 1]],
  41: [[112, 1], [115, 6], [36, 11], [23, 16], [20, 21], [102, 26], [116, 31], [113, 36], [114, 41], [64, 46]],
  42: [[36, 1], [63, 1], [112, 1], [115, 1], [23, 16], [20, 21], [102, 28], [116, 35], [113, 42], [114, 49], [64, 56]],
  43: [[117, 1], [9, 7], [7, 14], [38, 16], [8, 18], [62, 23], [97, 32], [118, 39]],
  44: [[117, 1], [7, 1], [9, 1], [38, 16], [8, 18], [62, 24], [97, 35], [118, 44]],
  45: [[117, 1], [119, 1], [38, 1], [120, 1], [118, 44]],
  46: [[11, 1], [38, 7], [7, 13], [112, 19], [121, 25], [17, 31], [4, 37], [122, 43], [120, 49]],
  47: [[11, 1], [7, 1], [38, 1], [112, 19], [121, 27], [17, 35], [4, 43], [122, 51], [120, 59]],
  48: [[1, 1], [107, 1], [124, 1], [36, 9], [39, 17], [7, 20], [112, 25], [38, 28], [37, 33], [8, 36], [123, 41]],
  49: [[1, 1], [36, 1], [107, 1], [124, 1], [41, 1], [39, 17], [7, 20], [112, 25], [38, 28], [34, 31], [37, 36], [8, 42], [123, 52]],
  50: [[11, 1], [51, 1], [2, 5], [129, 9], [127, 17], [78, 21], [128, 25], [17, 33], [125, 41], [126, 49]],
  51: [[11, 1], [51, 1], [2, 1], [130, 1], [129, 9], [127, 17], [78, 21], [128, 25], [80, 26], [17, 38], [125, 51], [126, 64]],
  52: [[11, 1], [2, 1], [23, 10], [131, 18], [132, 25], [63, 31], [78, 36], [17, 40], [134, 43], [133, 45]],
  53: [[11, 1], [23, 1], [2, 1], [131, 18], [132, 25], [63, 34], [78, 42], [17, 49], [134, 55], [133, 61]],
  54: [[11, 1], [136, 1], [22, 5], [107, 10], [39, 16], [63, 23], [135, 31], [78, 40], [25, 50]],
  55: [[11, 1], [22, 1], [107, 1], [136, 1], [39, 16], [63, 23], [135, 31], [78, 44], [25, 58]],
  56: [[11, 1], [57, 1], [138, 6], [137, 11], [78, 16], [48, 21], [139, 26], [140, 31], [133, 36], [63, 41], [89, 46]],
  57: [[11, 1], [57, 1], [138, 1], [47, 1], [137, 11], [78, 16], [48, 21], [139, 26], [140, 35], [133, 44], [63, 53], [89, 62]],
  58: [[23, 1], [101, 1], [12, 7], [57, 13], [143, 19], [141, 25], [142, 31], [84, 37], [46, 43], [13, 49]],
  59: [[23, 1], [101, 1], [12, 1], [143, 1], [144, 49]],
  60: [[28, 1], [145, 7], [24, 13], [92, 19], [31, 25], [85, 31], [146, 37], [25, 43]],
  61: [[24, 1], [145, 1], [28, 1], [92, 19], [31, 27], [85, 35], [146, 43], [25, 51]],
  62: [[92, 1], [24, 1], [147, 1], [145, 1], [148, 51]],
  63: [[149, 1]],
  64: [[39, 1], [149, 1], [152, 1], [107, 18], [37, 21], [151, 23], [150, 25], [153, 30], [155, 33], [123, 36], [154, 43]],
  65: [[39, 1], [149, 1], [152, 1], [107, 18], [37, 21], [151, 23], [150, 25], [153, 30], [156, 33], [123, 36], [154, 43]],
  66: [[57, 1], [138, 1], [48, 7], [137, 13], [139, 19], [124, 22], [159, 25], [158, 31], [147, 37], [140, 40], [18, 43], [157, 49]],
  67: [[57, 1], [138, 1], [48, 1], [137, 13], [139, 19], [124, 22], [159, 25], [158, 33], [147, 41], [140, 46], [18, 51], [157, 59]],
  68: [[57, 1], [138, 1], [48, 1], [137, 13], [139, 19], [124, 22], [159, 25], [158, 33], [147, 41], [140, 46], [18, 51], [157, 59]],
  69: [[0, 1], [4, 6], [61, 11], [8, 15], [7, 17], [38, 19], [62, 23], [9, 30], [5, 37], [69, 45]],
  70: [[0, 1], [61, 1], [4, 1], [8, 15], [7, 17], [38, 19], [62, 24], [9, 33], [5, 42], [69, 54]],
  71: [[0, 1], [5, 1], [8, 1], [9, 1], [66, 1], [67, 1], [68, 1]],
  72: [[42, 1], [36, 6], [162, 12], [62, 19], [160, 25], [61, 30], [161, 36], [63, 43], [25, 49]],
  73: [[42, 1], [36, 1], [162, 1], [62, 19], [160, 25], [61, 30], [161, 38], [63, 47], [25, 55]],
  74: [[1, 1], [76, 1], [166, 6], [163, 11], [129, 16], [164, 21], [110, 26], [167, 31], [125, 36], [165, 41], [106, 46]],
  75: [[1, 1], [163, 1], [76, 1], [166, 1], [129, 16], [164, 21], [110, 29], [167, 37], [125, 45], [165, 53], [106, 62]],
  76: [[1, 1], [163, 1], [76, 1], [166, 1], [129, 16], [164, 21], [110, 29], [167, 37], [125, 45], [165, 53], [106, 62]],
  77: [[52, 1], [2, 5], [22, 9], [12, 14], [168, 19], [15, 25], [141, 31], [46, 38], [170, 45], [169, 53]],
  78: [[22, 1], [2, 1], [12, 1], [52, 1], [168, 19], [15, 25], [141, 31], [46, 38], [43, 40], [170, 50], [169, 63]],
  79: [[1, 1], [173, 1], [174, 1], [2, 6], [24, 13], [39, 17], [107, 24], [171, 29], [172, 36], [123, 40], [135, 47]],
  80: [[1, 1], [2, 1], [173, 1], [174, 1], [24, 13], [39, 17], [107, 24], [171, 29], [172, 36], [26, 37], [123, 44], [135, 55]],
  81: [[1, 1], [179, 1], [70, 6], [36, 11], [175, 16], [72, 21], [178, 26], [177, 32], [77, 38], [63, 44], [176, 50]],
  82: [[1, 1], [36, 1], [70, 1], [179, 1], [175, 16], [72, 21], [178, 26], [177, 35], [130, 44], [63, 53], [176, 62]],
  83: [[58, 1], [51, 6], [57, 11], [43, 16], [183, 21], [182, 26], [180, 31], [46, 36], [17, 41], [181, 46]],
  84: [[2, 1], [58, 1], [49, 9], [43, 13], [130, 21], [47, 25], [184, 33], [59, 37], [46, 45]],
  85: [[43, 1], [2, 1], [58, 1], [49, 1], [130, 21], [47, 25], [184, 38], [59, 47], [46, 60]],
  86: [[171, 1], [2, 9], [187, 17], [186, 21], [109, 29], [141, 37], [185, 41], [40, 49]],
  87: [[171, 1], [2, 1], [186, 1], [187, 1], [188, 1], [109, 29], [189, 34], [141, 42], [185, 51], [40, 64]],
  88: [[91, 1], [191, 1], [33, 4], [107, 8], [190, 13], [94, 19], [63, 26], [192, 34], [193, 43], [194, 53]],
  89: [[91, 1], [33, 1], [191, 1], [107, 8], [190, 13], [94, 19], [63, 26], [192, 34], [193, 47], [194, 61]],
  90: [[1, 1], [26, 1], [196, 8], [36, 15], [186, 22], [29, 29], [57, 36], [195, 43], [185, 50]],
  91: [[36, 1], [186, 1], [26, 1], [29, 1], [198, 36], [197, 43]],
  92: [[145, 1], [200, 1], [203, 8], [173, 13], [199, 16], [102, 21], [201, 28], [204, 33], [205, 36], [202, 41], [113, 48]],
  93: [[145, 1], [200, 1], [203, 1], [173, 13], [199, 16], [102, 21], [206, 25], [201, 31], [204, 39], [205, 45], [202, 53], [113, 64]],
  94: [[145, 1], [200, 1], [203, 1], [173, 13], [199, 16], [102, 21], [206, 25], [201, 31], [204, 39], [205, 45], [202, 53], [113, 64]],
  95: [[1, 1], [63, 1], [207, 8], [163, 12], [33, 19], [47, 23], [208, 30], [79, 34], [69, 41], [209, 45], [80, 52], [106, 56]],
  96: [[91, 1], [145, 1], [107, 7], [39, 11], [171, 17], [191, 21], [210, 27], [123, 31], [135, 37], [133, 41], [153, 47]],
  97: [[91, 1], [107, 1], [39, 1], [145, 1], [202, 1], [171, 17], [191, 21], [210, 29], [123, 35], [135, 43], [133, 49], [153, 57]],
  98: [[28, 1], [57, 5], [211, 12], [33, 16], [215, 23], [168, 27], [212, 34], [29, 38], [213, 45], [214, 49]],
  99: [[211, 1], [57, 1], [33, 1], [28, 1], [19, 1], [215, 23], [168, 27], [212, 38], [29, 42], [213, 57], [214, 65]],
  100: [[1, 1], [217, 1], [63, 8], [175, 15], [178, 21], [164, 27], [110, 32], [75, 37], [77, 42], [165, 46], [216, 49]],
  101: [[1, 1], [175, 1], [63, 1], [217, 1], [178, 21], [164, 27], [110, 34], [75, 41], [77, 48], [165, 54], [216, 59]],
  102: [[145, 1], [218, 1], [184, 1], [151, 7], [3, 13], [39, 19], [38, 25], [7, 31], [8, 37], [6, 43]],
  103: [[39, 1], [145, 1], [218, 1], [168, 19], [219, 31]],
  104: [[2, 1], [22, 5], [220, 9], [171, 13], [57, 17], [48, 21], [221, 25], [47, 29], [181, 33], [89, 37], [222, 41], [106, 45]],
  105: [[171, 1], [22, 1], [2, 1], [220, 1], [57, 17], [48, 21], [221, 25], [47, 32], [181, 39], [89, 46], [222, 53], [106, 61]],
  106: [[81, 1], [159, 1], [210, 6], [225, 11], [224, 16], [229, 20], [48, 21], [226, 26], [148, 31], [124, 36], [228, 41], [223, 46], [227, 51]],
  107: [[230, 1], [159, 1], [46, 7], [49, 13], [236, 20], [232, 26], [233, 26], [234, 26], [238, 32], [231, 38], [237, 44], [235, 50]],
  108: [[200, 1], [36, 7], [76, 12], [183, 18], [168, 23], [61, 29], [107, 34], [69, 40], [63, 45], [239, 51]],
  109: [[1, 1], [191, 1], [240, 9], [164, 17], [190, 21], [16, 25], [64, 33], [165, 41], [204, 45], [194, 49]],
  110: [[1, 1], [164, 1], [240, 1], [191, 1], [190, 21], [16, 25], [64, 33], [165, 44], [204, 51], [194, 58]],
  111: [[87, 1], [22, 1], [168, 10], [43, 15], [18, 24], [167, 29], [88, 38], [141, 43], [125, 52], [90, 57]],
  112: [[168, 1], [87, 1], [43, 1], [22, 1], [18, 24], [167, 29], [88, 38], [141, 46], [125, 58], [90, 66]],
  113: [[91, 1], [2, 1], [22, 5], [239, 9], [241, 13], [92, 17], [94, 23], [93, 29], [219, 35], [76, 41], [75, 49], [106, 57]],
  114: [[162, 1], [242, 1], [8, 4], [117, 10], [4, 13], [7, 19], [0, 22], [207, 28], [119, 31], [38, 37], [69, 40], [243, 46]],
  115: [[230, 1], [57, 1], [23, 7], [22, 13], [134, 19], [231, 25], [47, 31], [228, 37], [244, 43], [227, 49]],
  116: [[28, 1], [16, 8], [57, 15], [24, 22], [245, 29], [46, 36], [25, 43], [246, 50]],
  117: [[57, 1], [24, 1], [16, 1], [28, 1], [245, 29], [46, 40], [25, 51], [246, 62]],
  118: [[22, 1], [58, 1], [136, 1], [36, 10], [87, 15], [214, 24], [43, 29], [247, 38], [88, 43], [46, 52], [90, 57]],
  119: [[22, 1], [36, 1], [58, 1], [136, 1], [87, 15], [214, 24], [43, 29], [247, 41], [88, 49], [46, 61], [90, 69]],
  120: [[1, 1], [33, 1], [24, 6], [30, 10], [150, 15], [248, 19], [77, 24], [160, 28], [94, 33], [75, 37], [100, 42], [25, 46]],
  121: [[24, 1], [150, 1], [77, 1], [30, 1], [102, 33]],
  122: [[161, 1], [39, 5], [249, 8], [210, 12], [92, 15], [75, 19], [151, 19], [252, 22], [96, 26], [37, 29], [251, 33], [154, 36], [155, 40], [123, 43], [250, 47], [40, 50]],
  123: [[57, 1], [52, 1], [48, 6], [49, 11], [181, 16], [46, 21], [20, 26], [17, 31], [180, 36], [74, 41], [182, 46]],
  124: [[91, 1], [200, 1], [254, 1], [255, 1], [92, 21], [233, 25], [113, 35], [257, 41], [85, 51], [256, 57], [253, 67]],
  125: [[234, 1], [57, 1], [52, 1], [75, 17], [77, 25], [63, 36], [71, 47], [73, 58]],
  126: [[232, 1], [57, 1], [12, 1], [240, 1], [16, 25], [258, 33], [13, 41], [102, 49], [169, 57]],
  127: [[211, 1], [48, 1], [207, 7], [139, 13], [33, 19], [159, 25], [229, 31], [212, 37], [147, 43], [180, 49]],
  128: [[1, 1], [22, 1], [47, 4], [87, 8], [18, 13], [49, 19], [133, 26], [109, 34], [89, 43], [141, 53]],
  129: [[259, 1], [1, 15], [214, 30]],
  130: [[89, 1], [23, 20], [14, 25], [57, 30], [245, 35], [25, 40], [31, 45], [246, 50], [260, 55]],
  131: [[2, 1], [93, 1], [24, 1], [261, 7], [85, 13], [102, 19], [256, 25], [185, 31], [31, 37], [40, 43], [25, 49], [189, 55]],
  132: [[262, 1]],
  133: [[1, 1], [22, 1], [84, 1], [51, 8], [2, 16], [52, 23], [23, 30], [250, 36], [141, 42]],
  134: [[1, 1], [22, 1], [84, 1], [51, 8], [24, 16], [52, 23], [23, 30], [186, 36], [64, 42], [192, 47], [25, 52]],
  135: [[1, 1], [22, 1], [84, 1], [51, 8], [70, 16], [52, 23], [81, 30], [45, 36], [72, 42], [46, 47], [73, 52]],
  136: [[1, 1], [22, 1], [84, 1], [51, 8], [12, 16], [52, 23], [23, 30], [15, 36], [240, 42], [57, 47], [13, 52]],
  137: [[1, 1], [264, 1], [265, 1], [46, 9], [37, 12], [150, 20], [263, 24], [177, 32], [130, 36], [251, 44], [176, 48]],
  138: [[26, 1], [162, 1], [23, 13], [24, 19], [215, 25], [57, 31], [29, 37], [243, 43], [266, 49], [25, 55]],
  139: [[23, 1], [24, 1], [26, 1], [162, 1], [215, 25], [57, 31], [29, 37], [197, 40], [243, 46], [266, 55], [25, 65]],
  140: [[11, 1], [33, 1], [117, 13], [57, 19], [215, 25], [51, 31], [228, 37], [179, 43], [119, 49], [266, 55]],
  141: [[11, 1], [57, 1], [117, 1], [33, 1], [182, 1], [215, 25], [51, 31], [228, 37], [17, 40], [179, 46], [119, 55], [266, 65]],
  142: [[20, 1], [46, 8], [23, 15], [36, 22], [266, 29], [18, 36], [141, 43], [260, 50]],
  143: [[1, 1], [172, 5], [76, 9], [146, 13], [171, 17], [174, 21], [109, 25], [267, 29], [85, 33], [268, 37], [269, 41], [270, 45], [110, 49], [260, 53]],
  144: [[34, 1], [255, 1], [261, 13], [46, 25], [148, 37], [185, 49], [151, 61], [253, 73], [189, 85]],
  145: [[58, 1], [70, 1], [72, 13], [46, 25], [237, 37], [59, 49], [217, 61], [75, 73], [73, 85]],
  146: [[20, 1], [12, 1], [15, 13], [46, 25], [228, 37], [13, 49], [40, 61], [21, 73], [271, 85]],
  147: [[61, 1], [57, 1], [72, 8], [245, 15], [14, 22], [69, 29], [46, 36], [40, 43], [272, 50], [260, 57]],
  148: [[61, 1], [57, 1], [72, 1], [245, 1], [14, 22], [69, 29], [46, 38], [40, 47], [272, 56], [260, 65]],
  149: [[61, 1], [57, 1], [72, 1], [245, 1], [14, 22], [69, 29], [46, 38], [40, 47], [20, 55], [272, 61], [260, 75]],
  150: [[107, 1], [39, 1], [161, 11], [261, 22], [77, 33], [150, 44], [40, 55], [123, 66], [135, 77], [153, 88], [172, 99]],
  151: [[91, 1], [262, 10], [231, 20], [95, 30], [123, 40], [266, 50]]
};

const LEARNSETS = {};
function learnset(id) { return LEARNSETS[id] || (LEARNSETS[id] = (LEARNSET_OVERRIDE[id] || []).map(([mi, lv]) => ({ ...MV[mi], lv }))); }
const ppOf = m => m.pp || 20;
function movesAt(id, lv) {
  let sel = learnset(id).filter(m => m.lv <= lv).slice(-4);
  if (!sel.length) sel = [MV[1]];
  if (!sel.some(m => m.c !== 's') && ![132, 63, 129, 11, 14].includes(id)) sel[0] = MV[1];
  return sel.map(m => ({ i: m.i, pp: ppOf(m), max: ppOf(m) }));
}

/* =========================================================================
   ITENS — inclui as 5 pedras de evolução
   ========================================================================= */
const ITEMS = {
  ball: { n: { pt: 'Pokébola', en: 'Poké Ball', es: 'Poké Ball' }, d: { pt: 'Captura básica.', en: 'Basic capture.', es: 'Captura básica.' }, price: 200, mult: 1, kind: 'ball', sprite: 'poke-ball' },
  great: { n: { pt: 'Great Ball', en: 'Great Ball', es: 'Super Ball' }, d: { pt: 'Captura melhorada.', en: 'Better capture rate.', es: 'Mejor captura.' }, price: 600, mult: 1.5, kind: 'ball', sprite: 'great-ball' },
  ultra: { n: { pt: 'Ultra Ball', en: 'Ultra Ball', es: 'Ultra Ball' }, d: { pt: 'Alta taxa de captura.', en: 'High capture rate.', es: 'Alta tasa de captura.' }, price: 1200, mult: 2, kind: 'ball', sprite: 'ultra-ball' },
  master: { n: { pt: 'Master Ball', en: 'Master Ball', es: 'Master Ball' }, d: { pt: 'Captura sem falhar.', en: 'Never fails.', es: 'No falla nunca.' }, price: 0, mult: 255, kind: 'ball', sprite: 'master-ball' },
  potion: { n: { pt: 'Poção', en: 'Potion', es: 'Poción' }, d: { pt: 'Recupera 30 HP.', en: 'Restores 30 HP.', es: 'Restaura 30 PS.' }, price: 300, heal: 30, kind: 'heal', sprite: 'potion' },
  super: { n: { pt: 'Super Poção', en: 'Super Potion', es: 'Superpoción' }, d: { pt: 'Recupera 90 HP.', en: 'Restores 90 HP.', es: 'Restaura 90 PS.' }, price: 700, heal: 90, kind: 'heal', sprite: 'super-potion' },
  hyper: { n: { pt: 'Poção Hiper', en: 'Hyper Potion', es: 'Poción Hiper' }, d: { pt: 'Recupera 200 HP.', en: 'Restores 200 HP.', es: 'Restaura 200 PS.' }, price: 1500, heal: 200, kind: 'heal', sprite: 'hyper-potion' },
  max: { n: { pt: 'Poção Máxima', en: 'Max Potion', es: 'Poción Máxima' }, d: { pt: 'Recupera todo o HP.', en: 'Fully restores HP.', es: 'Restaura todos los PS.' }, price: 2500, heal: 999, kind: 'heal', sprite: 'max-potion' },
  
  tm39: { n: { pt: 'TM39 - Tumba de Pedra', en: 'TM39 Rock Tomb', es: 'MT39 Tumba Rocas' }, d: { pt: 'Ensina Rock Tomb.', en: 'Teaches Rock Tomb.', es: 'Enseña Tumba Rocas.' }, price: 3000, kind: 'tm', move: 'rock-tomb', sprite: 'tm-rock' },
  tm03: { n: { pt: 'TM03 - Pulso d\'Água', en: 'TM03 Water Pulse', es: 'MT03 Hidropulso' }, d: { pt: 'Ensina Water Pulse.', en: 'Teaches Water Pulse.', es: 'Enseña Hidropulso.' }, price: 3000, kind: 'tm', move: 'water-pulse', sprite: 'tm-water' },
  tm34: { n: { pt: 'TM34 - Onda de Choque', en: 'TM34 Shock Wave', es: 'MT34 Onda Voltio' }, d: { pt: 'Ensina Shock Wave.', en: 'Teaches Shock Wave.', es: 'Enseña Onda Voltio.' }, price: 3000, kind: 'tm', move: 'shock-wave', sprite: 'tm-electric' },
  tm19: { n: { pt: 'TM19 - Giga Dreno', en: 'TM19 Giga Drain', es: 'MT19 Gigadrenado' }, d: { pt: 'Ensina Giga Drain.', en: 'Teaches Giga Drain.', es: 'Enseña Gigadrenado.' }, price: 3000, kind: 'tm', move: 'giga-drain', sprite: 'tm-grass' },
  tm06: { n: { pt: 'TM06 - Tóxico', en: 'TM06 Toxic', es: 'MT06 Tóxico' }, d: { pt: 'Ensina Toxic.', en: 'Teaches Toxic.', es: 'Enseña Tóxico.' }, price: 3000, kind: 'tm', move: 'toxic', sprite: 'tm-poison' },
  tm04: { n: { pt: 'TM04 - Mente Calma', en: 'TM04 Calm Mind', es: 'MT04 Paz Mental' }, d: { pt: 'Ensina Calm Mind.', en: 'Teaches Calm Mind.', es: 'Enseña Paz Mental.' }, price: 3000, kind: 'tm', move: 'calm-mind', sprite: 'tm-psychic' },
  tm38: { n: { pt: 'TM38 - Explosão de Fogo', en: 'TM38 Fire Blast', es: 'MT38 Llamarada' }, d: { pt: 'Ensina Fire Blast.', en: 'Teaches Fire Blast.', es: 'Enseña Llamarada.' }, price: 3000, kind: 'tm', move: 'fire-blast', sprite: 'tm-fire' },
  tm26: { n: { pt: 'TM26 - Terremoto', en: 'TM26 Earthquake', es: 'MT26 Terremoto' }, d: { pt: 'Ensina Earthquake.', en: 'Teaches Earthquake.', es: 'Enseña Terremoto.' }, price: 3000, kind: 'tm', move: 'earthquake', sprite: 'tm-ground' },
  hm03: { n: { pt: 'HM03 - Surfe', en: 'HM03 Surf', es: 'MO03 Surf' }, d: { pt: 'Ensina Surf.', en: 'Teaches Surf.', es: 'Enseña Surf.' }, price: 3000, kind: 'tm', move: 'surf', sprite: 'tm-water' },
  candy: { n: { pt: 'Doce Raro', en: 'Rare Candy', es: 'Caramelo Raro' }, d: { pt: 'Sobe um nível.', en: 'Raises the level by one.', es: 'Sube un nivel.' }, price: 4800, kind: 'candy', sprite: 'rare-candy' },
  full: { n: { pt: 'Restaurar Tudo', en: 'Full Restore', es: 'Restauración Total' }, d: { pt: 'Recupera todo o HP e remove status.', en: 'Fully restores HP and cures status.', es: 'Restaura todo el PS y cura el estado.' }, price: 3000, heal: 999, kind: 'fullrestore', sprite: 'full-restore' },
  cure: { n: { pt: 'Cura Total', en: 'Full Heal', es: 'Cura Total' }, d: { pt: 'Remove status negativos.', en: 'Cures any status.', es: 'Cura cualquier estado.' }, price: 400, kind: 'cure', sprite: 'full-heal' },
        maxrevive: { n: { pt: 'Máx. Reviver', en: 'Max Revive', es: 'Max Revivir' }, d: { pt: 'Revive com HP cheio.', en: 'Revives with full HP.', es: 'Revive con todo el PS.' }, price: 4000, kind: 'revive', full: true, sprite: 'max-revive' },
  revive: { n: { pt: 'Reviver', en: 'Revive', es: 'Revivir' }, d: { pt: 'Revive com metade do HP.', en: 'Revives with half HP.', es: 'Revive con la mitad de PS.' }, price: 1500, kind: 'revive', sprite: 'revive' },
  fire: { n: { pt: 'Pedra do Fogo', en: 'Fire Stone', es: 'Piedra Fuego' }, d: { pt: 'Evolui certos Pokémon de Fogo.', en: 'Evolves certain Fire Pokémon.', es: 'Evoluciona ciertos Pokémon de Fuego.' }, price: 2100, kind: 'stone', stone: 'fire', sprite: 'fire-stone' },
  water: { n: { pt: 'Pedra da Água', en: 'Water Stone', es: 'Piedra Agua' }, d: { pt: 'Evolui certos Pokémon de Água.', en: 'Evolves certain Water Pokémon.', es: 'Evoluciona ciertos Pokémon de Agua.' }, price: 2100, kind: 'stone', stone: 'water', sprite: 'water-stone' },
  thunder: { n: { pt: 'Pedra do Trovão', en: 'Thunder Stone', es: 'Piedra Trueno' }, d: { pt: 'Evolui certos Pokémon Elétricos.', en: 'Evolves certain Electric Pokémon.', es: 'Evoluciona ciertos Pokémon Eléctricos.' }, price: 2100, kind: 'stone', stone: 'thunder', sprite: 'thunder-stone' },
  leaf: { n: { pt: 'Pedra da Folha', en: 'Leaf Stone', es: 'Piedra Hoja' }, d: { pt: 'Evolui certos Pokémon de Planta.', en: 'Evolves certain Grass Pokémon.', es: 'Evoluciona ciertos Pokémon de Planta.' }, price: 2100, kind: 'stone', stone: 'leaf', sprite: 'leaf-stone' },
  moon: { n: { pt: 'Pedra da Lua', en: 'Moon Stone', es: 'Piedra Lunar' }, d: { pt: 'Evolui certos Pokémon.', en: 'Evolves certain Pokémon.', es: 'Evoluciona ciertos Pokémon.' }, price: 2100, kind: 'stone', stone: 'moon', sprite: 'moon-stone' },
  mint: { n: { pt: 'Menta Misteriosa', en: 'Mysterious Mint', es: 'Menta Misteriosa' }, d: { pt: 'Permite escolher a natureza de um Pokémon.', en: 'Lets you choose a Pokémon nature.', es: 'Te permite elegir la naturaleza de un Pokémon.' }, price: 6000, kind: 'mint', sprite: 'data:image/png;base64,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' },
  ether: { n: { pt: 'Éter', en: 'Ether', es: 'Éter' }, d: { pt: 'Restaura 10 PP de um golpe escolhido.', en: 'Restores 10 PP of one chosen move.', es: 'Restaura 10 PP de un movimiento elegido.' }, price: 1200, kind: 'ppone', pp: 10, sprite: 'ether' },
  elixir: { n: { pt: 'Elixir', en: 'Elixir', es: 'Elixir' }, d: { pt: 'Restaura 10 PP de todos os golpes.', en: 'Restores 10 PP of every move.', es: 'Restaura 10 PP de todos los movimientos.' }, price: 3000, kind: 'ppall', pp: 10, sprite: 'elixir' },
  helixfossil: { n: { pt: 'Fóssil Hélix', en: 'Helix Fossil', es: 'Fósil Hélix' }, d: { pt: 'Pode ser revivido em Omanyte.', en: 'Can be revived into Omanyte.', es: 'Puede revivirse en Omanyte.' }, price: 4000, kind: 'fossil', revive: 138, sprite: 'helix-fossil' },
  domefossil: { n: { pt: 'Fóssil Domo', en: 'Dome Fossil', es: 'Fósil Domo' }, d: { pt: 'Pode ser revivido em Kabuto.', en: 'Can be revived into Kabuto.', es: 'Puede revivirse en Kabuto.' }, price: 4000, kind: 'fossil', revive: 140, sprite: 'dome-fossil' },
  oldamber: { n: { pt: 'Âmbar Antigo', en: 'Old Amber', es: 'Ámbar Antiguo' }, d: { pt: 'Pode ser revivido em Aerodactyl.', en: 'Can be revived into Aerodactyl.', es: 'Puede revivirse en Aerodactyl.' }, price: 5000, kind: 'fossil', revive: 142, sprite: 'old-amber' },
  expall: { n: { pt: 'Exp. All', en: 'Exp. All', es: 'Exp. Compartida' }, d: { pt: 'Todo o time em campo passa a ganhar XP junto, para sempre.', en: 'Your whole active team permanently gains XP together.', es: 'Todo tu equipo activo gana XP en conjunto, para siempre.' }, price: 5000, kind: 'key', sprite: 'exp-share' }
};
const BADGE = {
  boulder: { pt: 'Pedra', en: 'Boulder', es: 'Roca' }, cascade: { pt: 'Cascata', en: 'Cascade', es: 'Cascada' },
  thunder: { pt: 'Trovão', en: 'Thunder', es: 'Trueno' }, rainbow: { pt: 'Arco-Íris', en: 'Rainbow', es: 'Arcoíris' },
  soul: { pt: 'Alma', en: 'Soul', es: 'Alma' }, volcano: { pt: 'Vulcão', en: 'Volcano', es: 'Volcán' },
  marsh: { pt: 'Pântano', en: 'Marsh', es: 'Pantano' }, earth: { pt: 'Terra', en: 'Earth', es: 'Tierra' },
  champion: { pt: 'Campeão', en: 'Champion', es: 'Campeón' }
};
const BADGE_ORDER = ['boulder', 'cascade', 'thunder', 'rainbow', 'soul', 'marsh', 'volcano', 'earth'];
/* Restrição da loja por insígnias: item -> nº mínimo de insígnias */
const ITEM_TIER = {
  ball: 0, potion: 0, cure: 0, great: 2, super: 2, ultra: 5, hyper: 5, revive: 5, maxrevive: 7, ether: 5, max: 7, full: 7, elixir: 7,
  fire: 4, water: 4, thunder: 4, leaf: 4, moon: 4, mint: 8, helixfossil: 8, domefossil: 8, oldamber: 8, expall: 3, candy: 8, master: 99
};
function badgeCount() { return G ? G.badges.filter(b => b !== 'champion').length : 0; }
function itemUnlocked(k) { return badgeCount() >= (ITEM_TIER[k] || 0); }

/* =========================================================================
   NATUREZAS — 25 naturezas, cada uma sobe 10% um status e baixa 10% outro
   ========================================================================= */
const NATURES = [
  { n: { pt: 'Rígida', en: 'Hardy', es: 'Firme' }, up: null, down: null },
  { n: { pt: 'Solitária', en: 'Lonely', es: 'Solitaria' }, up: 'atk', down: 'def' },
  { n: { pt: 'Ousada', en: 'Bold', es: 'Audaz' }, up: 'def', down: 'atk' },
  { n: { pt: 'Curiosa', en: 'Docile', es: 'Dócil' }, up: null, down: null },
  { n: { pt: 'Suave', en: 'Relaxed', es: 'Relajada' }, up: 'def', down: 'spe' },
  { n: { pt: 'Impetuosa', en: 'Impish', es: 'Agitada' }, up: 'def', down: 'spa' },
  { n: { pt: 'Lax', en: 'Lax', es: 'Floja' }, up: 'def', down: 'spd' },
  { n: { pt: 'Tímida', en: 'Timid', es: 'Miedosa' }, up: 'spe', down: 'atk' },
  { n: { pt: 'Hasty', en: 'Hasty', es: 'Activa' }, up: 'spe', down: 'def' },
  { n: { pt: 'Serena', en: 'Serious', es: 'Seria' }, up: null, down: null },
  { n: { pt: 'Jovial', en: 'Jolly', es: 'Alegre' }, up: 'spe', down: 'spa' },
  { n: { pt: 'Ingênua', en: 'Naive', es: 'Ingenua' }, up: 'spe', down: 'spd' },
  { n: { pt: 'Modesta', en: 'Modest', es: 'Modesta' }, up: 'spa', down: 'atk' },
  { n: { pt: 'Mansa', en: 'Mild', es: 'Dulce' }, up: 'spa', down: 'def' },
  { n: { pt: 'Quieta', en: 'Quiet', es: 'Quieta' }, up: 'spa', down: 'spe' },
  { n: { pt: 'Peculiar', en: 'Bashful', es: 'Extraña' }, up: null, down: null },
  { n: { pt: 'Rude', en: 'Rash', es: 'Alocada' }, up: 'spa', down: 'spd' },
  { n: { pt: 'Calma', en: 'Calm', es: 'Calmada' }, up: 'spd', down: 'atk' },
  { n: { pt: 'Gentil', en: 'Gentle', es: 'Amable' }, up: 'spd', down: 'def' },
  { n: { pt: 'Sonolenta', en: 'Sassy', es: 'Grosera' }, up: 'spd', down: 'spe' },
  { n: { pt: 'Cuidadosa', en: 'Careful', es: 'Cauta' }, up: 'spd', down: 'spa' },
  { n: { pt: 'Travessa', en: 'Quirky', es: 'Rara' }, up: null, down: null },
  { n: { pt: 'Brava', en: 'Brave', es: 'Audaz2' }, up: 'atk', down: 'spe' },
  { n: { pt: 'Agressiva', en: 'Adamant', es: 'Firme2' }, up: 'atk', down: 'spa' },
  { n: { pt: 'Malandra', en: 'Naughty', es: 'Pícara' }, up: 'atk', down: 'spd' }
];
function natureName(nt) { return nt.n[LANG] || nt.n.en; }

/* =========================================================================
   HABILIDADES — 8 habilidades passivas funcionais
   ========================================================================= */
const ABIL = {
  overgrow: { n: { pt: 'Overgrow', en: 'Overgrow', es: 'Espesura' }, d: { pt: 'Golpes de Planta ficam mais fortes com HP baixo.', en: 'Grass moves get stronger at low HP.', es: 'Movimientos de Planta más fuertes con poca vida.' } },
  blaze: { n: { pt: 'Blaze', en: 'Blaze', es: 'Mar Llamas' }, d: { pt: 'Golpes de Fogo ficam mais fortes com HP baixo.', en: 'Fire moves get stronger at low HP.', es: 'Movimientos de Fuego más fuertes con poca vida.' } },
  torrent: { n: { pt: 'Torrent', en: 'Torrent', es: 'Torrente' }, d: { pt: 'Golpes de Água ficam mais fortes com HP baixo.', en: 'Water moves get stronger at low HP.', es: 'Movimientos de Agua más fuertes con poca vida.' } },
  static: { n: { pt: 'Static', en: 'Static', es: 'Elec. Estática' }, d: { pt: 'Pode paralisar quem usa golpe físico contra ele.', en: 'May paralyze on contact from a physical move.', es: 'Puede paralizar al atacante físico.' } },
  intimidate: { n: { pt: 'Intimidate', en: 'Intimidate', es: 'Intimidación' }, d: { pt: 'Reduz o Ataque do oponente ao entrar em campo.', en: 'Lowers the opponent Attack on entry.', es: 'Baja el Ataque rival al entrar.' } },
  levitate: { n: { pt: 'Levitate', en: 'Levitate', es: 'Levitación' }, d: { pt: 'Imune a golpes do tipo Terrestre.', en: 'Immune to Ground-type moves.', es: 'Inmune a movimientos de Tierra.' } },
  guts: { n: { pt: 'Guts', en: 'Guts', es: 'Agallas' }, d: { pt: 'Ataque sobe quando está com status, ignora a penalidade da queimadura.', en: 'Attack rises when statused, ignores burn penalty.', es: 'El Ataque sube con estado, ignora la quemadura.' } },
  sturdy: { n: { pt: 'Sturdy', en: 'Sturdy', es: 'Robustez' }, d: { pt: 'Sobrevive com 1 HP a um golpe fatal vindo de HP cheio.', en: 'Survives a fatal hit from full HP with 1 HP.', es: 'Sobrevive con 1 PS a un golpe fatal desde PS lleno.' } },
  run_away: { n: { pt: 'Run Away', en: 'Run Away', es: 'Fuga' }, d: { pt: 'Foge de batalhas selvagens sempre.', en: 'Always escapes wild battles.', es: 'Siempre huye de salvajes.' } },
  keen_eye: { n: { pt: 'Keen Eye', en: 'Keen Eye', es: 'Vista Lince' }, d: { pt: 'A precisão não pode ser reduzida.', en: 'Accuracy cannot be lowered.', es: 'Precisión no puede bajar.' } },
  clear_body: { n: { pt: 'Clear Body', en: 'Clear Body', es: 'Cuerpo Puro' }, d: { pt: 'Atributos não podem ser reduzidos.', en: 'Stats cannot be lowered.', es: 'Estadísticas no pueden bajar.' } },
  synchronize: { n: { pt: 'Synchronize', en: 'Synchronize', es: 'Sincronía' }, d: { pt: 'Passa queimadura, paralisia ou veneno.', en: 'Passes burn, poison or paralysis.', es: 'Pasa quemadura, veneno o parálisis.' } },
  thick_fat: { n: { pt: 'Thick Fat', en: 'Thick Fat', es: 'Sebo' }, d: { pt: 'Recebe 50% de dano de Gelo e Fogo.', en: 'Takes 50% damage from Ice/Fire.', es: 'Recibe 50% daño de Hielo/Fuego.' } },
  flash_fire: { n: { pt: 'Flash Fire', en: 'Flash Fire', es: 'Absorbe Fuego' }, d: { pt: 'Imune a Fogo. Absorve para ficar mais forte.', en: 'Immune to Fire. Absorbs to boost.', es: 'Inmune a Fuego. Absorbe para boost.' } },
  water_absorb: { n: { pt: 'Water Absorb', en: 'Water Absorb', es: 'Absorbe Agua' }, d: { pt: 'Imune a Água. Absorve para curar.', en: 'Immune to Water. Absorbs to heal.', es: 'Inmune a Agua. Absorbe para curar.' } },
  volt_absorb: { n: { pt: 'Volt Absorb', en: 'Volt Absorb', es: 'Absorbe Elec' }, d: { pt: 'Imune a Elétrico. Absorve para curar.', en: 'Immune to Electric. Absorbs to heal.', es: 'Inmune a Eléctrico. Absorbe para curar.' } },
  chlorophyll: { n: { pt: 'Chlorophyll', en: 'Chlorophyll', es: 'Clorofila' }, d: { pt: 'Dobro de Velocidade no sol.', en: 'Double Speed in sun.', es: 'Doble Velocidad en sol.' } },
  swift_swim: { n: { pt: 'Swift Swim', en: 'Swift Swim', es: 'Nado Rápido' }, d: { pt: 'Dobro de Velocidade na chuva.', en: 'Double Speed in rain.', es: 'Doble Velocidad en lluvia.' } },
  shed_skin: { n: { pt: 'Shed Skin', en: 'Shed Skin', es: 'Mudar' }, d: { pt: 'Pode curar status no fim do turno.', en: 'May cure status at end of turn.', es: 'Puede curar estado al final.' } },
  compound_eyes: { n: { pt: 'Compound Eyes', en: 'Compound Eyes', es: 'Ojo Compuesto' }, d: { pt: 'Aumenta a precisão dos golpes.', en: 'Increases move accuracy.', es: 'Aumenta precisión de golpes.' } },
  pressure: { n: { pt: 'Pressure', en: 'Pressure', es: 'Presión' }, d: { pt: 'Oponente gasta 2 PP por ataque.', en: 'Opponent uses 2 PP per attack.', es: 'Rival gasta 2 PP por ataque.' } },
  rock_head: { n: { pt: 'Rock Head', en: 'Rock Head', es: 'Cabeza Roca' }, d: { pt: 'Não recebe dano de recuo.', en: 'Takes no recoil damage.', es: 'No recibe daño de retroceso.' } },
  natural_cure: { n: { pt: 'Natural Cure', en: 'Natural Cure', es: 'Cura Natural' }, d: { pt: 'Cura status ao ser trocado.', en: 'Cures status upon switching.', es: 'Cura estado al cambiar.' } }
};
const ABIL_D = {
  swarm: { pt: 'Golpes de Inseto ficam mais fortes com HP baixo.', en: 'Bug moves get stronger at low HP.', es: 'Movimientos de Bicho más fuertes con poca vida.' },
  poison_point: { pt: 'Pode envenenar quem encostar nele.', en: 'May poison on contact.', es: 'Puede envenenar al contacto.' },
  effect_spore: { pt: 'Pode envenenar, paralisar ou adormecer quem encostar nele.', en: 'May poison, paralyze or put to sleep on contact.', es: 'Puede envenenar, paralizar o dormir al contacto.' },
  sand_veil: { pt: 'Mais difícil de acertar na tempestade de areia.', en: 'Harder to hit in a sandstorm.', es: 'Más evasión en tormenta de arena.' },
  inner_focus: { pt: 'Nunca recua.', en: 'Never flinches.', es: 'Nunca retrocede.' },
  damp: { pt: 'Impede explosões.', en: 'Prevents explosions.', es: 'Evita explosiones.' },
  vital_spirit: { pt: 'Nunca adormece.', en: 'Cannot fall asleep.', es: 'No puede dormirse.' },
  insomnia: { pt: 'Nunca adormece.', en: 'Cannot fall asleep.', es: 'No puede dormirse.' },
  limber: { pt: 'Nunca fica paralisado.', en: 'Cannot be paralyzed.', es: 'No puede paralizarse.' },
  own_tempo: { pt: 'Nunca fica confuso.', en: 'Cannot be confused.', es: 'No puede confundirse.' },
  shell_armor: { pt: 'Imune a golpes críticos.', en: 'Immune to critical hits.', es: 'Inmune a golpes críticos.' },
  hyper_cutter: { pt: 'O Ataque não pode ser reduzido.', en: 'Attack cannot be lowered.', es: 'El Ataque no puede bajar.' },
  soundproof: { pt: 'Imune a golpes de som.', en: 'Immune to sound moves.', es: 'Inmune a movimientos de sonido.' },
  early_bird: { pt: 'Acorda duas vezes mais rápido.', en: 'Wakes up twice as fast.', es: 'Despierta el doble de rápido.' },
  pickup: { pt: 'Às vezes acha um item depois da batalha.', en: 'Sometimes finds an item after battle.', es: 'A veces encuentra un objeto tras el combate.' }
};
const EXTRA_ABILS = ['swarm', 'poison_point', 'effect_spore', 'cute_charm', 'sand_veil', 'inner_focus', 'damp', 'vital_spirit', 'pickup', 'oblivious', 'magnet_pull', 'stench', 'shell_armor', 'insomnia', 'hyper_cutter', 'soundproof', 'limber', 'own_tempo', 'lightning_rod', 'early_bird', 'illuminate', 'trace'];
EXTRA_ABILS.forEach(a => {
  const name = a.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  ABIL[a] = { n: { pt: name, en: name, es: name }, d: ABIL_D[a] || { pt: 'Não muda nada nas batalhas deste jogo.', en: 'No effect in this game.', es: 'Sin efecto en este juego.' } };
});
function abName(k) { return k ? (ABIL[k].n[LANG] || ABIL[k].n.en) : ''; }
const ABIL_MAP_GEN1 = "1:overgrow,4:blaze,7:torrent,10:swarm,11:shed_skin,12:compound_eyes,13:swarm,14:shed_skin,15:swarm,16:keen_eye,19:run_away,21:keen_eye,23:intimidate,25:static,27:sand_veil,29:poison_point,32:poison_point,35:cute_charm,37:flash_fire,39:cute_charm,41:inner_focus,43:chlorophyll,46:effect_spore,48:compound_eyes,50:sand_veil,52:pickup,54:damp,56:vital_spirit,58:intimidate,60:water_absorb,63:synchronize,66:guts,69:chlorophyll,72:clear_body,74:sturdy,77:run_away,79:oblivious,81:magnet_pull,83:keen_eye,85:run_away,87:thick_fat,89:stench,90:shell_armor,92:levitate,95:sturdy,96:insomnia,98:hyper_cutter,100:soundproof,102:chlorophyll,104:rock_head,106:limber,107:keen_eye,108:own_tempo,109:levitate,111:lightning_rod,113:natural_cure,114:chlorophyll,115:early_bird,116:swift_swim,118:swift_swim,120:illuminate,122:soundproof,123:swarm,124:oblivious,125:static,126:flash_fire,127:hyper_cutter,128:intimidate,129:swift_swim,130:intimidate,131:water_absorb,132:limber,133:run_away,134:water_absorb,135:volt_absorb,136:flash_fire,137:trace,138:swift_swim,140:swift_swim,142:rock_head,143:thick_fat,144:pressure,147:shed_skin,149:inner_focus,150:pressure";
function abilityFor(id) {
  const pairs = ABIL_MAP_GEN1.split(',');
  let best = 'overgrow';
  for (let p of pairs) {
    let [pid, abil] = p.split(':');
    if (+pid <= id) best = abil;
    else break;
  }
  return ABIL[best] ? best : 'overgrow';
}

/* =========================================================================
   JORNADA — wild = dia, wildN = noite (quando existir)
   ========================================================================= */
const T = (pt, en, es, sprite, mons, money, fpt, fen, fes) =>
  ({ name: { pt, en, es }, sprite, mons, money, fala: { pt: fpt, en: fen, es: fes } });
const LOC_DEF = [
  {
    n: { pt: 'Rota 1', en: 'Route 1', es: 'Ruta 1' }, bg: 'grass',
    d: {
      pt: 'Grama alta até onde a vista alcança. Bom lugar para os primeiros passos.',
      en: 'Tall grass as far as you can see. A good place for first steps.',
      es: 'Hierba alta hasta donde alcanza la vista. Buen lugar para empezar.'
    },
    wild: [16, 19], wildN: [19, 16], lv: [3, 5],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Jovem Joey', 'Youngster Joey', 'Chico Joey', 'youngster', [[19, 5]], 250,
        'Meu Rattata é top de linha!', 'My Rattata is in the top percentage!', '¡Mi Rattata es de los mejores!')
    },
    { t: 'w' },
    {
      t: 't', x: T('Garota Ana', 'Lass Ana', 'Chica Ana', 'lass', [[16, 6], [10, 5]], 300,
        'Vamos com tudo!', 'Let us give it everything!', '¡Vamos con todo!')
    }]
  },

  {
    n: { pt: 'Floresta de Viridian', en: 'Viridian Forest', es: 'Bosque Verde' }, bg: 'forest',
    d: {
      pt: 'Árvores fecham o céu. Insetos por todo canto — e dizem que há um Pikachu.',
      en: 'Trees blot out the sky. Bugs everywhere, and rumors of a Pikachu.',
      es: 'Los árboles tapan el cielo. Bichos por todas partes, y rumores de un Pikachu.'
    },
    wild: [10, 11, 13, 14, 25], wildN: [10, 11, 13, 14, 25], lv: [5, 8],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Caçador Rick', 'Bug Catcher Rick', 'Cazabichos Rick', 'bugcatcher', [[10, 7], [13, 7]], 320,
        'Insetos são os melhores!', 'Bug Pokémon are the best!', '¡Los Pokémon bicho son los mejores!')
    },
    { t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Caçador Ken', 'Bug Catcher Ken', 'Cazabichos Ken', 'bugcatcher', [[11, 9], [14, 9], [15, 10]], 400,
        'Minha coleção é imbatível.', 'My collection is unbeatable.', 'Mi colección es imbatible.')
    }]
  },

  {
    n: { pt: 'Ginásio de Pewter', en: 'Pewter Gym', es: 'Gimnasio de Ciudad Plateada' }, bg: 'rock',
    d: {
      pt: 'Piso de pedra, luz baixa. Brock espera no fundo do salão.',
      en: 'Stone floor, dim light. Brock waits at the far end.',
      es: 'Suelo de piedra, poca luz. Brock espera al fondo.'
    },
    wild: [], lv: [0, 0],
    ev: [
      {
        t: 'g', x: T('Líder Brock', 'Leader Brock', 'Líder Brock', 'brock', [[74, 12], [95, 15]], 1200,
          'Minha defesa de pedra é impenetrável!', 'My rock-hard defense is impenetrable!', '¡Mi defensa de roca es impenetrable!'), badge: 'boulder'
      },
      { t: 'amber_gift' }
    ]
  },

  {
    n: { pt: 'Monte Lua', en: 'Mt. Moon', es: 'Monte Moon' }, bg: 'cave',
    d: {
      pt: 'Túneis escuros. Morcegos, pedras e gente da Equipe Rocket.',
      en: 'Dark tunnels. Bats, boulders and Team Rocket.',
      es: 'Túneles oscuros. Murciélagos, rocas y el Team Rocket.'
    },
    wild: [41, 74, 35, 46, 27], wildN: [41, 74, 35, 46, 27], lv: [9, 13],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 'R', x: T('Recruta Rocket', 'Team Rocket Grunt', 'Recluta Rocket', 'rocket', [[23, 11], [88, 12]], 600,
        'Saia do caminho, pirralho.', 'Out of my way, brat.', 'Fuera de mi camino, mocoso.')
    },
    { t: 'w' },
    {
      t: 't', x: T('Nerd Miguel', 'Super Nerd Miguel', 'Cerebrito Miguel', 'scientist', [[100, 12], [81, 13]], 550,
        'Calculei sua derrota.', 'I calculated your defeat.', 'Calculé tu derrota.')
    },
    { t: 'fossil_choice' }]
  },

  {
    n: { pt: 'Ginásio de Cerulean', en: 'Cerulean Gym', es: 'Gimnasio de Ciudad Celeste' }, bg: 'water',
    d: {
      pt: 'Uma piscina enorme separa você da líder.', en: 'A huge pool stands between you and the leader.',
      es: 'Una piscina enorme te separa de la líder.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Misty', 'Leader Misty', 'Líder Misty', 'misty', [[120, 18], [121, 21]], 2000,
        'Minha política é ataque total com Pokémon de água!', 'My policy is an all-out offensive with Water Pokémon!',
        '¡Mi política es el ataque total con Pokémon de agua!'), badge: 'cascade'
    }]
  },

  {
    n: { pt: 'Rota 24', en: 'Route 24', es: 'Ruta 24' }, bg: 'grass',
    d: {
      pt: 'Uma ponte sobre água calma, com treinadores enfileirados esperando desafio.',
      en: 'A bridge over calm water, trainers lined up waiting for a challenge.',
      es: 'Un puente sobre agua tranquila, con entrenadores esperando desafío.'
    },
    wild: [43, 69, 63, 56, 52, 21, 54, 60, 23, 29, 32, 39], wildN: [43, 69, 63, 41, 48, 54, 23, 29, 32], lv: [12, 16],
    ev: [{ t: 'w' },
    { t: 'r', stage: 'rota24', money: 1000, rivalMsg: { pt: 'Sabia que ia te encontrar aqui! Meu Pokémon está mais forte — vamos ver o que você sabe fazer.', en: 'Knew I would find you here! My Pokémon is stronger — show me what you can do.', es: 'Sabía que te encontraría aquí. Mi Pokémon es más fuerte — muéstrame lo que sabes.' } },
    {
      t: 't', x: T('Nadador Lucas', 'Swimmer Lucas', 'Nadador Lucas', 'swimmer', [[72, 14], [118, 15]], 700,
        'A água é meu território.', 'The water is my turf.', 'El agua es mi territorio.')
    },
    { t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Casal Bia & Téo', 'Couple Bia & Téo', 'Pareja Bia y Téo', 'couple', [[29, 16], [32, 16]], 900,
        'Lutamos juntos!', 'We battle together!', '¡Luchamos juntos!')
    }]
  },

  {
    n: { pt: 'S.S. Anne', en: 'S.S. Anne', es: 'S.S. Anne' }, bg: 'water',
    d: {
      pt: 'Um luxuoso navio de cruzeiro atracado em Vermilion.',
      en: 'A luxury cruise ship docked in Vermilion City.',
      es: 'Un lujoso crucero atracado en Carmín.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 't', x: T('Marinheiro Gui', 'Sailor Gui', 'Marinero Gui', 'sailor', [[66, 16], [72, 16]], 1200,
        'Bem-vindo a bordo!', 'Welcome aboard!', '¡Bienvenido a bordo!')
    },
    { t: 'r', stage: 'ssanne', money: 1200, rivalMsg: { pt: 'Você aqui de novo? Não tem limite! Vou te provar de uma vez por todas quem é melhor.', en: 'You again? Unbelievable! I will prove once and for all who is better.', es: '¿Tú otra vez? ¡Increíble! Te probaré de una vez quién es el mejor.' } },
    {
      t: 't', x: T('Cavalheiro Arthur', 'Gentleman Arthur', 'Caballero Arthur', 'gentleman', [[58, 16], [77, 18]], 2000,
        'Neste navio só os fortes viajam.', 'Only the strong travel on this ship.', 'Solo los fuertes viajan en este barco.')
    }]
  },

  {
    n: { pt: 'Ginásio de Vermilion', en: 'Vermilion Gym', es: 'Gimnasio de Ciudad Carmín' }, bg: 'electric',
    d: {
      pt: 'Cabos de alta tensão pelo chão. Cheiro de ozônio.',
      en: 'High-voltage cables across the floor. The air smells of ozone.',
      es: 'Cables de alta tensión por el suelo. Huele a ozono.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Surge', 'Leader Lt. Surge', 'Líder Teniente Surge', 'ltsurge', [[100, 20], [25, 20], [26, 24]], 2600,
        'Eletricidade venceu guerras, garoto!', 'Electricity won wars, kid!', '¡La electricidad ganó guerras, chaval!'), badge: 'thunder'
    }]
  },

  {
    n: { pt: 'Túnel dos Diglett', en: 'Diglett Cave', es: 'Cueva Diglett' }, bg: 'cave',
    d: {
      pt: 'Um túnel estreito cavado por Diglett e Dugtrio entre Vermilion e a Rota 2.',
      en: 'A narrow tunnel carved by Diglett and Dugtrio connecting Vermilion and Route 2.',
      es: 'Un estrecho túnel excavado por Diglett y Dugtrio entre Carmín y la Ruta 2.'
    },
    wild: [50, 51], wildN: [50, 51], lv: [15, 29],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Montanhista Tom', 'Hiker Tom', 'Montañero Tom', 'hiker', [[74, 18], [95, 20]], 900,
        'As pedras deste túnel são firmes!', 'The rocks in this cave are sturdy!', '¡Las rocas de esta cueva son firmes!')
    }]
  },

  {
    n: { pt: 'Torre Pokémon', en: 'Pokémon Tower', es: 'Torre Pokémon' }, bg: 'ghost',
    d: {
      pt: 'Sete andares de silêncio. Alguma coisa se move entre as lápides.',
      en: 'Seven floors of silence. Something stirs among the graves.',
      es: 'Siete pisos de silencio. Algo se mueve entre las tumbas.'
    },
    wild: [92, 93, 104], wildN: [92, 93, 104], lv: [18, 23],
    ev: [{ t: 'w' }, { t: 'w' },
    { t: 'r', stage: 'torre', money: 1400, rivalMsg: { pt: 'Não gosto deste lugar, e gosto menos de admitir isso. Batalha comigo. Barulho ajuda.', en: 'I do not like this place, and I like admitting it even less. Battle me. Noise helps.', es: 'No me gusta este lugar, y menos admitirlo. Combate conmigo. El ruido ayuda.' } },
    {
      t: 't', x: T('Médium Maria', 'Channeler Maria', 'Médium María', 'channeler', [[92, 21], [92, 22]], 800,
        'Os espíritos falam comigo...', 'The spirits speak to me...', 'Los espíritus me hablan...')
    },
    { t: 'w' }, { t: 'w' },
    {
      t: 'R', x: T('Recruta Rocket', 'Team Rocket Grunt', 'Recluta Rocket', 'rocket', [[41, 22], [89, 23]], 1000,
        'Ninguém atrapalha a Rocket!', 'Nobody crosses Team Rocket!', '¡Nadie se cruza con el Team Rocket!')
    }]
  },

  {
    n: { pt: 'Ginásio de Celadon', en: 'Celadon Gym', es: 'Gimnasio de Ciudad Azulona' }, bg: 'plant',
    d: {
      pt: 'Estufa quente e úmida, cheia de perfume.', en: 'A warm, humid greenhouse thick with perfume.',
      es: 'Un invernadero cálido y húmedo, lleno de perfume.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Erika', 'Leader Erika', 'Líder Erika', 'erika', [[71, 27], [114, 27], [45, 30]], 3200,
        'Que batalha refinada teremos.', 'What a refined battle this will be.', 'Qué combate tan refinado tendremos.'), badge: 'rainbow'
    }]
  },

  {
    n: { pt: 'Mansão de Celadon', en: 'Celadon Mansion', es: 'Mansión Azulona' }, bg: 'city',
    d: {
      pt: 'O edifício mais alto de Celadon. No telhado há uma sala com estudos sobre evolução.',
      en: 'The tallest building in Celadon. On the roof is a room filled with evolution studies.',
      es: 'El edificio más alto de Azulona. En la azotea hay una sala con estudios de evolución.'
    },
    wild: [], lv: [25, 25],
    ev: [{ t: 'story_gift', id: 133, lv: 25 }]
  },

  {
    n: { pt: 'Rota 12', en: 'Route 12', es: 'Ruta 12' }, bg: 'grass',
    d: {
      pt: 'Um píer longo margeado por pescadores e grama alta.',
      en: 'A long pier lined with fishermen and tall grass.',
      es: 'Un muelle largo con pescadores y hierba alta.'
    },
    wild: [43, 69, 44, 70, 48, 96, 83, 129, 98, 116, 118, 54, 79, 72], wildN: [96, 97, 48, 49, 129, 98, 118, 72], lv: [22, 28],
    ev: [{ t: 'w' },
    {
      t: 't', x: T('Pescador Zeca', 'Fisherman Zeca', 'Pescador Zeca', 'fisherman', [[129, 25], [118, 27]], 1100,
        'Fisguei um monstro hoje!', 'I hooked a monster today!', '¡Hoy pesqué un monstruo!')
    },
    { t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Motoqueiro Rafa', 'Biker Rafa', 'Motorista Rafa', 'biker', [[88, 28], [109, 28]], 1300,
        'Vrum vrum, perdedor.', 'Vroom vroom, loser.', 'Brum brum, perdedor.')
    }]
  },

  {
    n: { pt: 'Prédio da Silph Co.', en: 'Silph Co. HQ', es: 'Edificio Silph S.A.' }, bg: 'city',
    d: {
      pt: 'Sede da gigante de tecnologia em Saffron. Hoje, só gente de uniforme preto entra.',
      en: 'Headquarters of the tech giant in Saffron. Today only black uniforms get in.',
      es: 'Sede del gigante tecnológico en Azafrán. Hoy solo entran uniformes negros.'
    },
    wild: [137], wildN: [137], lv: [28, 32],
    ev: [{ t: 'w' },
    {
      t: 'R', x: T('Recruta Rocket', 'Rocket Grunt', 'Recluta Rocket', 'rocket', [[24, 33], [42, 33]], 1300,
        'O elevador é só para funcionários. Você não é funcionário.', 'Elevator is staff only. You are not staff.', 'El ascensor es solo para empleados. Tú no lo eres.')
    },
    { t: 'r', stage: 'silph', money: 1800, rivalMsg: { pt: 'Subi pela escada só para chegar antes de você. Me dá dois minutos de batalha antes da confusão lá em cima.', en: 'I took the stairs just to beat you here. Give me a two-minute battle before the mess upstairs.', es: 'Subí por la escalera solo para llegar antes que tú. Dame un combate antes del lío de arriba.' } },
    {
      t: 'R', x: T('Engenheira Rocket', 'Rocket Engineer', 'Ingeniera Rocket', 'scientist', [[82, 35], [101, 35], [110, 37]], 2400,
        'A antena já está ligada. Você só vai atrasar o teste.', 'The antenna is already on. You are only delaying the test.', 'La antena ya está encendida. Solo retrasas la prueba.')
    },
    { t: 'story_gift', id: 131, lv: 32 }]
  },

  {
    n: { pt: 'Dojo de Luta de Saffron', en: 'Saffron Dojo', es: 'Dojo de Combate' }, bg: 'ground',
    d: {
      pt: 'Um tradicional mestre de artes marciais oferece um discípulo para quem vencer seus alunos.',
      en: 'A traditional martial arts master offers a disciple to whoever defeats his students.',
      es: 'Un maestro tradicional de combate ofrece un discípulo a quien venza a sus alumnos.'
    },
    wild: [66, 67, 56, 57], wildN: [66, 67, 56, 57], lv: [28, 32],
    ev: [{
      t: 't', x: T('Estudante Ken', 'Student Ken', 'Estudiante Ken', 'blackbelt', [[67, 28]], 400,
        'A força vem da disciplina!', 'Strength comes from discipline!', '¡La força viene de la disciplina!')
    },
    {
      t: 't', x: T('Estudante Rei', 'Student Rei', 'Estudiante Rei', 'blackbelt', [[66, 29]], 400,
        'Só um golpe decide tudo.', 'One strike decides everything.', 'Un solo golpe lo decide todo.')
    },
    { t: 'C', ids: [106, 107], lv: 30 }]
  },

  {
    n: { pt: 'Ginásio de Saffron', en: 'Saffron Gym', es: 'Gimnasio de Ciudad Azafrán' }, bg: 'psychic',
    d: {
      pt: 'Salas que se teletransportam. Sabrina já sabe sua próxima jogada.',
      en: 'Rooms that teleport. Sabrina already knows your next move.',
      es: 'Salas que se teletransportan. Sabrina ya sabe tu próxima jugada.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Sabrina', 'Leader Sabrina', 'Líder Sabrina', 'sabrina', [[64, 38], [122, 38], [124, 40], [65, 45]], 5600,
        'Eu já vi o final desta batalha.', 'I have already seen how this battle ends.', 'Ya he visto cómo acaba este combate.'), badge: 'marsh'
    }]
  },

  {
    n: { pt: 'Ginásio de Fuchsia', en: 'Fuchsia Gym', es: 'Gimnasio de Ciudad Fucsia' }, bg: 'poison',
    d: {
      pt: 'Paredes invisíveis e um cheiro adocicado de veneno no ar.',
      en: 'Invisible walls and a sweet smell of poison in the air.',
      es: 'Paredes invisibles y un dulce olor a veneno.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Koga', 'Leader Koga', 'Líder Koga', 'koga', [[109, 36], [88, 37], [49, 38], [110, 42]], 4200,
        'Fu ha ha! Sinta o poder do veneno!', 'Fu ha ha! Feel the power of poison!', '¡Fu ja ja! ¡Siente el poder del veneno!'), badge: 'soul'
    }]
  },

  {
    n: { pt: 'Zona do Safari', en: 'Safari Zone', es: 'Zona del Safari' }, bg: 'forest',
    d: {
      pt: 'Vasta reserva ecológica em Fuchsia onde vivem espécies exóticas como Dratini, Scyther, Chansey e Tauros.',
      en: 'Vast wildlife reserve in Fuchsia home to rare species like Dratini, Scyther, Chansey, and Tauros.',
      es: 'Vasta reserva ecológica en Fucsia donde habitan especies raras como Dratini, Scyther, Chansey y Tauros.'
    },
    wild: [102, 111, 113, 115, 123, 127, 128, 147, 84, 46, 48, 29, 32], wildN: [102, 111, 115, 123, 127, 147, 47, 49], lv: [25, 33],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Guarda do Safari', 'Safari Ranger', 'Guardabosques', 'gentleman', [[102, 28], [111, 30]], 1200,
        'Preserve a vida selvagem!', 'Preserve the wildlife!', '¡Protege la vida salvaje!')
    },
    { t: 'w' }]
  },

  {
    n: { pt: 'Ilha Cinnabar', en: 'Cinnabar Island', es: 'Isla Canela' }, bg: 'volcano',
    d: {
      pt: 'Rocha vulcânica ainda morna. A mansão em ruínas e o laboratório guardam fósseis.',
      en: 'Volcanic rock still warm. The ruined mansion and lab hold fossils.',
      es: 'Roca volcánica aún tibia. La mansión en ruinas y el laboratorio guardan fósiles.'
    },
    wild: [77, 78, 58, 59, 37, 88, 89, 109, 110, 126, 72], wildN: [88, 89, 109, 110, 126, 72], lv: [38, 42],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Queimador Léo', 'Fire Breather Léo', 'Tragafuegos Léo', 'firebreather', [[126, 40], [58, 40]], 1600,
        'Fogo não perdoa.', 'Fire forgives nothing.', 'El fuego no perdona.')
    },
    { t: 'w' },
    {
      t: 't', x: T('Cientista Yuri', 'Scientist Yuri', 'Científico Yuri', 'scientist', [[110, 41], [82, 41]], 1500,
        'Experimento em andamento.', 'Experiment in progress.', 'Experimento en curso.')
    },
    { t: 'second_fossil' }]
  },

  {
    n: { pt: 'Ginásio de Cinnabar', en: 'Cinnabar Gym', es: 'Gimnasio de Isla Canela' }, bg: 'volcano',
    d: {
      pt: 'O calor sobe do chão. Blaine faz perguntas antes de atacar.',
      en: 'Heat rises from the floor. Blaine asks riddles before he attacks.',
      es: 'El calor sube del suelo. Blaine hace acertijos antes de atacar.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Blaine', 'Leader Blaine', 'Líder Blaine', 'blaine', [[77, 42], [126, 42], [59, 45], [78, 47]], 5000,
        'Acertou o enigma? Agora acerte o golpe!', 'Solved the riddle? Now land a hit!', '¿Resolviste el acertijo? ¡Ahora acierta el golpe!'), badge: 'volcano'
    }]
  },

  {
    n: { pt: 'Ginásio de Viridian', en: 'Viridian Gym', es: 'Gimnasio de Ciudad Verde' }, bg: 'ground',
    d: {
      pt: 'O ginásio que ficou fechado o ano todo. O líder finalmente apareceu.',
      en: 'The gym that stayed shut all year. Its leader has finally shown up.',
      es: 'El gimnasio que estuvo cerrado todo el año. Su líder por fin apareció.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Líder Giovanni', 'Leader Giovanni', 'Líder Giovanni', 'giovanni', [[111, 45], [34, 45], [31, 46], [51, 47], [112, 50]], 7000,
        'Vou te mostrar o verdadeiro poder.', 'I will show you true power.', 'Te mostraré el verdadero poder.'), badge: 'earth'
    }]
  },

  {
    n: { pt: 'Trilha Bloqueada', en: 'Blocked Trail', es: 'Sendero Bloqueado' }, bg: 'grass',
    d: {
      pt: 'Rotas margeadas por grama densa. Um Pokémon enorme dorme bloqueando a passagem.',
      en: 'Dense grass trails. A huge Pokémon is sleeping in the middle of the path.',
      es: 'Senderos de hierba espesa. Un Pokémon enorme duerme bloqueando el paso.'
    },
    wild: [16, 17, 21, 22, 84, 85, 114, 108, 122, 132], wildN: [19, 20, 48, 49, 132], lv: [26, 32],
    ev: [{ t: 'w' }, { t: 'w' },
    { t: 'L', id: 143, lv: 35 }]
  },

  {
    n: { pt: 'Ilhas das Espumas', en: 'Seafoam Islands', es: 'Islas Espuma' }, bg: 'water', noheal: true,
    d: {
      pt: 'Duas ilhas com cavernas glaciais profundas. O vento cortante esconde uma ave lendária.',
      en: 'Two islands with deep glacial caves. The biting wind hides a legendary bird.',
      es: 'Dos islas con profundas cuevas glaciares. El viento cortante esconde un ave legendaria.'
    },
    wild: [86, 87, 79, 80, 90, 91, 116, 117, 120, 121, 124, 72], wildN: [86, 87, 80, 90, 124, 72], lv: [37, 41],
    ev: [{ t: 'w' }, { t: 'w' },
    { t: 'L', id: 144, lv: 50 }]
  },

  {
    n: { pt: 'Usina Abandonada', en: 'Power Plant', es: 'Central de Energía' }, bg: 'electric', noheal: true,
    d: {
      pt: 'Uma usina elétrica desativada. As máquinas enferrujadas ainda zumbem com eletricidade.',
      en: 'A shut-down power plant. The rusted machines still hum with electricity.',
      es: 'Una central eléctrica apagada. Las máquinas oxidadas aún zumban con electricidad.'
    },
    wild: [81, 82, 100, 101, 25, 26, 125, 88, 89], wildN: [81, 82, 100, 101, 125], lv: [36, 40],
    ev: [{ t: 'w' }, { t: 'w' },
    { t: 'L', id: 145, lv: 50 }]
  },

  {
    n: { pt: 'Montanha Brasa', en: 'Ember Mountain', es: 'Monte Brasa' }, bg: 'volcano', noheal: true,
    d: {
      pt: 'Um vulcão nos confins de Kanto. O ar tremula com calor e plumas de fogo.',
      en: 'A volcano at the edge of Kanto. The air shimmers with heat and fiery plumes.',
      es: 'Un volcán en los confines de Kanto. El aire tiembla con el calor y fuego.'
    },
    wild: [77, 78, 58, 59, 126, 74, 75, 66, 67], wildN: [77, 78, 126, 75, 67], lv: [42, 46],
    ev: [{ t: 'w' }, { t: 'w' },
    { t: 'L', id: 146, lv: 50 }]
  },

  {
    n: { pt: 'Estrada da Vitória', en: 'Victory Road', es: 'Calle Victoria' }, bg: 'victory', noheal: true,
    d: {
      pt: 'Pedras enormes bloqueiam o caminho. Só os mais fortes passam daqui.',
      en: 'Huge boulders block the path. Only the strongest get through.',
      es: 'Rocas enormes bloquean el camino. Solo los más fuertes pasan.'
    },
    wild: [95, 42, 75, 66, 67, 111, 112, 105], wildN: [42, 95, 75, 67, 112], lv: [47, 51],
    ev: [{ t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Ás Cauã', 'Ace Trainer Cauã', 'As Cauã', 'cooltrainer', [[22, 49], [24, 50]], 2400,
        'Chegou longe. Acaba aqui.', 'You made it far. It ends here.', 'Llegaste lejos. Acaba aquí.')
    },
    { t: 'w' }, { t: 'w' },
    {
      t: 't', x: T('Ás Helena', 'Ace Trainer Helena', 'As Helena', 'cooltrainerf', [[80, 51], [47, 50], [103, 51]], 2800,
        'Mostre o que aprendeu.', 'Show me what you learned.', 'Muéstrame lo que aprendiste.')
    }]
  },

  {
    n: { pt: 'Liga Pokémon', en: 'Pokémon League', es: 'Liga Pokémon' }, bg: 'league', noheal: true, resetOnLeave: true,
    d: {
      pt: 'Quatro salas. Quatro mestres. Sem intervalo entre elas.',
      en: 'Four rooms. Four masters. No break in between.',
      es: 'Cuatro salas. Cuatro maestros. Sin descanso entre ellas.'
    },
    wild: [], lv: [0, 0],
    ev: [{
      t: 'g', x: T('Lorelei', 'Lorelei', 'Lorelei', 'lorelei', [[87, 54], [91, 53], [124, 54], [131, 56]], 6000,
        'Seus Pokémon vão congelar!', 'Your Pokémon will be frozen solid!', '¡Tus Pokémon se congelarán!')
    },
    {
      t: 'g', x: T('Bruno', 'Bruno', 'Bruno', 'bruno', [[95, 53], [107, 55], [106, 55], [68, 58]], 6000,
        'Vamos lutar com tudo!', 'We will grind you down!', '¡Lucharemos con todo!')
    },
    {
      t: 'g', x: T('Agatha', 'Agatha', 'Agatha', 'agatha', [[94, 56], [42, 56], [89, 56], [93, 58]], 6000,
        'Você não passa de um pirralho.', 'You are nothing but a brat.', 'No eres más que un mocoso.')
    },
    {
      t: 'g', x: T('Lance', 'Lance', 'Lance', 'lance', [[148, 58], [130, 58], [142, 60], [149, 62]], 6000,
        'Eu sou o maior treinador de dragões!', 'I am the greatest dragon master!', '¡Soy el mayor maestro de dragones!')
    },
    {
      t: 'g', x: T('Campeão Blue', 'Champion Blue', 'Campeón Blue', 'blue', [[18, 61], [112, 59], [103, 61], [59, 63], [65, 65], [6, 65]], 10000,
        'Sempre fui um passo à sua frente.', 'I was always one step ahead of you.', 'Siempre fui un paso por delante de ti.'), badge: 'champion'
    }]
  },

  {
    n: { pt: 'Caverna Cerulean', en: 'Cerulean Cave', es: 'Cueva Celeste' }, bg: 'cave', noheal: true,
    d: {
      pt: 'Só abre para quem venceu a Liga. Algo incrivelmente forte vive no fundo.',
      en: 'Open only to those who beat the League. Something incredibly strong lives deep inside.',
      es: 'Solo se abre para quien venció la Liga. Algo increíblemente fuerte vive al fondo.'
    },
    wild: [132, 113, 115, 64, 42, 123, 128, 55, 80], wildN: [132, 42, 93, 64, 80], lv: [55, 64],
    ev: [{ t: 'w' }, { t: 'w' }, { t: 'w' }, { t: 'w' },
    { t: 'L', id: 150, lv: 70 }]
  }
];

/* ids na ordem em que os locais estão escritos acima. Saves da versão 1 guardavam essa posição. */
const LOC_IDS = ['rota1', 'viridian', 'pewter', 'mtmoon', 'cerulean', 'rota24', 'ssanne', 'vermilion', 'diglett', 'torre',
  'celadon', 'mansao', 'rota12', 'silph', 'dojo', 'saffron', 'fuchsia', 'safari', 'cinnabar', 'blaine', 'giovanni',
  'trilha', 'seafoam', 'usina', 'brasa', 'vitoria', 'liga', 'caverna'];
/* ordem da jornada: níveis sempre subindo, Koga antes de Sabrina */
const LOC_ORDER = ['rota1', 'viridian', 'pewter', 'mtmoon', 'cerulean', 'rota24', 'ssanne', 'vermilion', 'diglett', 'torre',
  'celadon', 'mansao', 'rota12', 'safari', 'trilha', 'silph', 'dojo', 'fuchsia', 'saffron', 'usina', 'seafoam', 'cinnabar',
  'blaine', 'brasa', 'giovanni', 'vitoria', 'liga', 'caverna'];
/* id:peso. Peso maior aparece mais. Baseado nas taxas de data/encounters.json. */
const WILD = {
  rota1: '16:45 19:45 56:10', viridian: '10:36 13:36 11:9 14:9 25:10', mtmoon: '41:40 74:25 46:18 27:11 35:6',
  rota24: '43:13 69:13 63:12 56:9 52:9 21:9 60:8 23:6 29:6 32:6 54:6 41:5 48:5 39:4',
  diglett: '50:82 51:18', torre: '92:70 104:18 93:12',
  rota12: '129:10 43:9 69:9 48:9 96:9 116:9 98:8 72:8 118:7 54:6 79:6 44:4 70:4 83:4 97:3 49:3',
  safari: '102:14 29:12 32:12 111:12 84:10 46:8 48:8 147:6 47:4 49:4 113:4 115:4 123:4 127:4 128:4',
  trilha: '21:13 19:13 84:12 16:8 22:8 20:8 17:6 114:6 132:6 108:5 48:5 122:4 85:4 49:3', silph: '137:100',
  dojo: '66:40 56:40 67:10 57:10', usina: '81:28 100:28 25:16 82:9 101:9 125:7 88:6 89:3 26:2',
  seafoam: '86:16 79:12 90:12 116:12 120:12 72:10 87:5 80:5 117:5 124:5 91:2 121:2',
  cinnabar: '58:12 37:12 77:12 88:12 109:12 72:10 89:6 110:6 126:6 78:5 59:2',
  brasa: '77:18 74:18 66:16 58:10 75:9 67:8 126:7 78:6 59:2', vitoria: '95:22 66:18 75:16 42:14 67:9 111:9 105:8 112:4',
  caverna: '42:18 132:14 64:12 80:10 55:10 93:8 113:6 123:6 128:6 115:5'
};
/* depois da Liga: o que só podia ser escolhido uma vez também aparece solto, para a Pokédex sempre fechar */
const WILD_POST = { viridian: '1:8', brasa: '4:8', seafoam: '7:8', dojo: '106:10 107:10', safari: '133:8', cinnabar: '138:5 140:5 142:4' };
const parseWild = s => (s || '').split(' ').filter(Boolean).map(x => x.split(':').map(Number));
const LOC = LOC_ORDER.map(id => {
  const l = LOC_DEF[LOC_IDS.indexOf(id)], w = parseWild(WILD[id]);
  return { ...l, id, w, wp: parseWild(WILD_POST[id]), wild: w.map(x => x[0]) };
});
const LOCI = Object.fromEntries(LOC.map((l, i) => [l.id, i]));

/* time do rival em cada encontro. 's' é o inicial dele (1ª, 2ª ou 3ª forma) */
const RIVAL_TEAMS = {
  rota24: [[21, 14], ['s', 16, 0]],
  ssanne: [[21, 18], [58, 18], ['s', 20, 1]],
  torre: [[22, 23], [102, 22], [58, 22], ['s', 25, 1]],
  silph: [[22, 35], [103, 34], [58, 35], [64, 35], ['s', 38, 2]]
};
const RIVAL_PICK = { 1: 4, 4: 7, 7: 1 };
/* TMs: cada líder entrega a sua junto com a insígnia. Não se gastam. */
const BADGE_TM = { boulder: ['tm39'], cascade: ['tm03'], thunder: ['tm34'], rainbow: ['tm19'], soul: ['tm06', 'hm03'], marsh: ['tm04'], volcano: ['tm38'], earth: ['tm26'] };
/* metas da Pokédex: [registros, itens, Pokémon] */
const DEX_GOALS = [
  { n: 10, item: ['great', 5] }, { n: 20, item: ['super', 5] }, { n: 30, mon: 'starter' }, { n: 45, item: ['ultra', 5] },
  { n: 60, mon: 'starter' }, { n: 75, mon: 133 }, { n: 90, mon: 'hitmon' }, { n: 105, mon: 133 }, { n: 120, item: ['master', 1] },
  { n: 135, item: ['mint', 2] }, { n: 150, mon: 151 }, { n: 151, charm: true }
];

/* descrições curtas (só em português) */
const DEX_DESC = {
  1: 'Uma semente cresce nas suas costas. Absorve luz solar para criar energia.',
  2: 'O botão nas costas floresce quando absorve energia do sol.',
  3: 'Seu Poder de Flor libera um perfume enebriante que relaxa os inimigos.',
  4: 'Tem uma chama na ponta da cauda que reflete seu humor.',
  5: 'Fica muito agressivo quando sente perigo. A chama fica azul.',
  6: 'Cospe fogo que chega a 1400°C. Dissolve até pedra.',
  7: 'A casca de tartaruga pode resistir qualquer ataque. Usa jatos de água.',
  8: 'Nada velozmente usando as orelhas como propulsores.',
  9: 'Os canhões de água nas costas disparam com precisão incrível.',
  10: 'Rasteja pelas florestas com seu corpo macio.',
  11: 'Permanece imóvel enquanto se prepara para evoluir.',
  12: 'Suas escamas de asas têm pó que causa amnésia ao toque.',
  13: 'Corre em grande velocidade usando seu ferrão venenoso.',
  14: 'Permanece quieto enquanto acumula veneno em seu corpo.',
  15: 'Voa em enxames de 6. Cada grupo tem um Beedrill líder.',
  16: 'Muito rápido no ar apesar de seu pequeno corpo.',
  17: 'Voa por grandes distâncias usando as correntes de ar.',
  18: 'Voa rápido como um jato — atingindo 1500 km/h.',
  19: 'Seus dentes crescem sem parar. Rói a noite toda.',
  20: 'Quando os dentes ficam longos demais, quebram e crescem novamente.',
  21: 'Gosta de cantar músicas desafinadas de madrugada.',
  22: 'Carrega presas em seus pés. Pode levantar até 40 kg.',
  23: 'Move as marcas nas costas para parecer que tem olhos falsos.',
  24: 'Estrangula inimigos com seu corpo. O veneno é mortal.',
  25: 'Armazena eletricidade nas bochechas rosadas. Gosta de ser do grupo.',
  26: 'Libera raios de 100.000 volts. Mata a grama ao redor.',
  27: 'Cobre o corpo com areia para se proteger e ataca com garras.',
  28: 'Suas garras são extremamente duras. Pode cavar rapidamente.',
  29: 'Tem espinhos venenosos que usa para se defender.',
  30: 'Possui veneno poderoso nas costas que usa ao escalar paredes.',
  31: 'A rainha da colméia. Possui chifres envenenados poderosos.',
  32: 'Emite ondas ultrassônicas pelos chifres que paralisam inimigos.',
  33: 'Usa os chifres para hipnotizar inimigos e então atacar.',
  34: 'O mais poderoso dos tipos venenosos. Resistente a qualquer coisa.',
  35: 'Seu canto é tão doce que faz qualquer um adormecer.',
  36: 'Hipnotiza com os olhos e usa poderes mágicos.',
  37: 'Usa o pelo dourado para refletir ataques inimigos.',
  38: 'Solta chamas de suas nove caudas. Dizem ter poderes místicos.',
  39: 'Seu corpo é macio como um marshmallow. Gosta de abraços.',
  40: 'Solta gritos tão altos que podem ser ouvidos por 1 km.',
  41: 'Emite ultrassom para navegar no escuro das cavernas.',
  42: 'Bate as asas rapidamente criando ondas de som que paralisam.',
  43: 'Libera sporos ao bater suas pétalas. Causa sono.',
  44: 'Cheira muito mal. O perfume é tão forte que a maioria foge.',
  45: 'Lança pó de esporos que causam paralisia e sono.',
  46: 'Parasita outros Pokémon para absorver seus nutrientes.',
  47: 'Controla o hospedeiro com os fungos que crescem nas costas.',
  48: 'Os olhos grandes podem hipnotizar qualquer oponente.',
  49: 'As asas com padrões de olho hipnotizam quem olha diretamente.',
  50: 'Pode escavar um túnel de 10 metros em um único dia.',
  51: 'Seu pelo na barriga protege dos ataques quando escava.',
  52: 'Lava os alimentos antes de comer. Usa as garras com agilidade.',
  53: 'Usa sua cauda comprida para pegar coisas. Caçador hábil.',
  54: 'Tem bochecha macia que pode armazenar alimentos.',
  55: 'Nada a 10 km/h. Usa os dedos como propulsores.',
  56: 'Extremamente ágil. Usa truques para confundir inimigos.',
  57: 'Aprende truques rapidamente. Imitador natural.',
  58: 'Fica com raiva facilmente. Quanto mais bravo, mais quente fica.',
  59: 'Corre tão rápido que parece uma bola de fogo.',
  60: 'Usa as ventosas nas patas para grudar em qualquer superfície.',
  61: 'Pula em poças com alegria. Ataca com língua comprida.',
  62: 'O maior e mais forte dos Poliwag. Pode levantar um navio.',
  63: 'Teletransporta-se enquanto dorme. Usa psíquico para se defender.',
  64: 'Os braços ficam mais fortes ao usar poderes psíquicos.',
  65: 'Tem um QI de 5.000. Resolve qualquer problema em instantes.',
  66: 'Fortalece os músculos ao levantar 1.000 vezes.',
  67: 'Os músculos nunca se cansam. Luta mesmo dormindo.',
  68: 'Tão forte que pode carregar um prédio inteiro.',
  69: 'Absorve nutrientes com as raízes e cospe ácido.',
  70: 'Pode derrubar uma pessoa com seu ácido concentrado.',
  71: 'Captura presas com suas folhas e as dissolve com ácido.',
  72: 'O veneno no tentáculos paralisa a presa imediatamente.',
  73: 'Possui 80 tentáculos venenosos que atacam simultaneamente.',
  74: 'Rola para esmagar inimigos. Pode atingir 100 km/h em ladeiras.',
  75: 'Explode quando irritado. Quanto mais pesado, mais poderoso.',
  76: 'Explode com tanta força que deixa crateras no chão.',
  77: 'Galopa mais rápido do que um relâmpago. Casco duro como diamante.',
  78: 'Suas chamas ficam mais quentes quanto mais corre. Imparável.',
  79: 'Tem o cérebro mais pequeno de qualquer Pokémon. Extremamente lento.',
  80: 'O chifre na cabeça permite projetar ilusões na mente dos outros.',
  81: 'Um Pokémon feito de ímãs. Absorve os campos magnéticos da Terra.',
  82: 'Emite campos eletromagnéticos que atraem metais.',
  83: 'Protege seu território com o pau. Não larga jamais.',
  84: 'Suas cabeças não concordam entre si. Corre em círculos confusos.',
  85: 'Quanto mais corre, mais veloz fica. Impossível de alcançar.',
  86: 'Dorme 20 horas por dia e acorda apenas para comer.',
  87: 'Usa a testa para criar blocos de gelo. Sai do mar para dormir.',
  88: 'Seu corpo é feito de lixo e gases tóxicos acumulados.',
  89: 'Evolui de Grimer em ambientes extremamente poluídos.',
  90: 'Quando irritado, fecha a concha e nada em alta velocidade.',
  91: 'Usa as garras para abrir conchas. Pode nadar mesmo no congelado.',
  92: 'É formado por gases tóxicos. Ataca com névoa venenosa.',
  93: 'Teleporta-se para evitar ataques. Confunde inimigos com ilusões.',
  94: 'Absorve energia das pessoas ao assombrar. Aumenta ao nível.',
  95: 'Dorme 365 dias por ano. Amassa qualquer coisa que tente esmagá-lo.',
  96: 'Libera ondas de sono que fazem qualquer um dormir.',
  97: 'Absorve os sonhos dos adormecidos para se alimentar.',
  98: 'Aperta os inimigos com suas pinças duras. Vivem em grupos.',
  99: 'As pinças podem esmagam com 10.000 HP de força.',
  100: 'Carrega eletricidade estática. Explode quando sobrecarregado.',
  101: 'Emite raios de seu corpo a todo momento. Perigoso.',
  102: 'Seis ovos que se ligam telepáticamente. Inseparáveis.',
  103: 'Usa sua psíquica para atacar. Pode lançar cocos pela cabeça.',
  104: 'O crânio de seu chapéu pertencia ao seu antigo dono que morreu.',
  105: 'Usa ossos para atacar. Adora jogar seus ossos como bumerangues.',
  106: 'Pode saltar quase 1 metro de altura e chutar com força.',
  107: 'Usa combinações de socos tão rápidas que são invisíveis.',
  108: 'Usa a língua para envolver e apanhar insetos.',
  109: 'Emite um gás tão fétido que pode fazer qualquer um desmaiar.',
  110: 'Seus gases causam uma confusão mental em quem os inala.',
  111: 'Sua armadura dura pode resistir a qualquer ataque frontal.',
  112: 'Pode perfurar um tanque com seu chifre poderoso.',
  113: 'Possui ovos curativos em suas costas. Compartilha com feridos.',
  114: 'Usa os tentáculos para se segurar. Gosta de lugares úmidos.',
  115: 'Carrega seus filhotes na bolsa. Muito protetora.',
  116: 'Usa a cauda para se mover pelos corais. Muito ágil na água.',
  117: 'Sai em grupos para pescar. Usa rajada de água para atacar.',
  118: 'Usa o chifre para defesa. Rápido na água.',
  119: 'Salta 10 m para atacar presas com seu chifre venenoso.',
  120: 'Mesmo sem cérebro, age de forma coordenada.',
  121: 'O núcleo central controla os movimentos dos tentáculos.',
  122: 'Imita outros Pokémon e gestos humanos com precisão.',
  123: 'Ataca com a velocidade de um raio. Muito temido.',
  124: 'Seu canto hipnotiza machos e os usa para batalhar.',
  125: 'Acumula 100.000 volts. Lança raios do chifre.',
  126: 'Cospe fogo de 3000°C. Nada o esfria.',
  127: 'Suas pinças podem partir um tronco ao meio facilmente.',
  128: 'Corre a 130 km/h com seus três chifres potentes.',
  129: 'Extremamente fraco. Pula sem propósito fora da água.',
  130: 'Transforma-se em Gyarados ao crescer. Frenético e destrutivo.',
  131: 'Congela tudo ao redor com seu hálito gelado. Majestuoso.',
  132: 'Pode copiar qualquer Pokémon que encontra. DNA versátil.',
  133: 'Tem um DNA especial que pode evoluir de muitas formas.',
  134: 'Nada a 80 km/h. Pode resfriar a água ao redor.',
  135: 'Acumula eletricidade e libera 10.000 volts.',
  136: 'Tem chamas de 1650°C no pelo. Extremamente agressivo.',
  137: 'Um Pokémon feito de dados digitais. Criado por humanos.',
  138: 'Pokémon extinto ressuscitado de fóssil.',
  139: 'Usa seus tentáculos de pedra para esmagar presas.',
  140: 'Pokémon extinto com carapaça blindada.',
  141: 'Suas garras cortam como navalhas. Veloz na água.',
  142: 'Voa a 180 km/h. Existiu na era dos dinossauros.',
  143: 'Engole tudo ao redor sem parar. Bloqueia estradas inteiras.',
  144: 'O pássaro de gelo lendário. Congela a umidade do ar.',
  145: 'O pássaro de raio lendário. Controla tempestades elétricas.',
  146: 'O pássaro de chamas lendário. Renova suas penas em fogo.',
  147: 'Um Pokémon Dragon raro. Normalmente vive em locais aquáticos.',
  148: 'Torna-se mais resplandecente ao crescer. Adora locais limpos.',
  149: 'O mais forte dos Pokémon Dragon. Voa o globo em 16 horas.',
  150: 'Criado por cientistas a partir de experimentos com Mew.',
  151: 'O Pokémon ancestral. Diz-se que contém o DNA de todos.'
};
