// FASE 2 (2ª do jogo, id 1-2): Esgoto Subterrâneo (sai do cano da fase 1-1 e entra no subsolo)
// Inimigos: ratos e baratas (algumas voam). Pisar derrota; encostar não machuca, só deixa lento.
// Poços e rio de água verde de esgoto: quem cai, morre. Toras de cachorro-quente flutuam no rio e afundam.
registerStage(function (stageId) {
  const cols = 150;
  const grid = createEmptyGrid(cols);

  // Teto de tijolos do subsolo
  for (let c = 0; c < cols; c++) {
    grid[0][c] = TILE.HARD;
  }

  // Chão com poços de esgoto e um rio (água verde nas linhas 12 e 13)
  const fillWater = (c1, c2) => {
    for (let c = c1; c <= c2; c++) {
      grid[12][c] = TILE.WATER;
      grid[13][c] = TILE.WATER;
    }
  };
  fillGround(grid, 0, 31);
  addPipe(grid, 3, 1);          // cano verde de onde o herói sai no começo
  fillWater(32, 34);            // poço de esgoto
  fillGround(grid, 35, 70);
  fillWater(71, 73);            // poço de esgoto
  fillGround(grid, 74, 99);
  fillWater(100, 131);          // rio de esgoto (com toras flutuando)
  fillGround(grid, 132, 149);
  addPipe(grid, 134, 2);        // cano verde que o herói pula no final

  grid[8][6] = TILE.Q_COIN;
  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.BRICK;
  grid[8][12] = TILE.BRICK;
  grid[8][13] = TILE.Q_COIN;
  grid[4][20] = TILE.Q_COIN;

  addPipe(grid, 24, 2);
  addPipe(grid, 44, 3);
  addPipe(grid, 58, 4);

  for (let c = 80; c <= 86; c++) {
    grid[8][c] = TILE.BRICK;
  }
  grid[8][83] = TILE.Q_COIN;

  for (let c = 92; c <= 96; c++) {
    grid[5][c] = TILE.BRICK;
  }

  const coins = [
    [14, 10], [15, 10], [16, 10],
    [38, 10], [39, 10],
    [50, 7], [51, 7],
    [81, 6], [82, 6], [84, 6],
    [94, 3], [95, 3],
    [102, 8], [103, 8], [113, 8], [124, 8], [125, 8],
    [120, 10], [121, 10],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  // Toras de cachorro-quente no rio. "enemies" são inimigos que andam em cima de cada tora.
  const floatingLogs = [
    { col: 100, cols: 4, enemies: ["rat"] },
    { col: 106, cols: 3, enemies: [] },
    { col: 111, cols: 3, enemies: ["roach"] },
    { col: 116, cols: 4, enemies: [] },
    { col: 122, cols: 3, enemies: ["rat", "roach"] },
    { col: 127, cols: 3, enemies: [] },
  ];

  // Inimigos no chão e voadores (baratas com asas, que pisadas perdem as asas)
  const enemies = [
    { type: "rat", col: 9, chef: true },
    { type: "roach", col: 18 },
    { type: "rat", col: 28 },
    { type: "roach", col: 37 },
    { type: "rat", col: 48 },
    { type: "roach", col: 55 },
    { type: "rat", col: 66, chef: true },
    { type: "roach", col: 78 },
    { type: "rat", col: 90 },
    { type: "roach", col: 96 },
    { type: "roach", col: 42, flies: true },
    { type: "rat", col: 134, chef: true },
    { type: "roach", col: 137, flies: true },
  ].map((e) => {
    const en = createEnemy(e.type, e.col * TILE_SIZE, { flies: e.flies, flyY: 190 });
    en.chef = !!e.chef;                         // rato de cozinheiro
    return en;
  });

  return {
    id: stageId,
    name: "Esgoto Subterrâneo",
    theme: "sewer",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    floatingLogs,
    flagCol: 140,
    castleCol: 145,
    timeLimit: 170,
    isBossStage: false,
    arrivesByPipe: true,
    startPipeCol: 3,
    finishStyle: "pipe",      // final: cano verde em pé
  };
});
