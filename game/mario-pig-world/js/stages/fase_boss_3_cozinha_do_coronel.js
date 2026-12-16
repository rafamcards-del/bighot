// FASE BOSS 3: Cozinha do Coronel (BOSS FINAL: Coronel Frango, atira ovos)
registerStage(function (stageId) {
  const cols = 84;
  const grid = createEmptyGrid(cols);

  for (let c = 0; c < cols; c++) {
    grid[0][c] = TILE.HARD;
  }

  fillGround(grid, 0, 14);
  fillGround(grid, 18, 32);
  fillGround(grid, 36, 51);
  fillGround(grid, 52, 83);

  for (let r = 1; r < 12; r++) {
    grid[r][81] = TILE.HARD;
    grid[r][82] = TILE.HARD;
    grid[r][83] = TILE.HARD;
  }

  // Plataformas da arena (o Coronel não sobe nelas, mas o jogador pode pular e atacar de cima)
  for (let c = 58; c <= 61; c++) grid[8][c] = TILE.HARD;
  for (let c = 70; c <= 73; c++) grid[8][c] = TILE.HARD;
  for (let c = 64; c <= 67; c++) grid[5][c] = TILE.HARD;

  grid[8][8] = TILE.Q_MUSHROOM;
  grid[8][22] = TILE.Q_SPATULA;
  grid[8][24] = TILE.Q_COIN;
  grid[8][40] = TILE.Q_COIN;

  const coins = [
    [10, 10], [11, 10], [12, 10],
    [25, 7], [26, 7],
    [35, 9],
    [47, 9], [48, 9],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "flame", col: 12 },
    { type: "flame", col: 22 },
    { type: "koopa", col: 28 },
    { type: "flame", col: 40 },
    { type: "koopa", col: 47 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Cozinha do Coronel",
    theme: "castle",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 77,
    castleCol: 79,
    timeLimit: 140,
    isBossStage: true,
    bossArenaStartCol: 56,
    bossArenaEndCol: 81,
    bossConfig: {
      name: "CORONEL FRANGO",
      style: "egg",
      look: "chicken",
      hp: 10,
      baseSpeed: 80,
      enragedSpeed: 125,
      enrageThreshold: 5,
      doubleShot: false,
      isFinalBoss: true,
    },
  };
});
