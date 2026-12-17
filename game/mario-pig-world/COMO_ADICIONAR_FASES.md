# Como adicionar fases ao Mario Pig World

## Organização das pastas

- `js/core/`: motor (configuração, estado, telas, controles, loop, central de erros, áudio).
- `js/stages/`: uma fase por arquivo, mais `level-builder.js` (ferramentas para montar fases) e `stage-validator.js`.
- `js/gameplay/`: regras do jogo (jogador, física, colisão, inimigos, bosses, power-ups, efeitos).
- `js/render/`: desenho na tela (cenário, objetos, herói, inimigos).

## Como o jogo encontra as fases

- Cada arquivo em `js/stages/` registra uma função com `registerStage(...)`.
- A **ordem das tags `<script>` no `index.html` define a ordem das fases**: a 1ª registrada é a fase de índice 0, a 2ª é a de índice 1, e assim por diante.
- O id interno é calculado pelo índice: 4 fases por mundo (índices 0 a 3 viram `1-1` a `1-4`, 4 a 7 viram `2-1` a `2-4`, e assim por diante). O HUD e o título da tela de entrada mostram o número sequencial da fase no jogo (índice + 1): a fase do esgoto aparece como "FASE 2" e a fase da estrada como "FASE 3".

## Passo a passo para uma fase nova

1. **Crie o arquivo** em `js/stages/`, por exemplo `fase_7.js`. Use o modelo abaixo.
2. **Adicione a tag no `index.html`**, na posição em que a fase deve aparecer no jogo. Ela precisa ficar antes de `js/core/game-loop.js`, na lista de `js/stages/...`.
3. **Abra o jogo.** A verificação automática roda sozinha ao iniciar:
   - Se houver problema, aparece um aviso amarelo com a lista de erros (com o índice e o id da fase).
   - O aviso não bloqueia o jogo: clique em **CONTINUAR** e corrija.

## Modelo de fase

```js
// FASE X-Y: nome da fase (descrição curta)
registerStage(function (stageId) {
  const cols = 120;               // largura do mapa, em tiles
  const grid = createEmptyGrid(cols); // 14 linhas × cols colunas

  fillGround(grid, 0, 40);        // chão de tiles colStart..colEnd
  fillGround(grid, 44, 119);
  addPipe(grid, 20, 3);           // cano de altura 3
  grid[8][25] = TILE.BRICK;
  grid[8][26] = TILE.Q_COIN;      // bloco "?" com moeda

  const coins = [{ x: 26 * TILE_SIZE, y: 6 * TILE_SIZE }];
  const enemies = [
    { type: "ketchup", col: 30 }, // tipos: "ketchup" e "mustard" (andam, podem ser pisados)
    { type: "koopa", col: 55 },   // tipo: "koopa" (vira casco de hambúrguer ao ser pisado)
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,                  // NÃO mude: vem do índice da fase
    name: "Nome da fase",
    theme: "day",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 112,                 // coluna da bandeira
    castleCol: 116,               // coluna do castelo (depois da bandeira)
    timeLimit: 120,               // segundos
    isBossStage: false,
  };
});
```

## Inimigos

- `ketchup` e `mustard`: frascos básicos. Podem ser pisados. Use nas fases normais.
- `koopa`: pode ser pisado para virar um hambúrguer, que pode ser chutado e derruba os outros inimigos. Use nas fases normais e de boss.
- `flying_chicken`: frango voador (como o Paratroopa). Nasce no ar e voa em onda. A primeira pisada tira as asas e ele passa a andar; a segunda pisada o derrota. Pode aparecer em qualquer fase normal. Enquanto voa com asas, se o herói passa por baixo dele, solta um ovo que cai na cabeça (dano). Há um intervalo de 1,6 s entre um ovo e o próximo (`eggCooldown`).
- `flame`: chama com pernas. Não pode ser pisada, qualquer contato machuca o jogador. Só é aceita em fases de boss (o validador recusa em fases normais).

## Estilos e aparências de boss

- Escala dos inimigos e bosses: os touros (`koopa`) são desenhados e têm hitbox em escala 1,5 (42×57); os ratos em escala 2 (48×44); o segundo boss (`bossConfig.scale: 1.5`) também tem escala 1,5 (desenho e hitbox).
- `style`: `"fire"` (lança bolas de fogo e pula), `"sauce"` (lança bolas verdes que deixam o herói lento, e pula), `"fork"` (só ataca de perto: garfo e chifrada) ou `"egg"` (anda devagar e joga ovos, um ou dois de uma vez, mirando no jogador).
- `look`: `"chef"` (boss com chapéu de cozinheiro, o padrão), `"bull"` (boi-cozinheiro), `"chicken"` (Coronel Frango de terno branco) ou `"bacteria"` (bactéria verde com flagelos, usada no primeiro boss, BACTÉRIA).
- `isFinalBoss: true` marca o último boss do jogo (tela de vitória). Só um boss deve ter isso, no último estágio.

## Fase de boss

Além dos campos acima, troque `isBossStage` para `true` e acrescente:

```js
    isBossStage: true,
    bossArenaStartCol: 49,        // início da arena
    bossArenaEndCol: 73,          // fim da arena (menor que cols)
    bossConfig: {
      name: "NOME DO BOSS",
      hp: 8,                      // obrigatório, maior que zero
      baseSpeed: 95,
      enragedSpeed: 150,
      enrageThreshold: 4,
      doubleShot: false,
      isFinalBoss: false,         // true só na fase final (mostra a vitória)
      style: "fire",              // "fire" = lança bolas de fogo; "fork" = só ataca de perto (garfo e chifrada)
    },
```

O `style: "fork"` faz o boss usar só ataques de perto: um golpe de garfo quando o jogador está pertinho e uma chifrada rápida quando ele está um pouco mais longe. Nesse estilo o boss não pula nem atira.

Nas fases de boss a bandeira não é usada (o fim vem da derrota do boss), mas `flagCol` e `castleCol` continuam obrigatórios e precisam estar dentro do mapa.

## Ordem e numeração das fases

As fases são numeradas pela ordem em que os scripts aparecem no `index.html`. O array `WORLD_SIZES` em `js/stages/level-builder.js` diz quantas fases cada mundo tem (hoje `[4, 4, 4]`). Ao inserir ou tirar uma fase, atualize também os índices de boss nos testes.

Fases fora do jogo ficam em `js/reserve/` (hoje: `fase_3_montanhas_de_fogo.js`, que era a 1-4, e `boss-porco.js`).

## Fase do esgoto (1-2)

`arrivesByPipe: true` com `startPipeCol` faz o herói sair de um cano verde (altura 1, na coluna `startPipeCol`) no começo da fase, aparecendo só acima da boca do cano; a fase 1-2 e a fase 1-3 usam isso. Para isso o grid precisa de `addPipe(grid, startPipeCol, 1)`. Na fase 1-2 também há um cano de altura 2 que o herói pula no final. O herói sobe do cano no começo da fase (com 1,2 s de invencibilidade). Os inimigos são `rat` (ratos bípedes, em escala 2, sem poder de lentidão; os marcados com `chef: true` usam chapéu de cozinheiro) e `roach` (algumas voam): pisar derrota. Encostar no rato não faz nada; a barata encostada deixa o jogador lento por 2,5 s (`applySlowdown`). O tema `sewer` desenha o subsolo.

Quem deixa lento (barata, rato ou bola da bactéria) também faz o pulo sair com 70% da força. A bola da bactéria só deixa lento no primeiro acerto; acertando de novo enquanto está lento, causa dano.

Baratas voadoras que passam por cima do herói perdem as asas e caem em cima dele (dano ao cair; depois de tocar o chão voltam a ser baratas normais). Algumas baratas (`roach`) voam: criadas com `createEnemy('roach', x, { flies: true, flyY: 190 })`, têm asas e voam em onda como o frango voador; a primeira pisada tira as asas.

A água de esgoto é o tile `TILE.WATER` (13): não é sólida e mata quem encosta. Ela preenche os poços e o rio (linhas 12 e 13). O rio tem toras de cachorro-quente flutuantes definidas por `floatingLogs: [{ col, cols, enemies: ['rat'|'roach', ...] }]`: quem fica em cima de uma tora a faz afundar aos poucos (`LOG_SINK_SPEED`), e quem não pular a tempo cai na água. Os inimigos listados em `enemies` andam em cima da tora e somem junto com ela.

## Cachorro-quente duplo

`hotdogVolley` define quantos cachorros-quentes voadores saem em sequência, do mesmo lado: `2` = o primeiro na altura normal e o segundo, 0,7 s depois, na altura média (`HOTDOG_MEDIUM_Y`); `3` = mais um terceiro na altura baixa, 1,4 s após o primeiro (`hotdogEchoesFor` em `hazards.js`). Hoje só a fase 1-3 tem isso, com `hotdogVolley: 3`.

## Final em forma de lanchonete (ou vaso)

`theme: "corral"` desenha o curral: gramado verde ao fundo, celeiro, cerca e fardos de feno, com trator vermelho e boi de vaqueiro na frente da cerca. Na fase 5 (`fase_4_curral.js`, id 2-1) quase todos os inimigos são touros com `rush: true`: quando o herói está a até 260 px de distância horizontal (e não muito acima ou abaixo), o touro avança na direção dele (`BULL_RUSH_RANGE`, `BULL_RUSH_SPEED` em `enemies.js`), e volta a andar devagar quando o herói se afasta.

Por padrão, o final da fase é a lanchonete Big Hot. `finishStyle: "pipe"` coloca um cano verde em pé no lugar (usado na fase 1-2). `finishStyle: "toilet"` troca por um vaso sanitário com a placa "close the door" (função `drawToiletFinish`, sem uso hoje).

## Bloco de Bacon

Em cada fase normal, o sorteio das caixas `?` (`randomizeQuestionBlocks`) escolhe exatamente uma caixa para ser `TILE.Q_BACON`: ela solta o Bacon ao ser batida por baixo. Fases de boss nunca têm Bacon. Não coloque `TILE.Q_BACON` à mão nas fases. A caixa do Bacon tem o mesmo visual das outras caixas `?`. Com o Bacon ativo, o herói anda 40% mais rápido (`baconMul` em `player.js`). O Bacon deixa o herói invencível por 8 segundos (`BACON_DURATION` em `js/core/config.js`), com aura colorida e piscando. Durante esse tempo, encostar num inimigo derrota ele e o chefe perde vida ao encostar. A queda no precipício ainda mata. Para colocar um bloco de Bacon numa fase, use `grid[linha][coluna] = TILE.Q_BACON`.

## Código de teste (imortalidade)

Em `js/core/cheats.js` existe o código `CHEAT_CODE = '314159'`. Digite os 6 dígitos durante a partida para ligar ou desligar a imortalidade (aparece um selo "IMORTAL" no canto da tela). Para trocar o código, edite essa constante. Antes de publicar o jogo, remova o arquivo e a tag `<script>` dele no `index.html`.

## O que a verificação confere

- `grid` com 14 linhas e exatamente `cols` colunas em cada linha.
- Só tiles conhecidos (os valores de `TILE` em `js/core/config.js`).
- `flagCol` e `castleCol` dentro do mapa, com o castelo depois da bandeira.
- `timeLimit` maior que zero.
- Boss com `bossConfig` e arena válida.
- Inimigos com tipo conhecido, dentro do mapa, e `flame` só em fases de boss.
- Moedas dentro do mapa.
- `id` e `name` preenchidos, e ids únicos entre as fases.
- Função de fase que não lança erro ao ser montada.

## Erros de execução

Qualquer erro durante o jogo aparece na tela de erro, com:
- o contexto (por exemplo, `loop principal (fase 3-2, modo playing)`);
- a mensagem;
- a pilha de execução, dentro de "Detalhes técnicos".

O histórico fica disponível no console com `getGameErrorLog()`. Erros bloqueantes param o jogo até o jogador clicar em **REINICIAR JOGO**.

Para mostrar um aviso sem parar o jogo, use no seu código:

```js
reportGameError('contexto da ação', 'mensagem', { blocking: false });
```

## Dica para muitas fases

Com 20 ou mais fases, a lista de tags no `index.html` fica longa e fácil de errar a ordem. A verificação de fases já pega fases faltando ou ids repetidos. Se quiser, dá para trocar a lista por um arquivo de manifesto no futuro.

## Reserva: Imperador Porcão

O desenho antigo do chefão final (porco com coroa) está em `js/reserve/boss-porco.js`. Esse arquivo não é carregado pelo jogo. As instruções para voltar a usá-lo estão no cabeçalho dele.

## Novidades da v18

- **Tile `MILK` (14):** leite não é sólido (como a água). O herói nada nele: gravidade reduzida, queda máxima de 80, velocidade horizontal 60% e cada toque em pular dá uma braçada para cima. Use `TILE.MILK` no grid.
- **`finishStyle: "icecream"`:** desenha um caminhão de sorvete com a placa "milk" no lugar do final.
- **`theme: "sorveteria"`:** fundo de fábrica de leite com tanques, placa SORVETERIA e esteira; piso claro com barra rosa.
- **Inimigo `sundae`:** pote com 3 bolas de sorvete. Pisar derrota; encostar congela o herói por 2 s (`applyFreeze()`, `p.frozenTimer`).
- **Inimigo `cow`:** vaca bípede. Quando o herói está na frente dela (420 px horizontais, 120 px verticais), para e atira leite em linha reta (`bossFireballs` com `milk: true`), que causa dano. Pisar derrota.
- A fase 6 agora é `js/stages/fase_5_sorveteria_fabrica_de_leite.js` (antiga `fase_5_pico_congelado.js`); `index.html` foi atualizado.

## Novidades da v19

- **Bosses pulam em plataformas:** todos os bosses (fogo, molho, garfo, ovos) pulam para uma plataforma mais alta onde o herói está, inclusive atrás dele (alcance horizontal de 320 px, recarga de 1,6 s).
- **Curral (fase 5):** celeiro vermelho, trator verde-limão (com contorno escuro), cerca branca; caminhão de sorvete "milk" em tamanho 1,6x.
- **Sorveteria (fase 6):** o lago de leite foi removido (piso comum); o final agora é o cano verde (`finishStyle: "pipe"`). Pote de sorvete redesenhado: olhos na tigela, bolas em cima. Vaca em tamanho 1,5x.
- **Oceano de Leite (fase 7, arquivo `fase_6_submarino_de_leite.js`):** fase submarina inteira de leite. Nadar: segurar pular sobe, segurar para baixo afunda, pular de novo dá uma braçada. Teto sólido na linha 0.
- **Inimigos do submarino:** `seabull` (boi) e `seacow` (vaca), com cauda e nadadeira de peixe, nadam em onda. Pisar derrota; encostar machuca. Tipo `row` em `createEnemy(type, x, { row })` define a altura.
- O tema `submarino` usa o leite translúcido (0,5) para deixar o fundo azul aparecer.

## Novidades da v20: IA de plataforma dos bosses

- Os bosses não pulam mais aleatoriamente. Eles andam atrás do herói e param na beirada da plataforma (não caem, a não ser que o herói esteja abaixo deles) e na frente de paredes.
- Quando o herói está num nível mais alto (pelo menos 30 px acima) e dentro de 340 px, o boss calcula um pulo que cai em cima da plataforma dele (`bossTryJump`). Se o pulo exigir velocidade horizontal maior que 300 (330 enraged), ele só anda até a beirada.
- Os helpers estão em `js/gameplay/boss.js`: `bossFrontStatus`, `bossTryJump`, `bossWalkAI`, `bossStopAtLedge`.

## Novidades da v21

- **Ordem das fases:** a nova fase 7 é `fase_7_curral_das_vacas.js` (curral com vacas), entre a sorveteria e o Oceano de Leite. As fases seguintes foram renomeadas: galinheiro → `fase_8_galinheiro_noturno.js`, campo → `fase_9_campo_dos_frangos.js`, ponte → `fase_10_ponte_da_fazenda.js`.
- **`WORLD_SIZES = [4, 5, 4]`** em `level-builder.js`: o mundo 2 agora tem 5 fases (o boss é `2-5B`). Ao adicionar fases, ajuste esse array.
- **Vacas:** andam até o herói a 50 px/s (param a 150 px de distância) e atiram alternando: garrafa reta, depois garrafa arremessada em arco (`bf.lob`, com gravidade). Intervalo de 2,2 s.
- **Peixes do submarino (`seabull` e `seacow`):** aceleram em direção ao herói quando ele está a menos de 320 px (até 170 px/s, também sobem ou descem até a altura dele) e voltam à velocidade de cruzeiro quando ele se afasta (`en.cruiseVx`).
- **Água do submarino:** mais branca (leite a 0,72 de opacidade, fundo em tons pálidos).
- Os testes com índices de fase fixos foram atualizados para 13 fases. Lembrete: inimigos fora da câmera não são atualizados (`en.x > cameraX + VIEW_WIDTH + 120`), então testes diretos de inimigos precisam posicionar a câmera.

## Novidades da v22

- **Garrafa reta da vaca:** sai da altura dos pés, fica em pé (gargalo para cima) e desliza pelo chão. Ao bater num tile sólido na altura do corpo (tijolo, cano, bloco) ela quebra e some. A garrafa arremessada continua em arco com gravidade.
- **Ordem das fases:** a fase submarina (Oceano de Leite) agora é a HUD 7 e o curral das vacas é a HUD 8. Os nomes dos arquivos não mudaram: `fase_6_submarino_de_leite.js` e `fase_7_curral_das_vacas.js` (a ordem vem do `index.html`).

## Novidades da v23

- **Sem precipícios no curral:** as fases do curral (fase 4 e curral das vacas) têm o chão contínuo (`fillGround(grid, 0, 153)`).
- **Porta do celeiro:** vermelha, com contorno e tábuas pretas e X preto.
- **Nuvens no céu do curral:** mesmo parallax e formato das outras fases.

## Novidades da v24

- **Nuvens do curral são interativas** (`drawCorralClouds` em `render-stage.js`): derivam com o vento, flutuam de leve e são empurradas quando o herói sobe por baixo delas. Depois voltam devagar à posição (`corralCloudPush`, decaimento exponencial).

## Novidades da v25

- **Todas as nuvens são interativas:** `drawInteractiveClouds(cor)` (em `render-stage.js`) é usada por todas as fases com céu. Derivam com o vento e são empurradas pelo herói ao pular por baixo.
- **Ratos e baratas achatam** depois de pisados (`drawSquashable`, 0,12 s, com a base no chão).
- **Troncos do esgoto sobem de volta:** afundam só enquanto o herói está em cima (`log.contact`, renovado a cada quadro) e voltam à altura original a 30 px/s (`LOG_RISE_SPEED`).
- **Submarino (fase 6):** os bois e vacas andam e nadam na velocidade da corrida (`PHYSICS.RUN_SPEED`).
- **Submarino (fase 6): cachorros-quentes voadores:** salvas de 2 (uma pela direita, outra pela esquerda, `hotdogBothSides`) com limite de 4 no total (`hotdogBudget`). `spawnFlyingHotdog(y, fromLeft)` aceita o lado de origem.
- **Curral das vacas (fase 7):** o herói sai de um cano verde (`arrivesByPipe`, `startPipeCol: 3`) e o final é a lanchonete Big Hot com um hambúrguer no topo (`finishStyle: "burger"`, `drawHamburgerTop`).
