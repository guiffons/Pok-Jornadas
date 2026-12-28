/* História própria do jogo: "O Sinal". Cenas curtas, puláveis, vistas uma vez por jornada.
   in_<local> toca ao chegar; out_<local> ao concluir. {p} = jogador, {r} = rival. */
const CAST = {
  prof: { n: ['Prof. Carvalho', 'Prof. Oak', 'Prof. Oak'], c: '#7a5a3a' },
  lia: { n: ['Lia, pesquisadora', 'Lia, field researcher', 'Lia, investigadora'], c: '#2f7a6a' },
  rival: { n: ['{r}', '{r}', '{r}'], c: '#3f5fb0', img: 'blue' },
  rocket: { n: ['Equipe Rocket', 'Team Rocket', 'Team Rocket'], c: '#8f2a2a', img: 'rocket' },
  gio: { n: ['Giovanni', 'Giovanni', 'Giovanni'], c: '#5a2f2f', img: 'giovanni' },
  nar: { n: ['', '', ''], c: '#4a4f66' }
};
const STORY = {
  intro: [
    ['prof', 'Que bom que você veio cedo, {p}. Há três semanas os Pokémon de Kanto estão saindo dos lugares onde sempre viveram. Ninguém sabe por quê.', 'Glad you came early, {p}. For three weeks Kanto\'s Pokémon have been leaving the places they always lived in. Nobody knows why.', 'Qué bueno que viniste temprano, {p}. Desde hace tres semanas los Pokémon de Kanto abandonan sus lugares de siempre. Nadie sabe por qué.'],
    ['lia', 'Eu tenho um palpite: um som. Grave demais para a gente ouvir. Meu gravador pega toda noite, sempre às três da manhã.', 'I have a hunch: a sound. Too low for us to hear. My recorder catches it every night, always at three a.m.', 'Tengo una corazonada: un sonido. Demasiado grave para oírlo. Mi grabadora lo capta cada noche, siempre a las tres.'],
    ['prof', 'Preciso de alguém na estrada, registrando cada espécie que encontrar. 151, se as lendas contarem. Escolha um parceiro e leve a Pokédex.', 'I need someone on the road, recording every species they meet. 151, if legends count. Pick a partner and take the Pokédex.', 'Necesito a alguien en el camino, registrando cada especie. 151, si las leyendas cuentan. Elige compañero y llévate la Pokédex.']
  ],
  out_rota1: [['rival', 'Ainda está na Rota 1? Eu já vi seis espécies. Tá, cinco. Uma era um arbusto.', 'Still on Route 1? I have already seen six species. Fine, five. One was a bush.', '¿Aún en la Ruta 1? Yo ya vi seis especies. Bueno, cinco. Una era un arbusto.']],
  in_viridian: [['lia', 'Repare nos casulos: todos virados para o mesmo lado, o norte. O som vem de lá. Vá com calma, a floresta está inquieta.', 'Look at the cocoons: all facing the same way, north. The sound comes from there. Go easy, the forest is restless.', 'Fíjate en los capullos: todos miran al norte. El sonido viene de allí. Ve con calma, el bosque está inquieto.']],
  out_pewter: [['lia', 'Um líder a menos e uma pista a mais. Os mineiros do Monte Lua acharam cristais que vibram sozinhos. Adivinhe a que horas.', 'One leader down, one clue up. Miners at Mt. Moon found crystals that vibrate on their own. Guess at what time.', 'Un líder menos y una pista más. Los mineros del Monte Moon hallaron cristales que vibran solos. Adivina a qué hora.']],
  in_mtmoon: [['nar', 'O túnel zumbe baixinho. Caixotes sem etiqueta estão empilhados onde deveria haver só pedra.', 'The tunnel hums faintly. Unmarked crates are stacked where there should only be rock.', 'El túnel zumba bajito. Hay cajas sin etiqueta donde solo debería haber roca.']],
  out_mtmoon: [
    ['rocket', 'Leve o seu fóssil, eu levo os meus cristais. Pedra que canta vale mais que osso velho.', 'You keep your fossil, I keep my crystals. Singing rock is worth more than old bone.', 'Tú quédate el fósil, yo mis cristales. La piedra que canta vale más que un hueso viejo.'],
    ['lia', 'Então é a Equipe Rocket. Se juntarem cristais suficientes, eles não vão só ouvir o sinal. Vão conseguir responder.', 'So it is Team Rocket. With enough crystals they will not just hear the signal. They will be able to answer it.', 'Así que es el Team Rocket. Con suficientes cristales no solo oirán la señal. Podrán responderla.']
  ],
  in_rota24: [['rival', 'Achei você. Roubaram uma mochila minha ontem, sabia? Só levaram a pedra que eu peguei no Monte Lua. Quem rouba pedra?', 'Found you. Someone stole my backpack yesterday. They only took the rock I picked up at Mt. Moon. Who steals a rock?', 'Te encontré. Ayer me robaron la mochila. Solo se llevaron la piedra del Monte Moon. ¿Quién roba una piedra?']],
  in_ssanne: [['nar', 'No porão do navio, mais caixotes. Desta vez há destino escrito: Saffron, 7º andar.', 'More crates in the ship\'s hold. This time there is a destination: Saffron, 7th floor.', 'Más cajas en la bodega. Esta vez hay destino: Azafrán, piso 7.']],
  out_vermilion: [['lia', 'Medi de novo. O sinal muda de tom quando um Pokémon forte está por perto. Ele não está gritando. Está procurando alguém.', 'I measured again. The signal changes pitch when a strong Pokémon is near. It is not screaming. It is looking for someone.', 'Medí otra vez. La señal cambia de tono si hay un Pokémon fuerte cerca. No está gritando. Está buscando a alguien.']],
  in_torre: [['nar', 'As velas tremem sem vento. Alguém escondeu um cristal entre as lápides, e os Gastly giram em volta dele sem conseguir parar.', 'The candles shake without wind. Someone hid a crystal among the graves, and the Gastly circle it, unable to stop.', 'Las velas tiemblan sin viento. Alguien ocultó un cristal entre las tumbas y los Gastly giran sin poder parar.']],
  out_torre: [
    ['nar', 'Você tira o cristal do lugar. O zumbido some e, um por um, os fantasmas se deitam para dormir.', 'You lift the crystal away. The hum fades and, one by one, the ghosts settle down to sleep.', 'Retiras el cristal. El zumbido cesa y, uno a uno, los fantasmas se echan a dormir.'],
    ['rival', 'Certo. Isso foi bonito. Não conte para ninguém que eu disse isso.', 'Okay. That was beautiful. Do not tell anyone I said so.', 'Vale. Eso fue bonito. No le digas a nadie que lo dije.']
  ],
  out_celadon: [['lia', 'Erika me contou que a Rocket comprou toda a fiação da cidade. Eles estão montando uma antena. Continue registrando espécies, preciso do mapa completo.', 'Erika told me Rocket bought every cable in town. They are building an antenna. Keep recording species, I need the full map.', 'Erika me contó que el Team Rocket compró todo el cable de la ciudad. Montan una antena. Sigue registrando especies, necesito el mapa completo.']],
  in_safari: [['lia', 'Aqui o sinal quase não chega, e olhe só: está todo mundo em casa. É assim que Kanto deveria ser. Aproveite para montar seu time.', 'The signal barely reaches here, and look: everyone is home. This is what Kanto should be. Use the chance to build your team.', 'Aquí casi no llega la señal, y mira: todos están en casa. Así debería ser Kanto. Aprovecha para armar tu equipo.']],
  in_silph: [
    ['lia', 'Saffron, 7º andar. A antena fica no topo deste prédio. Se ligarem no máximo, todo Pokémon de Kanto vai vir andando até aqui.', 'Saffron, 7th floor. The antenna is on top of this building. At full power, every Pokémon in Kanto will come walking here.', 'Azafrán, piso 7. La antena está en lo alto del edificio. A máxima potencia, todos los Pokémon de Kanto vendrán hasta aquí.'],
    ['rocket', 'Chamar é mais barato que capturar. Boa sorte na escada.', 'Calling is cheaper than catching. Good luck on the stairs.', 'Llamar es más barato que capturar. Suerte en la escalera.']
  ],
  out_silph: [
    ['nar', 'A antena apaga. Pela janela, um bando de Pidgey muda de direção e volta para o sul.', 'The antenna goes dark. Outside the window, a flock of Pidgey turns around and heads back south.', 'La antena se apaga. Por la ventana, una bandada de Pidgey da la vuelta hacia el sur.'],
    ['lia', 'Conseguimos! Só que... o sinal das três da manhã continua. Não era a antena. A antena só estava imitando.', 'We did it! Except... the three a.m. signal is still there. It was not the antenna. The antenna was only imitating it.', '¡Lo logramos! Solo que... la señal de las tres sigue. No era la antena. La antena solo la imitaba.']
  ],
  out_fuchsia: [['rival', 'Koga me venceu duas vezes antes de eu ganhar. Você não precisava saber disso. Mas agora sabe.', 'Koga beat me twice before I won. You did not need to know that. But now you do.', 'Koga me ganó dos veces antes de vencerlo. No necesitabas saberlo. Ahora lo sabes.']],
  out_saffron: [['nar', 'Sabrina fala sem abrir os olhos: "Três aves ouviram a voz e acordaram. Uma no metal, uma no gelo, uma no fogo. Elas não estão bravas. Estão preocupadas."', 'Sabrina speaks with her eyes shut: "Three birds heard the voice and woke. One in metal, one in ice, one in fire. They are not angry. They are worried."', 'Sabrina habla sin abrir los ojos: "Tres aves oyeron la voz y despertaron. Una en el metal, una en el hielo, una en el fuego. No están furiosas. Están preocupadas."']],
  in_usina: [['nar', 'As máquinas estão desligadas há anos, mas todas as luzes piscam no ritmo do sinal.', 'The machines have been off for years, yet every light blinks in time with the signal.', 'Las máquinas llevan años apagadas, pero todas las luces parpadean al ritmo de la señal.']],
  in_seafoam: [['nar', 'O gelo racha em círculos perfeitos, como ondas num lago. Lá no fundo, algo bate as asas devagar.', 'The ice cracks in perfect circles, like ripples on a lake. Deep below, something beats its wings slowly.', 'El hielo se agrieta en círculos perfectos, como ondas en un lago. Al fondo, algo aletea despacio.']],
  in_cinnabar: [['lia', 'Achei um caderno queimado na mansão. Quase tudo ilegível, menos uma frase: "Fizemos alguém que não tem com quem falar."', 'I found a burnt notebook in the mansion. Almost all unreadable, except one line: "We made someone who has no one to talk to."', 'Encontré un cuaderno quemado en la mansión. Casi ilegible, salvo una frase: "Creamos a alguien que no tiene con quién hablar."']],
  in_brasa: [['nar', 'A terceira ave olha para o norte, na direção de Cerulean, e não sai dali.', 'The third bird stares north, toward Cerulean, and will not leave.', 'La tercera ave mira al norte, hacia Celeste, y no se mueve.']],
  in_giovanni: [['gio', 'Eu ouvi aquele som antes de todo mundo e pensei em poder. Você ouviu e pensou em ajudar. Vamos ver qual das duas coisas pesa mais.', 'I heard that sound before anyone and thought of power. You heard it and thought of helping. Let us see which weighs more.', 'Oí ese sonido antes que nadie y pensé en poder. Tú lo oíste y pensaste en ayudar. Veamos qué pesa más.']],
  out_giovanni: [['gio', 'Pegue o último cristal. A caverna de Cerulean só abre para quem vencer a Liga. Eu nunca tive coragem de entrar.', 'Take the last crystal. Cerulean Cave opens only to those who beat the League. I never had the nerve to go in.', 'Toma el último cristal. La Cueva Celeste solo se abre a quien gane la Liga. Nunca tuve valor para entrar.']],
  in_vitoria: [['lia', 'Daqui para a frente são só você e seu time. Confira os tipos, os golpes e a mochila. Eu fico com o gravador ligado.', 'From here on it is just you and your team. Check your types, moves and bag. I will keep the recorder running.', 'Desde aquí solo están tú y tu equipo. Revisa tipos, movimientos y mochila. Yo dejo la grabadora encendida.']],
  in_liga: [['rival', 'Adivinha quem chegou primeiro. Passe pelos quatro, eu espero na última sala. Sem desculpa hoje, para nenhum de nós dois.', 'Guess who got here first. Get past the four, I will be in the last room. No excuses today, for either of us.', 'Adivina quién llegó primero. Pasa a los cuatro, te espero en la última sala. Hoy sin excusas, para ninguno.']],
  out_liga: [
    ['rival', 'Perdi. E sabe o que é estranho? Foi a melhor batalha da minha vida. Vai lá, {p}. Tem alguém esperando na caverna.', 'I lost. And you know what is strange? It was the best battle of my life. Go on, {p}. Someone is waiting in that cave.', 'Perdí. ¿Y sabes qué es raro? Fue el mejor combate de mi vida. Ve, {p}. Alguien espera en la cueva.'],
    ['prof', 'Parabéns, Campeão de Kanto! A Pokédex ainda tem páginas em branco, e agora todos os caminhos estão abertos. Inclusive o de Cerulean.', 'Congratulations, Champion of Kanto! The Pokédex still has blank pages, and now every path is open. Including Cerulean\'s.', '¡Felicidades, Campeón de Kanto! La Pokédex aún tiene páginas en blanco, y ahora todos los caminos están abiertos. También el de Celeste.']
  ],
  in_caverna: [['nar', 'São três da manhã. Desta vez dá para ouvir sem gravador: não é um chamado, nem um aviso. É uma pergunta.', 'It is three in the morning. This time you can hear it without a recorder: not a call, not a warning. It is a question.', 'Son las tres de la madrugada. Esta vez se oye sin grabadora: no es una llamada ni un aviso. Es una pregunta.']],
  out_caverna: [
    ['nar', 'O sinal para. Pela primeira vez em meses, Kanto passa a noite em silêncio.', 'The signal stops. For the first time in months, Kanto spends the night in silence.', 'La señal se detiene. Por primera vez en meses, Kanto pasa la noche en silencio.'],
    ['lia', 'Ele só queria saber se tinha mais alguém. E você foi até lá responder. Vou guardar o gravador, {p}. Obrigada.', 'It only wanted to know if anyone else was out there. And you went and answered. I am putting the recorder away, {p}. Thank you.', 'Solo quería saber si había alguien más. Y tú fuiste a responder. Guardaré la grabadora, {p}. Gracias.']
  ],
  dex: [
    ['prof', '151 páginas, nenhuma em branco. Quando pedi isso a você, {p}, eu mesmo não acreditava que fosse possível.', '151 pages, not one blank. When I asked this of you, {p}, I did not believe it was possible myself.', '151 páginas, ninguna en blanco. Cuando te lo pedí, {p}, ni yo creía que fuera posible.'],
    ['rival', 'Tá bom, você venceu essa também. Mas eu já comprei passagem para a próxima região. Tenta me alcançar.', 'Fine, you win this one too. But I already bought a ticket to the next region. Try to catch up.', 'Vale, esta también la ganas. Pero ya compré pasaje a la próxima región. Intenta alcanzarme.']
  ]
};
/* capítulos exibidos no diário, para o jogador saber onde está e por que seguir */
const CHAPTERS = [
  { upto: 'pewter', n: ['O som das três da manhã', 'The three a.m. sound', 'El sonido de las tres'] },
  { upto: 'vermilion', n: ['Pedras que cantam', 'Singing stones', 'Piedras que cantan'] },
  { upto: 'silph', n: ['A antena de Saffron', 'The Saffron antenna', 'La antena de Azafrán'] },
  { upto: 'brasa', n: ['Três aves acordadas', 'Three birds awake', 'Tres aves despiertas'] },
  { upto: 'liga', n: ['Sem desculpa', 'No excuses', 'Sin excusas'] },
  { upto: 'caverna', n: ['A pergunta', 'The question', 'La pregunta'] }
];
const chapterOf = loc => CHAPTERS.findIndex(c => loc <= LOCI[c.upto]);
const LI = () => LANG === 'en' ? 1 : LANG === 'es' ? 2 : 0;
const fillNames = s => s.replace(/\{p\}/g, G.pname).replace(/\{r\}/g, getRivalName());

/* toca uma cena se ainda não foi vista nesta jornada */
async function scene(key) {
  const sc = STORY[key]; if (!sc || !G || G.story[key]) return;
  await playScene(sc); G.story[key] = 1; autosave();
}
function playScene(lines) {
  return new Promise(done => {
    const el = $('scene'); let i = 0, timer = 0, full = '';
    el.classList.add('on');
    const finish = () => { clearInterval(timer); el.classList.remove('on'); el.onclick = null; done(); };
    const step = () => {
      if (i >= lines.length) return finish();
      const [who, ...tx] = lines[i++], c = CAST[who], name = fillNames(c.n[LI()]); full = fillNames(tx[LI()]);
      el.innerHTML = `<button class="skip" id="scSkip">${L('Pular', 'Skip', 'Saltar')}</button>
        <div class="sc-box" style="--who:${c.c}">${c.img ? trImg(c.img) : ''}
        ${name ? `<div class="sc-name">${name}</div>` : ''}<p id="scTxt"></p><span class="sc-next">${i}/${lines.length}</span></div>`;
      $('scSkip').onclick = e => { e.stopPropagation(); finish(); };
      let k = 0; const p = $('scTxt'); clearInterval(timer);
      timer = setInterval(() => { k += 2 * OPT.speed; p.textContent = full.slice(0, k); if (k >= full.length) { clearInterval(timer); timer = 0; } }, 24);
    };
    el.onclick = () => { if (timer) { clearInterval(timer); timer = 0; $('scTxt').textContent = full; } else { Snd.play('tap'); step(); } };
    step();
  });
}
