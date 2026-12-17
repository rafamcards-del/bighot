// HUD FASE 7 (6º arquivo): Oceano de Leite (submarino)
// Toda a fase é água de leite: o herói nada (segurar pular sobe, segurar para baixo afunda).
// Inimigos: bois e vacas com cauda de peixe, que também nadam.
registerStage(function (stageId) {
  const cols = 160;
  const grid = createEmptyGrid(cols);

  // Fundo do mar (linhas 12-13) e leite em todo o resto até a superfície
  fillGround(grid, 0, cols - 1);
  for (let r = 0; r <= 11; r++) {
    for (let c = 0; c < cols; c++) {
      grid[r][c] = TILE.MILK;
    }
  }
  // Superfície (teto) sólida: o herói não sai da água
  for (let c = 0; c < cols; c++) {
    grid[0][c] = TILE.HARD;
  }

  // Pilares de coral no fundo e plataformas de coral flutuantes
  [20, 45, 70, 96, 120, 140].forEach((c) => {
    for (let r = 10; r <= 11; r++) {
      grid[r][c] = TILE.HARD;
      grid[r][c + 1] = TILE.HARD;
    }
  });
  [[30, 7], [80, 6], [130, 7]].forEach(([c, r]) => {
    for (let k = 0; k < 4; k++) {
      grid[r][c + k] = TILE.BRICK;
    }
  });
  // Blocos de pergunta nas plataformas (um deles vira a caixa de bacon)
  grid[7][31] = TILE.Q_COIN;
  grid[6][81] = TILE.Q_COIN;
  grid[7][131] = TILE.Q_COIN;

  // Moedas espalhadas pela água
  const coins = [];
  for (let c = 8; c < 150; c += 6) {
    const row = 4 + ((c / 6) | 0) % 4;
    coins.push({ x: c * TILE_SIZE + 8, y: row * TILE_SIZE + 4, w: 16, h: 22, collected: false });
  }

  // Bois e vacas com cauda de peixe, nadando em alturas diferentes
  const enemies = [];
  for (let k = 0; k < 12; k++) {
    const type = k % 2 === 0 ? "seabull" : "seacow";
    const col = 12 + k * 12;
    const row = 3 + ((k * 3) % 6);
    enemies.push(createEnemy(type, col * TILE_SIZE, { row }));
  }

  return {
    id: stageId,
    name: "Oceano de Leite",
    theme: "submarino",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 150,
    castleCol: 155,
    timeLimit: 170,
    isBossStage: false,
    finishStyle: "pipe",      // final: cano verde
    hasFlyingHotdogs: true,   // cachorros-quentes voadores, como na fase 3
    hotdogVolley: 2,          // cada salva: um pela direita e o próximo pela esquerda
    hotdogBothSides: true,
    hotdogBudget: 4,          // total: 2 da direita e 2 da esquerda
  };
});
