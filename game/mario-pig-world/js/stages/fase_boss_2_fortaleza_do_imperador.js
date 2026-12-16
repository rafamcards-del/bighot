// FASE BOSS 2: Fortaleza do Imperador (BOSS FINAL: O Boi)
registerStage(function (stageId) {
  const cols = 82;
  const grid = createEmptyGrid(cols);

  for (let c = 0; c < cols; c++) {
    grid[0][c] = TILE.HARD;
  }

  fillGround(grid, 0, 14);
  fillGround(grid, 18, 32);
  fillGround(grid, 36, 51);
  fillGround(grid, 52, 81);

  for (let r = 1; r < 12; r++) {
    grid[r][79] = TILE.HARD;
    grid[r][80] = TILE.HARD;
    grid[r][81] = TILE.HARD;
  }

  grid[8][8] = TILE.Q_MUSHROOM;
  grid[8][9] = TILE.BRICK;
  grid[8][10] = TILE.Q_COIN;

  grid[9][15] = TILE.HARD;
  grid[9][16] = TILE.HARD;
  grid[9][17] = TILE.HARD;

  grid[8][23] = TILE.BRICK;
  grid[8][24] = TILE.Q_SPATULA;
  grid[8][25] = TILE.BRICK;

  grid[9][33] = TILE.HARD;
  grid[9][34] = TILE.HARD;
  grid[9][35] = TILE.HARD;

  grid[8][42] = TILE.BRICK;
  grid[8][43] = TILE.Q_MUSHROOM;
  grid[8][44] = TILE.BRICK;

  grid[8][58] = TILE.HARD;
  grid[8][59] = TILE.HARD;
  grid[8][60] = TILE.HARD;

  grid[6][65] = TILE.HARD;
  grid[6][66] = TILE.HARD;

  grid[8][70] = TILE.HARD;
  grid[8][71] = TILE.HARD;
  grid[8][72] = TILE.HARD;

  const coins = [
    { x: 15, y: 7 },
    { x: 16, y: 7 },
    { x: 17, y: 7 },
    { x: 28, y: 9 },
    { x: 29, y: 9 },
    { x: 33, y: 7 },
    { x: 34, y: 7 },
    { x: 35, y: 7 },
    { x: 47, y: 9 },
    { x: 48, y: 9 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 12 },
    { type: "flame", col: 21 },
    { type: "koopa", col: 27 },
    { type: "flame", col: 39 },
    { type: "koopa", col: 46 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Fortaleza do Imperador",
    theme: "fortress",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 78,
    castleCol: 80,
    timeLimit: 130,
    isBossStage: true,
    bossArenaStartCol: 54,
    bossArenaEndCol: 79,
    bossConfig: {
      name: "O BOI",
      style: "fork",
      look: "bull",
      scale: 1.5,        // segundo boss maior (1,5x)
      hp: 12,
      baseSpeed: 115,
      enragedSpeed: 175,
      enrageThreshold: 6,
      doubleShot: true,
      isFinalBoss: false,
    },
  };
});
