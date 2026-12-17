// HUD FASE 8 (curral com vacas): semelhante ao Curral, com as vacas que atiram garrafas de leite
registerStage(function (stageId) {
  const cols = 154;
  const grid = createEmptyGrid(cols);

  // Chão contínuo: sem precipícios
  fillGround(grid, 0, 153);
  addPipe(grid, 3, 1);          // cano verde de onde o herói sai no começo

  grid[8][10] = TILE.BRICK;
  grid[8][11] = TILE.Q_MUSHROOM;
  grid[8][12] = TILE.BRICK;
  grid[8][13] = TILE.Q_COIN;
  grid[4][12] = TILE.Q_SPATULA;

  addPipe(grid, 18, 2);
  addPipe(grid, 24, 3);

  grid[8][29] = TILE.HARD;
  grid[8][30] = TILE.HARD;
  grid[8][31] = TILE.HARD;

  addStairs(grid, 36, 4, true);
  addStairs(grid, 40, 4, false);

  grid[7][47] = TILE.BRICK;
  grid[7][48] = TILE.Q_COIN;
  grid[7][49] = TILE.BRICK;
  addPipe(grid, 52, 4);

  grid[8][64] = TILE.BRICK;
  grid[8][65] = TILE.Q_MUSHROOM;
  grid[8][66] = TILE.BRICK;
  grid[5][68] = TILE.BRICK;
  grid[5][69] = TILE.Q_COIN;
  grid[5][70] = TILE.BRICK;

  addPipe(grid, 75, 3);
  addPipe(grid, 81, 4);

  grid[8][94] = TILE.Q_COIN;
  grid[8][95] = TILE.BRICK;
  grid[8][96] = TILE.Q_COIN;
  grid[5][99] = TILE.BRICK;
  grid[5][100] = TILE.Q_COIN;
  grid[5][101] = TILE.BRICK;
  addStairs(grid, 106, 4, true);
  addStairs(grid, 111, 4, false);

  addStairs(grid, 130, 7, true);

  const coins = [
    { x: 20, y: 8 },
    { x: 21, y: 8 },
    { x: 29, y: 6 },
    { x: 30, y: 6 },
    { x: 31, y: 6 },
    { x: 39, y: 5 },
    { x: 40, y: 5 },
    { x: 57, y: 7 },
    { x: 58, y: 6 },
    { x: 59, y: 7 },
    { x: 68, y: 3 },
    { x: 69, y: 3 },
    { x: 70, y: 3 },
    { x: 87, y: 7 },
    { x: 88, y: 6 },
    { x: 89, y: 7 },
    { x: 99, y: 3 },
    { x: 100, y: 3 },
    { x: 101, y: 3 },
    { x: 119, y: 7 },
    { x: 120, y: 6 },
    { x: 121, y: 7 },
  ].map((c) => ({
    x: c.x * TILE_SIZE + 8,
    y: c.y * TILE_SIZE + 4,
    w: 16,
    h: 22,
    collected: false,
  }));

  // Curral: touros avançam quando o herói chega perto; vacas andam até ele e atiram garrafas
  const enemies = [
    { type: "koopa", col: 21 },
    { type: "ketchup", col: 15 },
    { type: "koopa", col: 34 },
    { type: "koopa", col: 45 },
    { type: "koopa", col: 49 },
    { type: "mustard", col: 63 },
    { type: "koopa", col: 72 },
    { type: "koopa", col: 78 },
    { type: "koopa", col: 84 },
    { type: "koopa", col: 97 },
    { type: "koopa", col: 103 },
    { type: "koopa", col: 124 },
    { type: "koopa", col: 127 },
    { type: "cow", col: 30 },
    { type: "cow", col: 56 },
    { type: "cow", col: 90 },
    { type: "cow", col: 112 },
    { type: "cow", col: 136 },
  ].map((e) => {
    const en = createEnemy(e.type, e.col * TILE_SIZE);
    if (e.type === "koopa") en.rush = true;   // touro avança ao ver o herói
    return en;
  });

  return {
    id: stageId,
    name: "Curral das Vacas",
    theme: "corral",
    finishStyle: "burger",     // final: lanchonete Big Hot com um hambúrguer no topo
    arrivesByPipe: true,
    startPipeCol: 3,
    cols,
    width: cols * TILE_SIZE,
    grid,
    coins,
    enemies,
    flagCol: 141,
    castleCol: 146,
    timeLimit: 125,
    isBossStage: false,
  };
});
