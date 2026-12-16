// FASE 1-2: Estrada Ensolarada (com Cachorro-Quente Gigante Voador)
registerStage(function (stageId) {
  const cols = 152;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 29);
  addPipe(grid, 3, 1);          // cano verde de onde o herói sai no começo
  fillGround(grid, 33, 52);
  fillGround(grid, 56, 76);
  fillGround(grid, 80, 108);
  fillGround(grid, 112, 151);

  grid[8][9] = TILE.Q_MUSHROOM;
  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.Q_COIN;
  grid[4][10] = TILE.Q_SPATULA;

  addPipe(grid, 16, 2);
  addPipe(grid, 23, 3);

  grid[8][30] = TILE.BRICK;
  grid[8][31] = TILE.BRICK;
  grid[8][32] = TILE.BRICK;

  grid[8][38] = TILE.BRICK;
  grid[8][39] = TILE.Q_COIN;
  grid[8][40] = TILE.BRICK;
  grid[5][42] = TILE.BRICK;
  grid[5][43] = TILE.Q_MUSHROOM;
  grid[5][44] = TILE.BRICK;

  addPipe(grid, 48, 4);

  grid[7][58] = TILE.BRICK;
  grid[7][59] = TILE.Q_COIN;
  grid[7][60] = TILE.BRICK;
  grid[7][61] = TILE.Q_COIN;
  grid[7][62] = TILE.BRICK;

  addPipe(grid, 67, 3);
  addPipe(grid, 73, 4);

  addStairs(grid, 82, 4, true);
  addStairs(grid, 88, 4, false);
  grid[7][95] = TILE.Q_COIN;
  grid[7][96] = TILE.BRICK;
  grid[7][97] = TILE.Q_COIN;
  grid[7][98] = TILE.BRICK;

  addPipe(grid, 103, 3);

  grid[8][116] = TILE.BRICK;
  grid[8][117] = TILE.Q_COIN;
  grid[8][118] = TILE.BRICK;
  grid[8][121] = TILE.BRICK;
  grid[8][122] = TILE.Q_COIN;
  grid[8][123] = TILE.BRICK;

  addStairs(grid, 129, 7, true);

  const coins = [
    { x: 19, y: 8 },
    { x: 20, y: 8 },
    { x: 21, y: 8 },
    { x: 30, y: 6 },
    { x: 31, y: 6 },
    { x: 32, y: 6 },
    { x: 43, y: 3 },
    { x: 44, y: 3 },
    { x: 53, y: 7 },
    { x: 54, y: 6 },
    { x: 55, y: 7 },
    { x: 64, y: 8 },
    { x: 65, y: 8 },
    { x: 77, y: 7 },
    { x: 78, y: 6 },
    { x: 79, y: 7 },
    { x: 86, y: 6 },
    { x: 87, y: 6 },
    { x: 109, y: 7 },
    { x: 110, y: 6 },
    { x: 111, y: 7 },
    { x: 120, y: 5 },
    { x: 121, y: 5 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "ketchup", col: 14 },
    { type: "koopa", col: 20 },
    { type: "mustard", col: 36 },
    { type: "ketchup", col: 41 },
    { type: "koopa", col: 45 },
    { type: "mustard", col: 60 },
    { type: "ketchup", col: 63 },
    { type: "koopa", col: 70 },
    { type: "mustard", col: 93 },
    { type: "ketchup", col: 96 },
    { type: "koopa", col: 100 },
    { type: "mustard", col: 117 },
    { type: "koopa", col: 122 },
    { type: "ketchup", col: 126 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    arrivesByPipe: true,
    startPipeCol: 3,
    id: stageId,
    name: "Estrada Ensolarada",
    theme: "day",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 139,
    castleCol: 144,
    timeLimit: 128,
    isBossStage: false,
    hotdogVolley: 3, // três cachorros-quentes voando do mesmo lado, um atrás do outro
    hasFlyingHotdogs: true,
  };
});
