// FASE 6 (5ª arquivo, id 2-2, 6ª do jogo): Fábrica de Leite e Sorveteria
// Tema de fábrica e sorveteria. Inimigos: pote de sorvete (congela ao encostar)
// e vaca bípede (atira leite em linha reta).
registerStage(function (stageId) {
  const cols = 140;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 139);

  // Ponte de tijolos sobre o lago
  for (let c = 58; c <= 73; c++) {
    grid[6][c] = TILE.BRICK;
  }

  grid[8][15] = TILE.Q_COIN;
  grid[8][27] = TILE.Q_COIN;
  grid[4][50] = TILE.Q_COIN;
  grid[8][90] = TILE.Q_COIN;

  for (let c = 20; c <= 23; c++) {
    grid[8][c] = TILE.BRICK;
  }

  addPipe(grid, 40, 2);
  addPipe(grid, 100, 3);
  addStairs(grid, 120, 4, true);

  const coins = [
    [14, 9], [15, 9], [16, 9],
    [60, 4], [62, 4], [64, 4], [66, 4], [68, 4],
    [85, 10], [86, 10], [110, 9], [111, 9],
  ].map(([c, r]) => ({
    x: c * TILE_SIZE + 8,
    y: r * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  // Pote de sorvete (congela) e vaca (atira leite)
  const enemies = [
    { type: "sundae", col: 12 },
    { type: "cow", col: 22 },
    { type: "sundae", col: 34 },
    { type: "sundae", col: 50 },
    { type: "cow", col: 56 },
    { type: "sundae", col: 80 },
    { type: "cow", col: 88 },
    { type: "sundae", col: 96 },
    { type: "cow", col: 108 },
    { type: "sundae", col: 124 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Fábrica de Leite e Sorveteria",
    theme: "sorveteria",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 132,
    castleCol: 137,
    timeLimit: 150,
    isBossStage: false,
    finishStyle: "pipe",      // final: cano verde
  };
});
