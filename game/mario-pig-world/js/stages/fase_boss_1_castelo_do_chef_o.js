// FASE BOSS 1: Castelo do Chefão (BOSS: Rei Brasa)
registerStage(function (stageId) {
  const cols = 76;
  const grid = createEmptyGrid(cols);

  for (let c = 0; c < cols; c++) {
    grid[0][c] = TILE.HARD;
  }

  fillGround(grid, 0, 14);
  fillGround(grid, 17, 30);
  fillGround(grid, 34, 46);
  fillGround(grid, 47, 75);

  for (let r = 1; r < 12; r++) {
    grid[r][73] = TILE.HARD;
    grid[r][74] = TILE.HARD;
    grid[r][75] = TILE.HARD;
  }

  grid[8][8] = TILE.Q_MUSHROOM;
  grid[8][9] = TILE.BRICK;
  grid[8][10] = TILE.Q_COIN;

  grid[9][31] = TILE.HARD;
  grid[9][32] = TILE.HARD;
  grid[9][33] = TILE.HARD;

  grid[8][21] = TILE.BRICK;
  grid[8][22] = TILE.Q_SPATULA;
  grid[8][23] = TILE.BRICK;

  grid[8][38] = TILE.BRICK;
  grid[8][39] = TILE.Q_MUSHROOM;
  grid[8][40] = TILE.BRICK;

  grid[8][53] = TILE.HARD;
  grid[8][54] = TILE.HARD;
  grid[8][55] = TILE.HARD;

  grid[8][64] = TILE.HARD;
  grid[8][65] = TILE.HARD;
  grid[8][66] = TILE.HARD;

  const coins = [
    { x: 15, y: 8 },
    { x: 16, y: 8 },
    { x: 26, y: 9 },
    { x: 27, y: 9 },
    { x: 31, y: 7 },
    { x: 32, y: 7 },
    { x: 33, y: 7 },
    { x: 43, y: 9 },
    { x: 44, y: 9 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 12 },
    { type: "flame", col: 25 },
    { type: "roach", col: 18 },
    { type: "roach", col: 38 },
    { type: "flame", col: 42 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Castelo do Chefão",
    theme: "castle",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 72,
    castleCol: 74,
    timeLimit: 120,
    isBossStage: true,
    bossArenaStartCol: 49,
    bossArenaEndCol: 73,
    // Valores explícitos (iguais aos padrões antigos de createBoss)
    bossConfig: {
      name: "BACTÉRIA",
      hp: 8,
      baseSpeed: 95,
      enragedSpeed: 150,
      enrageThreshold: 4,
      doubleShot: false,
      isFinalBoss: false,
      style: "sauce",
      look: "bacteria",
    },
  };
});
