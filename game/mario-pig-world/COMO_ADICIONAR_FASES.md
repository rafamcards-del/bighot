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
- `style`: `"fire"` (lança bolas de fogo e pula), `"sauce"` (lança bolas de molho verde e pula), `"fork"` (só ataca de perto: garfo e chifrada) ou `"egg"` (anda devagar e joga ovos, um ou dois de uma vez, mirando no jogador).
- `look`: `"chef"` (boss com chapéu de cozinheiro, o padrão), `"bull"` (boi-cozinheiro), `"chicken"` (Coronel Frango de terno branco) ou `"sauce"` (embalagem de molho verde, usada no primeiro boss, MOLHO VERDE).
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

`fase_2_esgoto_subsolo.js` tem `arrivesByPipe: true`: o herói sobe do cano no começo da fase (com 1,2 s de invencibilidade). Os inimigos são `rat` (ratos bípedes, em escala 2; os marcados com `chef: true` usam chapéu de cozinheiro) e `roach` (algumas voam): pisar derrota, encostar não machuca, mas deixa o jogador lento por 2,5 s (`applySlowdown`). O tema `sewer` desenha o subsolo.

Algumas baratas (`roach`) voam: criadas com `createEnemy('roach', x, { flies: true, flyY: 190 })`, têm asas e voam em onda como o frango voador; a primeira pisada tira as asas.

A água de esgoto é o tile `TILE.WATER` (13): não é sólida e mata quem encosta. Ela preenche os poços e o rio (linhas 12 e 13). O rio tem toras de cachorro-quente flutuantes definidas por `floatingLogs: [{ col, cols, enemies: ['rat'|'roach', ...] }]`: quem fica em cima de uma tora a faz afundar aos poucos (`LOG_SINK_SPEED`), e quem não pular a tempo cai na água. Os inimigos listados em `enemies` andam em cima da tora e somem junto com ela.

## Cachorro-quente duplo

`hotdogVolley` define quantos cachorros-quentes voadores saem em sequência, do mesmo lado: `2` = o primeiro na altura normal e o segundo, 0,7 s depois, na altura média (`HOTDOG_MEDIUM_Y`); `3` = mais um terceiro na altura baixa, 1,4 s após o primeiro (`hotdogEchoesFor` em `hazards.js`). Hoje só a fase 1-3 tem isso, com `hotdogVolley: 3`.

## Final em forma de vaso

`theme: "corral"` desenha o curral (celeiro, cerca e fardos de feno). Na fase 5 (`fase_4_curral.js`, id 2-1) quase todos os inimigos são touros com `rush: true`: quando o herói está a até 260 px de distância horizontal (e não muito acima ou abaixo), o touro avança na direção dele (`BULL_RUSH_RANGE`, `BULL_RUSH_SPEED` em `enemies.js`), e volta a andar devagar quando o herói se afasta.

`finishStyle: "toilet"` troca a lanchonete do final da fase por um vaso sanitário com uma placa "close the door" na caixa d'água. Hoje só a fase 1-1 tem isso.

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
