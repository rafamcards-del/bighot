// FASE 3-1: Galinheiro Noturno (primeira fase do Mundo 3, com frangos voadores e Bacon)
registerStage(function (stageId) {
  const cols = 150;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 59);
  fillGround(grid, 63, 95);
  fillGround(grid, 99, 149);

  grid[8][12] = TILE.Q_COIN;
  grid[8][16] = TILE.BRICK;
  grid[8][17] = TILE.Q_COIN;
  grid[8][18] = TILE.BRICK;
  grid[8][19] = TILE.Q_COIN;
  grid[4][24] = TILE.Q_MUSHROOM;

  addPipe(grid, 30, 2);
  addPipe(grid, 42, 3);
  addPipe(grid, 53, 4);

  grid[8][70] = TILE.BRICK;
  grid[8][71] = TILE.BRICK;
  grid[8][72] = TILE.BRICK;
  grid[8][73] = TILE.Q_COIN;
  grid[8][74] = TILE.Q_COIN;

  addStairs(grid, 104, 4, true);
  addStairs(grid, 112, 4, false);

  for (let c = 118; c <= 124; c++) {
    grid[5][c] = TILE.BRICK;
  }
  grid[5][121] = TILE.Q_COIN;

  const coins = [
    [21, 10], [22, 10], [23, 10],
    [36, 10], [37, 10], [38, 10],
    [50, 7], [51, 7],
    [70, 7], [71, 7], [72, 7],
    [80, 10], [81, 10], [82, 10],
    [112, 6], [113, 6],
    [119, 3], [120, 3], [121, 3], [122, 3], [123, 3],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "ketchup", col: 20 },
    { type: "flying_chicken", col: 28 },
    { type: "mustard", col: 34 },
    { type: "koopa", col: 46 },
    { type: "ketchup", col: 55 },
    { type: "flying_chicken", col: 66 },
    { type: "mustard", col: 78 },
    { type: "ketchup", col: 84 },
    { type: "koopa", col: 100 },
    { type: "flying_chicken", col: 108 },
    { type: "mustard", col: 118 },
    { type: "ketchup", col: 128 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Galinheiro Noturno",
    theme: "night",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 140,
    castleCol: 145,
    timeLimit: 130,
    isBossStage: false,
  };
});
