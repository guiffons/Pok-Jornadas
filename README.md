# Jornada Kanto — Pokémon RPG Web

Um RPG de turnos fiel e responsivo inspirado nos clássicos da franquia Pokémon, ambientado na região de Kanto. Desenvolvido inteiramente para a web com HTML5, CSS3 e JavaScript moderno, sem necessidade de emuladores ou dependências pesadas.

---

## Demonstração Visual

Abaixo estão algumas capturas de tela do jogo rodando diretamente no navegador:

| Tela Inicial | Escolha do Inicial |
| :---: | :---: |
| <img src="docs/screenshots/01_title_screen.png" width="320" alt="Tela Inicial do Jogo" /> | <img src="docs/screenshots/02_starter_selection.png" width="320" alt="Seleção de Pokémon Inicial" /> |

| Sistema de Batalha | Exploração e Mapa |
| :---: | :---: |
| <img src="docs/screenshots/03_battle_system.png" width="320" alt="Batalha Pokémon em Turnos" /> | <img src="docs/screenshots/04_kanto_map.png" width="320" alt="Mapa de Kanto e Gerenciamento" /> |

---

## Funcionalidades Principais

- **História completa**: começo, meio e fim em capítulos, com rival, Equipe Rocket, Liga Pokémon e um pós-jogo na Caverna Cerulean.
- **Pokédex 151/151 possível em um único save**: a Pokédex mostra onde achar ou como evoluir cada espécie, há rastreio por área, lendários que podem ser tentados de novo e prêmios por meta (incluindo os outros iniciais e o Mew).
- **Batalhas com regras da 3ª geração**: fórmula de dano, tipos, prioridade, habilidades, status, clima, PP, captura por espécie e curvas de experiência. São 278 golpes, cada um com sua animação em pixel e som.
- **Biomas**: cada área tem cenário e lista de Pokémon próprios.
- **Dificuldades**: Fácil, Normal e Difícil, além do modo Nuzlocke.
- **Saves**: 5 slots com gravação automática, cópia de segurança, exportação e importação em JSON. Saves da versão antiga são convertidos.
- **Português, inglês e espanhol**, no celular (em pé ou deitado) e no desktop.

---

## Estrutura do Projeto

```text
├── css/style.css        # Visual
├── data/                # Dados de origem (golpes, espécies, nomes traduzidos)
├── js/
│   ├── i18n.js          # Textos da interface
│   ├── gamedata.js      # Gerado por tools/build.js (não editar)
│   ├── dados.js         # Espécies, golpes, itens, áreas, encontros, treinadores
│   ├── core.js          # Estado do jogo e saves
│   ├── audio.js         # Sons e música sintetizados
│   ├── scene.js         # Cenários dos biomas
│   ├── fx.js            # Animações dos golpes
│   ├── story.js         # História
│   ├── battle.js        # Motor de batalha
│   └── ui.js            # Telas
├── tools/build.js       # Gera gamedata.js e index-poke.html
├── index.html           # Jogo
└── index-poke.html      # Jogo inteiro em um arquivo só (gerado)
```

`js/main.js`, `js/data.js` e `battle_engine.js` são da versão anterior e não são mais carregados.

Depois de mudar qualquer arquivo de `js/`, `css/`, `data/` ou o `index.html`, gere a versão de um arquivo só:

```bash
node tools/build.js
```

---

## Como Executar Localmente

Como o projeto é construído sobre tecnologias nativas da web, você pode executá-lo de forma direta:

### Opção 1: Servidor Local via Node.js

Se você tiver o Node.js instalado:

```bash
# Executa um servidor HTTP estático na porta 5000
npx serve .
```

Em seguida, acesse no seu navegador: `http://localhost:5000`

### Opção 2: Servidor Local via Python

Se você tiver o Python instalado:

```bash
# Para Python 3
python -m http.server 8000
```

Em seguida, acesse no seu navegador: `http://localhost:8000`

### Opção 3: Extensão Live Server (VS Code)

1. Abra a pasta do projeto no VS Code.
2. Clique com o botão direito sobre o arquivo `index.html`.
3. Selecione **Open with Live Server**.

---

## Tecnologias Utilizadas

- **HTML5 Semântico**: Estruturação de telas, menus e camadas da aplicação.
- **CSS3 / Flexbox / Grid**: Design modular, animações e responsividade.
- **JavaScript (ES6+)**: Lógica do RPG, motor de combate e persistência, sem bibliotecas.
- **Canvas e Web Audio**: Cenários, efeitos, sons e música.
- **PokéAPI**: Fonte de dados para metadados e sprites oficiais.

---

## Termos e Isenção de Responsabilidade

Este projeto foi criado estritamente para fins educacionais, de estudo de desenvolvimento web e homenagem aos jogos clássicos. Pokémon e todos os nomes relacionados são marcas registradas e propriedade intelectual de Nintendo, Game Freak e Creatures Inc.
