// FASE 2-3: Floresta Sombria
registerStage(function (stageId) {
  const cols = 160;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 24);
  fillGround(grid, 28, 50);
  fillGround(grid, 54, 78);
  fillGround(grid, 82, 106);
  fillGround(grid, 110, 130);
  fillGround(grid, 134, 159);

  grid[8][8] = TILE.BRICK;
  grid[8][9] = TILE.Q_MUSHROOM;
  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.Q_COIN;
  grid[4][10] = TILE.Q_SPATULA;

  addPipe(grid, 16, 3);
  addPipe(grid, 21, 4);

  for (let c = 31; c <= 37; c++) grid[7][c] = TILE.BRICK;
  grid[7][34] = TILE.Q_COIN;
  grid[4][39] = TILE.BRICK;
  grid[4][40] = TILE.Q_COIN;
  grid[4][41] = TILE.BRICK;
  addPipe(grid, 45, 4);

  grid[8][58] = TILE.BRICK;
  grid[8][59] = TILE.Q_MUSHROOM;
  grid[8][60] = TILE.BRICK;
  grid[5][63] = TILE.HARD;
  grid[5][64] = TILE.HARD;
  grid[5][65] = TILE.HARD;
  addPipe(grid, 69, 3);
  addPipe(grid, 74, 4);

  addStairs(grid, 85, 4, true);
  addStairs(grid, 91, 4, false);
  grid[7][98] = TILE.BRICK;
  grid[7][99] = TILE.Q_COIN;
  grid[7][100] = TILE.BRICK;
  addPipe(grid, 103, 3);

  grid[8][114] = TILE.BRICK;
  grid[8][115] = TILE.Q_COIN;
  grid[8][116] = TILE.BRICK;
  grid[5][119] = TILE.BRICK;
  grid[5][120] = TILE.Q_COIN;
  grid[5][121] = TILE.BRICK;
  addPipe(grid, 125, 4);

  addStairs(grid, 137, 7, true);

  const coins = [
    { x: 13, y: 8 },
    { x: 14, y: 8 },
    { x: 25, y: 7 },
    { x: 26, y: 6 },
    { x: 27, y: 7 },
    { x: 33, y: 5 },
    { x: 34, y: 5 },
    { x: 35, y: 5 },
    { x: 51, y: 7 },
    { x: 52, y: 6 },
    { x: 53, y: 7 },
    { x: 63, y: 3 },
    { x: 64, y: 3 },
    { x: 65, y: 3 },
    { x: 79, y: 7 },
    { x: 80, y: 6 },
    { x: 81, y: 7 },
    { x: 89, y: 5 },
    { x: 90, y: 5 },
    { x: 107, y: 7 },
    { x: 108, y: 6 },
    { x: 109, y: 7 },
    { x: 131, y: 7 },
    { x: 132, y: 6 },
    { x: 133, y: 7 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 14 },
    { type: "flame", col: 19 },
    { type: "koopa", col: 32 },
    { type: "flame", col: 37 },
    { type: "koopa", col: 42 },
    { type: "flame", col: 57 },
    { type: "flame", col: 62 },
    { type: "koopa", col: 67 },
    { type: "flame", col: 72 },
    { type: "flame", col: 96 },
    { type: "koopa", col: 101 },
    { type: "flame", col: 113 },
    { type: "koopa", col: 118 },
    { type: "flame", col: 123 },
    { type: "flame", col: 135 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Floresta Sombria",
    theme: "forest",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 148,
    castleCol: 153,
    timeLimit: 130,
    isBossStage: false,
  };
});
