// FASE 2-2: Pico Congelado
registerStage(function (stageId) {
  const cols = 158;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 22);
  fillGround(grid, 26, 46);
  fillGround(grid, 50, 70);
  fillGround(grid, 74, 96);
  fillGround(grid, 100, 122);
  fillGround(grid, 126, 157);

  grid[8][9] = TILE.Q_MUSHROOM;
  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.Q_COIN;
  grid[4][10] = TILE.Q_SPATULA;

  addPipe(grid, 16, 3);

  grid[8][23] = TILE.HARD;
  grid[8][24] = TILE.HARD;
  grid[8][25] = TILE.HARD;

  grid[7][30] = TILE.BRICK;
  grid[7][31] = TILE.Q_COIN;
  grid[7][32] = TILE.BRICK;
  grid[4][35] = TILE.HARD;
  grid[4][36] = TILE.HARD;
  grid[4][37] = TILE.HARD;
  addPipe(grid, 41, 4);

  grid[8][54] = TILE.BRICK;
  grid[8][55] = TILE.Q_MUSHROOM;
  grid[8][56] = TILE.BRICK;
  grid[5][59] = TILE.BRICK;
  grid[5][60] = TILE.Q_COIN;
  grid[5][61] = TILE.BRICK;
  addPipe(grid, 65, 3);

  addStairs(grid, 77, 4, true);
  addStairs(grid, 83, 4, false);
  addPipe(grid, 91, 4);

  grid[8][104] = TILE.BRICK;
  grid[8][105] = TILE.Q_COIN;
  grid[8][106] = TILE.BRICK;
  grid[5][109] = TILE.BRICK;
  grid[5][110] = TILE.Q_COIN;
  grid[5][111] = TILE.BRICK;
  addPipe(grid, 116, 3);

  addStairs(grid, 134, 7, true);

  const coins = [
    { x: 13, y: 8 },
    { x: 14, y: 8 },
    { x: 23, y: 6 },
    { x: 24, y: 6 },
    { x: 25, y: 6 },
    { x: 35, y: 2 },
    { x: 36, y: 2 },
    { x: 37, y: 2 },
    { x: 47, y: 7 },
    { x: 48, y: 6 },
    { x: 49, y: 7 },
    { x: 59, y: 3 },
    { x: 60, y: 3 },
    { x: 61, y: 3 },
    { x: 71, y: 7 },
    { x: 72, y: 6 },
    { x: 73, y: 7 },
    { x: 81, y: 5 },
    { x: 82, y: 5 },
    { x: 97, y: 7 },
    { x: 98, y: 6 },
    { x: 99, y: 7 },
    { x: 123, y: 7 },
    { x: 124, y: 6 },
    { x: 125, y: 7 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 14 },
    { type: "koopa", col: 28 },
    { type: "flame", col: 34 },
    { type: "flame", col: 39 },
    { type: "koopa", col: 53 },
    { type: "flame", col: 58 },
    { type: "flame", col: 63 },
    { type: "koopa", col: 75 },
    { type: "flame", col: 88 },
    { type: "koopa", col: 103 },
    { type: "flame", col: 108 },
    { type: "flame", col: 113 },
    { type: "koopa", col: 128 },
    { type: "flame", col: 131 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Pico Congelado",
    theme: "snow",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 145,
    castleCol: 150,
    timeLimit: 130,
    isBossStage: false,
  };
});
