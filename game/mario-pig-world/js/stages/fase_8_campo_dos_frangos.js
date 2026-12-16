// FASE 3-2: Campo dos Frangos (Mundo 3)
registerStage(function (stageId) {
  const cols = 152;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 44);
  fillGround(grid, 48, 90);
  fillGround(grid, 94, 151);

  grid[8][10] = TILE.Q_COIN;
  grid[8][14] = TILE.BRICK;
  grid[8][15] = TILE.Q_COIN;
  grid[8][16] = TILE.BRICK;
  grid[4][22] = TILE.Q_MUSHROOM;

  addPipe(grid, 28, 3);
  addPipe(grid, 38, 2);
  addPipe(grid, 126, 4);
  addPipe(grid, 138, 2);

  for (let c = 58; c <= 62; c++) {
    grid[7][c] = TILE.BRICK;
  }
  grid[7][60] = TILE.Q_COIN;

  addStairs(grid, 66, 3, true);
  addStairs(grid, 73, 3, false);

  for (let c = 100; c <= 104; c++) {
    grid[8][c] = TILE.BRICK;
  }
  grid[8][102] = TILE.Q_COIN;

  for (let c = 112; c <= 116; c++) {
    grid[5][c] = TILE.BRICK;
  }
  grid[5][114] = TILE.Q_COIN;

  const coins = [
    [18, 10], [19, 10], [20, 10],
    [34, 10], [35, 10], [36, 10],
    [60, 6], [61, 6], [62, 6],
    [70, 6], [71, 6],
    [88, 9], [89, 9],
    [100, 6], [101, 6],
    [114, 3], [115, 3], [116, 3],
    [130, 9], [131, 9],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flying_chicken", col: 12 },
    { type: "mustard", col: 20 },
    { type: "koopa", col: 31 },
    { type: "flying_chicken", col: 41 },
    { type: "ketchup", col: 52 },
    { type: "flying_chicken", col: 60 },
    { type: "mustard", col: 70 },
    { type: "koopa", col: 80 },
    { type: "ketchup", col: 88 },
    { type: "flying_chicken", col: 98 },
    { type: "mustard", col: 108 },
    { type: "koopa", col: 116 },
    { type: "flying_chicken", col: 124 },
    { type: "ketchup", col: 140 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Campo dos Frangos",
    theme: "forest",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 143,
    castleCol: 148,
    timeLimit: 135,
    isBossStage: false,
  };
});
