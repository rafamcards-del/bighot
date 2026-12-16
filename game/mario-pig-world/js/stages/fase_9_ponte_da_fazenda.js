// FASE 3-3: Ponte da Fazenda (Mundo 3, fim de tarde)
registerStage(function (stageId) {
  const cols = 156;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 39);
  fillGround(grid, 43, 80);
  fillGround(grid, 85, 155);

  grid[8][8] = TILE.Q_COIN;
  grid[8][12] = TILE.BRICK;
  grid[8][13] = TILE.Q_COIN;
  grid[8][14] = TILE.BRICK;
  grid[4][20] = TILE.Q_MUSHROOM;

  addPipe(grid, 26, 3);
  addPipe(grid, 50, 2);
  addPipe(grid, 64, 4);

  for (let c = 30; c <= 33; c++) {
    grid[8][c] = TILE.BRICK;
  }
  grid[8][31] = TILE.Q_COIN;

  addStairs(grid, 90, 5, true);
  addStairs(grid, 99, 5, false);

  // Ponte de tábuas elevada (bloco indestrutível)
  for (let c = 108; c <= 120; c++) {
    grid[5][c] = TILE.HARD;
  }

  grid[8][134] = TILE.Q_COIN;

  const coins = [
    [9, 10], [10, 10], [11, 10],
    [30, 7], [31, 7], [32, 7],
    [44, 10], [45, 10], [46, 10],
    [68, 7], [69, 7],
    [108, 4], [109, 4], [110, 4], [111, 4],
    [127, 10], [128, 10], [129, 10],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "mustard", col: 16 },
    { type: "flying_chicken", col: 24 },
    { type: "koopa", col: 35 },
    { type: "ketchup", col: 46 },
    { type: "flying_chicken", col: 56 },
    { type: "koopa", col: 70 },
    { type: "mustard", col: 76 },
    { type: "flying_chicken", col: 92 },
    { type: "ketchup", col: 104 },
    { type: "koopa", col: 112 },
    { type: "flying_chicken", col: 126 },
    { type: "mustard", col: 138 },
    { type: "koopa", col: 144 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Ponte da Fazenda",
    theme: "sunset",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 149,
    castleCol: 153,
    timeLimit: 140,
    isBossStage: false,
  };
});
