// RESERVA (não carregada pelo index.html): fase "Montanhas de Fogo", removida do jogo
// Para voltar, mova este arquivo de volta para js/stages/ e adicione a tag <script> no index.html.
// FASE 1-3: Montanhas de Fogo
registerStage(function (stageId) {
  const cols = 156;
  const grid = createEmptyGrid(cols);

  fillGround(grid, 0, 26);
  fillGround(grid, 30, 54);
  fillGround(grid, 58, 84);
  fillGround(grid, 88, 112);
  fillGround(grid, 116, 155);

  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.Q_MUSHROOM;
  grid[8][12] = TILE.BRICK;
  grid[8][13] = TILE.Q_COIN;
  grid[4][12] = TILE.Q_SPATULA;

  addPipe(grid, 18, 3);
  addPipe(grid, 23, 2);

  grid[8][27] = TILE.HARD;
  grid[8][28] = TILE.HARD;
  grid[8][29] = TILE.HARD;

  grid[8][35] = TILE.BRICK;
  grid[8][36] = TILE.Q_COIN;
  grid[8][37] = TILE.BRICK;
  grid[5][40] = TILE.BRICK;
  grid[5][41] = TILE.Q_COIN;
  grid[5][42] = TILE.BRICK;
  addPipe(grid, 46, 4);
  addPipe(grid, 51, 3);

  grid[7][62] = TILE.BRICK;
  grid[7][63] = TILE.Q_MUSHROOM;
  grid[7][64] = TILE.BRICK;
  grid[7][65] = TILE.Q_COIN;
  grid[7][66] = TILE.BRICK;

  addStairs(grid, 70, 4, true);
  addStairs(grid, 76, 4, false);

  grid[8][92] = TILE.BRICK;
  grid[8][93] = TILE.Q_COIN;
  grid[8][94] = TILE.BRICK;
  grid[5][97] = TILE.BRICK;
  grid[5][98] = TILE.BRICK;
  grid[5][99] = TILE.Q_COIN;
  grid[5][100] = TILE.BRICK;
  addPipe(grid, 105, 4);

  grid[8][120] = TILE.BRICK;
  grid[8][121] = TILE.Q_COIN;
  grid[8][122] = TILE.BRICK;
  grid[8][125] = TILE.Q_COIN;
  addStairs(grid, 131, 7, true);

  const coins = [
    { x: 15, y: 8 },
    { x: 16, y: 8 },
    { x: 27, y: 6 },
    { x: 28, y: 6 },
    { x: 29, y: 6 },
    { x: 40, y: 3 },
    { x: 41, y: 3 },
    { x: 42, y: 3 },
    { x: 55, y: 7 },
    { x: 56, y: 6 },
    { x: 57, y: 7 },
    { x: 74, y: 5 },
    { x: 75, y: 5 },
    { x: 85, y: 7 },
    { x: 86, y: 6 },
    { x: 87, y: 7 },
    { x: 97, y: 3 },
    { x: 99, y: 3 },
    { x: 113, y: 7 },
    { x: 114, y: 6 },
    { x: 115, y: 7 },
    { x: 123, y: 5 },
    { x: 124, y: 5 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  const enemies = [
    { type: "ketchup", col: 15 },
    { type: "koopa", col: 21 },
    { type: "mustard", col: 33 },
    { type: "ketchup", col: 38 },
    { type: "koopa", col: 43 },
    { type: "mustard", col: 61 },
    { type: "ketchup", col: 66 },
    { type: "koopa", col: 68 },
    { type: "mustard", col: 82 },
    { type: "ketchup", col: 91 },
    { type: "koopa", col: 96 },
    { type: "mustard", col: 102 },
    { type: "ketchup", col: 119 },
    { type: "koopa", col: 124 },
    { type: "mustard", col: 128 },
  ].map((e) => createEnemy(e.type, e.col * TILE_SIZE));

  return {
    id: stageId,
    name: "Montanhas de Fogo",
    theme: "sunset",
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 143,
    castleCol: 148,
    timeLimit: 128,
    isBossStage: false,
  };
});
