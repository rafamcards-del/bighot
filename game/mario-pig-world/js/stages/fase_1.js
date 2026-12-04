// FASE 1-1: Planície Ensolarada
registerStage(function (stageId) {
  const cols = 148;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 59);
  fillGround(grid, 63, 87);
  fillGround(grid, 91, 147);

  grid[8][12] = TILE.Q_COIN;
  grid[8][16] = TILE.BRICK;
  grid[8][17] = TILE.Q_MUSHROOM;
  grid[8][18] = TILE.BRICK;
  grid[8][19] = TILE.Q_COIN;
  grid[8][20] = TILE.BRICK;
  grid[4][18] = TILE.Q_SPATULA;

  addPipe(grid, 26, 2);
  addPipe(grid, 35, 3);
  addPipe(grid, 44, 4);
  addPipe(grid, 53, 3);

  grid[7][64] = TILE.BRICK;
  grid[7][65] = TILE.Q_MUSHROOM;
  grid[7][66] = TILE.BRICK;
  grid[7][67] = TILE.Q_COIN;
  grid[7][68] = TILE.BRICK;

  for (let c = 72; c <= 78; c++) {
    grid[5][c] = TILE.BRICK;
  }
  grid[8][75] = TILE.Q_COIN;
  grid[8][76] = TILE.Q_COIN;

  grid[8][83] = TILE.BRICK;
  grid[8][84] = TILE.Q_COIN;
  grid[8][85] = TILE.BRICK;

  grid[8][95] = TILE.Q_COIN;
  grid[8][98] = TILE.Q_COIN;
  grid[8][101] = TILE.Q_COIN;
  grid[5][98] = TILE.Q_COIN;

  addStairs(grid, 107, 4, true);
  addStairs(grid, 113, 4, false);

  grid[8][121] = TILE.BRICK;
  grid[8][122] = TILE.Q_COIN;
  grid[8][123] = TILE.BRICK;
  addStairs(grid, 126, 7, true);

  const coins = [
    { x: 17, y: 10 },
    { x: 18, y: 10 },
    { x: 19, y: 10 },
    { x: 30, y: 8 },
    { x: 31, y: 8 },
    { x: 32, y: 8 },
    { x: 40, y: 7 },
    { x: 41, y: 7 },
    { x: 60, y: 7 },
    { x: 61, y: 6 },
    { x: 62, y: 7 },
    { x: 73, y: 3 },
    { x: 75, y: 3 },
    { x: 77, y: 3 },
    { x: 88, y: 7 },
    { x: 89, y: 6 },
    { x: 90, y: 7 },
    { x: 111, y: 6 },
    { x: 112, y: 6 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 19 },
    { type: "flame", col: 32 },
    { type: "koopa", col: 40 },
    { type: "flame", col: 49 },
    { type: "flame", col: 51 },
    { type: "flame", col: 69 },
    { type: "koopa", col: 76 },
    { type: "flame", col: 82 },
    { type: "flame", col: 96 },
    { type: "koopa", col: 102 },
    { type: "flame", col: 120 },
    { type: "flame", col: 123 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Planície Ensolarada",
    theme: "day",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 136,
    castleCol: 141,
    timeLimit: 120,
    isBossStage: false,
  };
});
