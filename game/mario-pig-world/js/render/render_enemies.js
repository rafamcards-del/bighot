// =====================================================================
// RENDERIZAÇÃO DE INIMIGOS, PERIGOS E CHEFÕES
// =====================================================================

// --- Inimigo 1: Chama com Pernas ---
function drawFlameEnemy(en, step) {
  const x = en.x;
  const y = en.y;

  const flicker = Math.sin(game.globalTime * 16 + x) * 2.5;

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x + (step ? 6 : 9), y + 22, 5, 8);
  ctx.fillRect(x + (step ? 17 : 14), y + 22, 5, 8);
  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(x + (step ? 4 : 8), y + 27, 7, 3);
  ctx.fillRect(x + (step ? 16 : 13), y + 27, 7, 3);

  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 23);
  ctx.quadraticCurveTo(x + 1, y + 10, x + 9, y + 5 + flicker * 0.5);
  ctx.lineTo(x + 14, y - 2 + flicker);
  ctx.lineTo(x + 19, y + 6 - flicker * 0.5);
  ctx.quadraticCurveTo(x + 27, y + 10, x + 25, y + 23);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#f97316";
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 22);
  ctx.quadraticCurveTo(x + 6, y + 12, x + 14, y + 4 + flicker * 0.6);
  ctx.quadraticCurveTo(x + 22, y + 12, x + 22, y + 22);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(x + 14, y + 18, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x + 8, y + 12, 4, 5);
  ctx.fillRect(x + 16, y + 12, 4, 5);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x + 9, y + 14, 2, 3);
  ctx.fillRect(x + 17, y + 14, 2, 3);
  ctx.fillRect(x + 7, y + 10, 5, 2);
  ctx.fillRect(x + 16, y + 10, 5, 2);
}

// --- Inimigo 2: Koopa (Tartaruga) ---
function drawKoopaEnemy(en, step) {
  const x = en.x;
  const y = en.y;

  if (en.state === "shell" || en.state === "shell_slide") {
    drawHamburgerShell(x, y);
  } else {
    drawBullWalk(x, y, en.vx > 0, step);
  }
}

// --- Inimigos básicos das fases normais: frascos de ketchup e mostarda ---
const BOTTLE_COLORS = {
  ketchup: { main: "#dc2626", light: "#f87171", dark: "#991b1b", cap: "#7f1d1d", label: "#fef3c7", face: "#7f1d1d" },
  mustard: { main: "#facc15", light: "#fef08a", dark: "#a16207", cap: "#78350f", label: "#fff7ed", face: "#78350f" },
};

function drawBottleEnemy(en, step) {
  const x = en.x;
  const y = en.y;
  const c = BOTTLE_COLORS[en.type];

  if (en.state === "squashed") {
    ctx.fillStyle = c.dark;
    ctx.fillRect(x + 2, y + 21, 24, 8);
    ctx.fillStyle = c.main;
    ctx.fillRect(x + 5, y + 23, 18, 5);
    ctx.fillStyle = c.light;
    ctx.fillRect(x + 9, y + 19, 4, 3);
    ctx.fillRect(x + 17, y + 17, 3, 3);
    return;
  }

  // Pés alternados: dão a impressão de que o frasco anda
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(x + (step ? 6 : 9), y + 28, 4, 2);
  ctx.fillRect(x + (step ? 18 : 15), y + 28, 4, 2);

  // Tampa, gargalo e ombros (formato de garrafa)
  ctx.fillStyle = c.cap;
  ctx.fillRect(x + 11, y, 6, 5);
  ctx.fillStyle = c.dark;
  ctx.fillRect(x + 12, y + 5, 4, 4);
  ctx.fillRect(x + 8, y + 9, 12, 3);

  // Corpo
  ctx.fillStyle = c.main;
  ctx.fillRect(x + 6, y + 12, 16, 16);
  ctx.fillStyle = c.light;
  ctx.fillRect(x + 8, y + 13, 2, 11);

  // Rótulo com "carinha" brava
  ctx.fillStyle = c.label;
  ctx.fillRect(x + 8, y + 16, 12, 8);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x + 9, y + 18, 3, 3);
  ctx.fillRect(x + 16, y + 18, 3, 3);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x + 10, y + 19, 2, 2);
  ctx.fillRect(x + 17, y + 19, 2, 2);
  ctx.fillStyle = c.face;
  ctx.fillRect(x + 8, y + 16, 5, 1);
  ctx.fillRect(x + 15, y + 16, 5, 1);
  ctx.fillRect(x + 12, y + 22, 4, 1);
}

// --- Casco do Koopa vira hambúrguer (mesmo efeito de chute) ---
function drawHamburgerShell(x, y) {
  ctx.fillStyle = "#f59e0b";           // pão de cima
  ctx.fillRect(x + 2, y + 1, 24, 7);
  ctx.fillRect(x + 4, y - 1, 20, 3);
  ctx.fillStyle = "#fef3c7";           // gergelim
  ctx.fillRect(x + 7, y + 2, 2, 1);
  ctx.fillRect(x + 13, y + 1, 2, 1);
  ctx.fillRect(x + 19, y + 3, 2, 1);
  ctx.fillStyle = "#65a30d";           // alface
  ctx.fillRect(x + 1, y + 8, 26, 3);
  ctx.fillStyle = "#ef4444";           // tomate
  ctx.fillRect(x + 3, y + 11, 22, 2);
  ctx.fillStyle = "#78350f";           // hambúrguer
  ctx.fillRect(x + 2, y + 13, 24, 5);
  ctx.fillStyle = "#b45309";           // pão de baixo
  ctx.fillRect(x + 2, y + 18, 24, 3);
  ctx.fillRect(x + 4, y + 21, 20, 2);
}

// --- Garfo do chefão (cabo, pescoço e três dentes) ---
function drawChefFork(bx, by, dx, dy) {
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const tx = bx + dx * 0.7;
  const ty = by + dy * 0.7;
  const ex = bx + dx;
  const ey = by + dy;

  ctx.lineCap = "round";
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(tx, ty);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(tx - px * 4, ty - py * 4);
  ctx.lineTo(tx + px * 4, ty + py * 4);
  ctx.stroke();
  for (const k of [-3, 0, 3]) {
    ctx.beginPath();
    ctx.moveTo(tx + px * k, ty + py * k);
    ctx.lineTo(ex + px * k, ey + py * k);
    ctx.stroke();
  }
  ctx.lineCap = "butt";
}

// --- Chefão final: O Boi-Cozinheiro (chapéu, jaleco branco e garfo) ---
function drawBullFinalBoss(b, x, y, enraged, flicker, step) {
  const fl = b.facing < 0 ? -1 : 1;
  const a = b.attack;
  const charging = a && a.kind === "charge" && a.phase === "windup";
  const coat = "#f8fafc";
  const coatShade = "#cbd5e1";
  const hide = enraged ? "#9f1239" : "#7c2d12";
  const hideLight = enraged ? "#be123c" : "#a16207";
  const dark = "#1c1917";
  const hx = fl < 0 ? x : x + 30;                 // borda esquerda da cabeça
  const headDrop = charging ? 4 : 0;              // abaixa a cabeça antes da chifrada
  const cy = y + headDrop;

  if (enraged) {
    ctx.fillStyle = "rgba(249, 115, 22, 0.35)";
    ctx.beginPath();
    ctx.arc(x + 29, y + 34, 34 + flicker * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rabo
  ctx.strokeStyle = dark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  const tailX = fl < 0 ? x + 53 : x + 5;
  ctx.moveTo(tailX, y + 34);
  ctx.quadraticCurveTo(tailX + (fl < 0 ? 7 : -7), y + 46, tailX + (fl < 0 ? 2 : -2), y + 58);
  ctx.stroke();

  // Calça branca e cascos
  ctx.fillStyle = coatShade;
  ctx.fillRect(x + (step ? 12 : 16), y + 50, 8, 12);
  ctx.fillRect(x + (step ? 40 : 36), y + 50, 8, 12);
  ctx.fillStyle = dark;
  ctx.fillRect(x + (step ? 11 : 15), y + 61, 10, 3);
  ctx.fillRect(x + (step ? 39 : 35), y + 61, 10, 3);

  // Jaleco branco de cozinheiro
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 52);
  ctx.quadraticCurveTo(x + 2, y + 26, x + 20, y + 22);
  ctx.lineTo(x + 40, y + 22);
  ctx.quadraticCurveTo(x + 56, y + 26, x + 52, y + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = coatShade;
  ctx.fillRect(x + 6, y + 46, 46, 6);
  ctx.fillStyle = dark;                            // botões do jaleco
  ctx.fillRect(x + 28, y + 30, 3, 3);
  ctx.fillRect(x + 28, y + 38, 3, 3);
  if (enraged) {                                   // manchas de molho quando está furioso
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(x + 12, y + 34, 5, 3);
    ctx.fillRect(x + 40, y + 42, 6, 3);
  }

  // Cabeça de touro
  ctx.fillStyle = hide;
  ctx.fillRect(hx, cy + 12, 28, 26);
  ctx.fillStyle = hideLight;
  ctx.fillRect(hx + 3, cy + 14, 22, 8);

  // Chapéu de cozinheiro (bola branca + faixa)
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.ellipse(hx + 14, cy + 1, 11, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(hx + 5, cy + 6, 18, 6);
  ctx.fillStyle = coatShade;
  ctx.fillRect(hx + 5, cy + 10, 18, 2);

  // Chifres
  ctx.fillStyle = "#f5f5f4";
  ctx.beginPath();
  ctx.moveTo(hx + 2, cy + 16);
  ctx.lineTo(hx - 6, cy + 6);
  ctx.lineTo(hx + 8, cy + 14);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(hx + 20, cy + 14);
  ctx.lineTo(hx + 34, cy + 6);
  ctx.lineTo(hx + 26, cy + 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = dark;
  ctx.fillRect(hx - 7, cy + 4, 3, 3);
  ctx.fillRect(hx + 33, cy + 4, 3, 3);

  // Focinho com argola dourada
  const muzzleX = fl < 0 ? hx - 6 : hx + 22;
  ctx.fillStyle = "#d6a46b";
  ctx.fillRect(muzzleX, cy + 27, 12, 14);
  ctx.fillStyle = "#450a0a";
  ctx.fillRect(muzzleX + 3, cy + 31, 2, 3);
  ctx.fillRect(muzzleX + 7, cy + 31, 2, 3);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(muzzleX + 6, cy + 40, 3, 0, Math.PI * 2);
  ctx.stroke();

  // Olhos (mais bravos ao carregar a chifrada)
  const eyeRed = enraged || charging ? "#dc2626" : "#0f172a";
  ctx.fillStyle = enraged ? "#fef08a" : "#ffffff";
  ctx.fillRect(hx + 5, cy + 21, 6, 5);
  ctx.fillRect(hx + 16, cy + 21, 6, 5);
  ctx.fillStyle = eyeRed;
  ctx.fillRect(hx + 7 + fl, cy + 22, 3, 3);
  ctx.fillRect(hx + 18 + fl, cy + 22, 3, 3);
  ctx.fillStyle = dark;
  ctx.fillRect(hx + 4, cy + 19 + (charging ? 0 : 0), 8, 2);
  ctx.fillRect(hx + 15, cy + 19, 8, 2);

  // Garfo na mão da frente: levantado ao preparar, à frente no golpe, baixo em repouso
  const handX = fl < 0 ? x + 4 : x + 54;
  const handY = y + 40;
  let dx = fl * 22;
  let dy = 0;
  if (a && a.kind === "fork" && a.phase === "windup") {
    dx = fl * 8;
    dy = -24;
  } else if (a && a.kind === "fork" && a.phase === "swing") {
    dx = fl * 40;
    dy = 2;
  }
  drawChefFork(handX, handY, dx, dy);
  ctx.fillStyle = "#ffffff";                      // luva
  ctx.fillRect(handX - 3, handY - 3, 6, 6);

  // Vapor pelas narinas quando está furioso
  if (enraged) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.beginPath();
    ctx.arc(muzzleX + 2 - fl * 4, cy + 24 - flicker * 0.4, 3, 0, Math.PI * 2);
    ctx.arc(muzzleX + 8 + fl * 2, cy + 20 - flicker * 0.6, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --- Desenha todos os inimigos comuns da fase ---
// --- Inimigo voador: Frango com asas (o Paratroopa das fases) ---
// Sem asas, o mesmo frango anda pelo chão.
function drawFlyingChicken(en, step) {
  const x = en.x;
  const y = en.y;
  const fr = en.vx > 0;
  const hx = fr ? x + 14 : x + 2;
  const flap = en.wings ? (step ? -5 : 1) : 0;

  if (en.wings) {
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(fr ? x - 2 : x + 20, y + 9 + flap, 10, 8);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(fr ? x - 1 : x + 21, y + 10 + flap, 8, 6);
  }

  ctx.fillStyle = "#facc15";                 // pernas
  ctx.fillRect(x + 9, y + 24, 3, 6);
  ctx.fillRect(x + 16, y + 24 + (step ? 1 : 0), 3, 6);
  ctx.fillStyle = "#f8fafc";                 // corpo
  ctx.fillRect(x + 5, y + 11, 18, 14);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(x + 5, y + 20, 18, 5);
  ctx.fillStyle = "#f8fafc";                 // cabeça
  ctx.fillRect(hx, y + 3, 11, 11);
  ctx.fillStyle = "#dc2626";                 // crista
  ctx.fillRect(hx + 3, y + 0, 5, 4);
  ctx.fillStyle = "#f97316";                 // bico
  ctx.fillRect(fr ? hx + 10 : hx - 3, y + 7, 4, 3);
  ctx.fillStyle = "#0f172a";                 // olho
  ctx.fillRect(fr ? hx + 6 : hx + 3, y + 5, 2, 2);
}

// --- Esgoto: rato cinza com rabo rosa ---
function drawRat(en, step) {
  const x = en.x;
  const y = en.y;
  const fr = en.vx > 0;
  const cx = x + 12;
  const hx = cx + (fr ? 4 : -4);                // cabeça para o lado do movimento
  ctx.strokeStyle = "#f9a8d4";                  // rabo
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fr ? x + 6 : x + 18, y + 14);
  ctx.quadraticCurveTo(fr ? x - 2 : x + 26, y + 20, fr ? x + 2 : x + 22, y + 22);
  ctx.stroke();
  ctx.fillStyle = "#44403c";                    // pernas (bípede)
  ctx.fillRect(cx - 5, y + 16, 3, 6 + (step ? 0 : -1));
  ctx.fillRect(cx + 2, y + 16, 3, 6 + (step ? -1 : 0));
  ctx.fillStyle = "#78716c";                    // corpo em pé
  ctx.beginPath();
  ctx.ellipse(cx, y + 11, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#a8a29e";                    // barriga
  ctx.fillRect(cx - 2, y + 9, 4, 8);
  ctx.fillStyle = "#78716c";                    // braço
  ctx.fillRect(fr ? cx + 3 : cx - 6, y + 10, 3, 6);
  ctx.fillStyle = "#78716c";                    // cabeça
  ctx.beginPath();
  ctx.arc(hx, y + 5, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f9a8d4";                    // orelha
  ctx.beginPath();
  ctx.arc(hx - 2, y + 1, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#dc2626";                    // olho vermelho
  ctx.fillRect(fr ? hx + 1 : hx - 3, y + 4, 2, 2);
  ctx.fillStyle = "#f9a8d4";                    // focinho
  ctx.fillRect(fr ? hx + 3 : hx - 8, y + 4, 5, 4);
  ctx.fillStyle = "#be185d";                    // narina
  ctx.fillRect(fr ? hx + 7 : hx - 9, y + 4, 2, 2);
  if (en.chef) {                                // chapéu de cozinheiro
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(hx, y - 3, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(hx - 4, y + 0, 8, 3);
  }
}

// --- Esgoto: barata marrom, brilhante, com antenas ---
function drawRoach(en, step) {
  const x = en.x;
  const y = en.y;
  const fr = en.vx > 0;
  if (en.wings) {                              // asas translúcidas batendo
    const flap = step ? -3 : 1;
    ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
    ctx.beginPath();
    ctx.ellipse(x + 8, y + 3 + flap, 7, 4, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + 18, y + 3 + flap, 7, 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  const hx = fr ? x + 20 : x + 0;
  ctx.strokeStyle = "#451a03";                  // antenas
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(hx + 3, y + 8);
  ctx.lineTo(hx - (fr ? 0 : -6) + (fr ? -2 : 4), y + 1 + (step ? 1 : 0));
  ctx.moveTo(hx + 6, y + 8);
  ctx.lineTo(hx + (fr ? 10 : -4), y + 2 + (step ? 0 : 1));
  ctx.stroke();
  ctx.fillStyle = "#7c2d12";                    // corpo oval
  ctx.beginPath();
  ctx.ellipse(x + 13, y + 13, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#a16207";                    // brilho das costas
  ctx.fillRect(x + 6, y + 9, 12, 2);
  ctx.fillStyle = "#451a03";                    // patas
  ctx.fillRect(x + 4, y + 19 + (step ? 1 : 0), 2, 3);
  ctx.fillRect(x + 12, y + 19 + (step ? 0 : 1), 2, 3);
  ctx.fillRect(x + 19, y + 19 + (step ? 1 : 0), 2, 3);
  ctx.fillStyle = "#fde047";                    // olho
  ctx.fillRect(fr ? x + 22 : x + 2, y + 10, 2, 2);
}

// Desenha o inimigo no sistema de coordenadas local (0,0) e escalado
function drawScaled(en, s, fn, step) {
  ctx.save();
  ctx.translate(en.x, en.y);
  ctx.scale(s, s);
  fn({ ...en, x: 0, y: 0 }, step);
  ctx.restore();
}

// Pote de sorvete: tigela com olhos nela e 3 bolas em cima (marrom, branca, rosa)
function drawSundaeEnemy(en, step) {
  const x = en.x;
  const y = en.y;
  if (en.state === "squashed") {
    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(x + 2, y + 24, 24, 8);
    ctx.fillStyle = "#78350f";
    ctx.fillRect(x + 4, y + 22, 20, 3);
    return;
  }
  ctx.fillStyle = "#64748b";                    // pernas
  ctx.fillRect(x + 8, y + 27, 3, 6 + (step ? 0 : -2));
  ctx.fillRect(x + 17, y + 27, 3, 6 + (step ? -2 : 0));
  ctx.fillStyle = "#1c1917";                    // pés
  ctx.fillRect(x + 7, y + 33, 5, 2);
  ctx.fillRect(x + 16, y + 33, 5, 2);
  ctx.fillStyle = "#e5e7eb";                    // tigela
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 16);
  ctx.lineTo(x + 25, y + 16);
  ctx.lineTo(x + 21, y + 29);
  ctx.lineTo(x + 7, y + 29);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#94a3b8";                    // borda da tigela
  ctx.fillRect(x + 2, y + 14, 24, 3);
  ctx.fillStyle = "#78350f";                    // bola marrom (esquerda)
  ctx.beginPath(); ctx.arc(x + 7, y + 11, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";                    // bola branca (meio, mais alta)
  ctx.beginPath(); ctx.arc(x + 14, y + 7, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f9a8d4";                    // bola rosa (direita)
  ctx.beginPath(); ctx.arc(x + 21, y + 11, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";                    // olhos na tigela
  ctx.fillRect(x + 9, y + 19, 4, 4);
  ctx.fillRect(x + 16, y + 19, 4, 4);
  ctx.fillStyle = "#0f172a";                    // pupilas
  ctx.fillRect(x + 10, y + 20, 2, 2);
  ctx.fillRect(x + 17, y + 20, 2, 2);
  ctx.fillStyle = "#be185d";                    // sorriso
  ctx.fillRect(x + 11, y + 25, 6, 1);
}

// Vaca bípede (desenho de 30x40; em jogo é escalado x1,5)
function drawCowEnemy(en, step) {
  const x = en.x;
  const y = en.y;
  const f = (en.facing || -1) > 0 ? 1 : -1;
  if (en.state === "squashed") {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(x + 2, y + 30, 26, 8);
    ctx.fillStyle = "#1c1917";
    ctx.fillRect(x + 6, y + 31, 5, 3);
    return;
  }
  ctx.fillStyle = "#f8fafc";                    // pernas
  ctx.fillRect(x + 9, y + 28, 4, 12 + (step ? 0 : -2));
  ctx.fillRect(x + 17, y + 28, 4, 12 + (step ? -2 : 0));
  ctx.fillStyle = "#1c1917";                    // cascos
  ctx.fillRect(x + 9, y + 38, 4, 2);
  ctx.fillRect(x + 17, y + 38, 4, 2);
  ctx.fillStyle = "#f8fafc";                    // corpo
  ctx.fillRect(x + 6, y + 14, 20, 16);
  ctx.fillStyle = "#1c1917";                    // manchas
  ctx.fillRect(x + 8, y + 16, 5, 4);
  ctx.fillRect(x + 18, y + 22, 5, 4);
  ctx.fillStyle = "#f9a8d4";                    // tetas
  ctx.fillRect(x + 12, y + 29, 8, 4);
  ctx.fillRect(x + 13, y + 33, 2, 2);
  ctx.fillRect(x + 17, y + 33, 2, 2);
  ctx.fillStyle = "#f8fafc";                    // braço
  ctx.fillRect(f > 0 ? x + 22 : x + 4, y + 17, 3, 9);
  const hx = f > 0 ? x + 18 : x + 2;            // cabeça do lado do movimento
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(hx, y + 2, 11, 13);
  ctx.fillStyle = "#fef3c7";                    // chifres
  ctx.fillRect(hx + 2, y, 2, 3);
  ctx.fillRect(hx + 7, y, 2, 3);
  ctx.fillStyle = "#fbcfe8";                    // focinho
  ctx.fillRect(f > 0 ? hx + 7 : hx, y + 9, 4, 5);
  ctx.fillStyle = "#0f172a";                    // olho
  ctx.fillRect(f > 0 ? hx + 6 : hx + 3, y + 5, 2, 2);
}

// Boi e vaca do submarino: da cintura para baixo têm nadadeira de peixe (desenho 44x36)
function drawSeaCreature(en, kind) {
  const x = en.x;
  const y = en.y;
  const f = en.vx < 0 ? -1 : 1;
  const body = "#f5f5f4";
  const spot = kind === "bull" ? "#78350f" : "#f9a8d4";
  if (en.state === "squashed") {
    ctx.fillStyle = body;
    ctx.fillRect(x + 4, y + 26, 36, 8);
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(x + 2, y + 30, 40, 4);
    return;
  }
  const rearX = f > 0 ? x + 6 : x + 38;        // traseira (onde fica a cauda)
  ctx.fillStyle = "#0ea5e9";                    // cauda de peixe
  ctx.beginPath();
  ctx.moveTo(rearX, y + 14);
  ctx.lineTo(rearX - 12 * f, y + 4);
  ctx.lineTo(rearX - 12 * f, y + 30);
  ctx.lineTo(rearX, y + 24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#38bdf8";                    // nadadeira de barriga
  ctx.beginPath();
  ctx.moveTo(x + 20, y + 24);
  ctx.lineTo(x + 28, y + 24);
  ctx.lineTo(x + 24, y + 36);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = body;                         // corpo
  ctx.beginPath(); ctx.ellipse(x + 22, y + 15, 15, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#1e293b";                // contorno para aparecer no leite
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = spot;                         // manchas
  ctx.beginPath(); ctx.arc(x + 16, y + 11, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 26, y + 18, 3, 0, Math.PI * 2); ctx.fill();
  const hx = f > 0 ? x + 28 : x + 2;            // cabeça
  ctx.fillStyle = body;
  ctx.fillRect(hx, y + 2, 14, 14);
  if (kind === "bull") {
    ctx.fillStyle = "#fef3c7";                  // chifres
    ctx.fillRect(hx + 3, y, 2, 4);
    ctx.fillRect(hx + 9, y, 2, 4);
  } else {
    ctx.fillStyle = "#f9a8d4";                  // orelhas
    ctx.fillRect(f > 0 ? hx - 2 : hx + 12, y + 4, 3, 4);
  }
  ctx.fillStyle = "#fbcfe8";                    // focinho
  ctx.fillRect(f > 0 ? hx + 10 : hx, y + 8, 4, 6);
  ctx.fillStyle = "#0f172a";                    // olho
  ctx.fillRect(f > 0 ? hx + 7 : hx + 4, y + 5, 2, 2);
}

function drawSeaBullEnemy(en) { drawSeaCreature(en, "bull"); }
function drawSeaCowEnemy(en) { drawSeaCreature(en, "cow"); }

// Rato e barata pisados: achatam-se em 0,12 s, com a base no chão
function drawSquashable(en, draw) {
  if (en.state !== "squashed") {
    draw();
    return;
  }
  const k = Math.min(1, (0.45 - (en.deadTimer || 0)) / 0.12);
  const cx = en.x + en.w / 2;
  const base = en.y + en.h;
  ctx.save();
  ctx.translate(cx, base);
  ctx.scale(1, 1 - 0.8 * k);
  ctx.translate(-cx, -base);
  draw();
  ctx.restore();
}

function drawEnemies() {
  for (const en of game.stage.enemies) {
    const step = Math.sin(en.animTimer) > 0;
    if (en.type === "flame") {
      drawFlameEnemy(en, step);
    } else if (en.type === "koopa") {
      // Casca de hambúrguer fica no tamanho original; o touro vivo fica em escala 1,5
      if (en.state === "shell" || en.state === "shell_slide") drawKoopaEnemy(en, step);
      else drawScaled(en, 1.5, drawKoopaEnemy, step);
    } else if (en.type === "seabull") {
      drawSeaBullEnemy(en);
    } else if (en.type === "seacow") {
      drawSeaCowEnemy(en);
    } else if (en.type === "sundae") {
      drawSundaeEnemy(en, step);
    } else if (en.type === "cow") {
      drawScaled(en, 1.5, drawCowEnemy, step);
    } else if (en.type === "ketchup" || en.type === "mustard") {
      drawBottleEnemy(en, step);
    } else if (en.type === "flying_chicken") {
      drawFlyingChicken(en, step);
    } else if (en.type === "rat") {
      drawSquashable(en, () => drawScaled(en, 2, drawRat, step));
    } else if (en.type === "roach") {
      drawSquashable(en, () => drawRoach(en, step));
    }
  }
}

// --- Chefão final 3: Coronel Frango (terno branco, gravata preta, óculos) ---
// Personagem fictício de frango de terno, inspirado no estilo da embalagem de fritura.
function drawChickenBoss(b, x, y, enraged, flicker, step) {
  const fl = b.facing < 0 ? -1 : 1;
  const hx = fl < 0 ? x + 14 : x + 18;          // cabeça
  const frame = enraged ? "#dc2626" : "#1f2937"; // armação dos óculos
  const legOff = step ? 3 : 0;

  if (enraged) {
    ctx.fillStyle = "rgba(239, 68, 68, 0.3)";
    ctx.beginPath();
    ctx.arc(x + 29, y + 34, 34 + flicker * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pernas e pés
  ctx.fillStyle = "#facc15";
  ctx.fillRect(x + 19 + legOff, y + 52, 5, 10);
  ctx.fillRect(x + 34 - legOff, y + 52, 5, 10);
  ctx.fillStyle = "#f97316";
  ctx.fillRect(x + 16 + legOff, y + 61, 9, 3);
  ctx.fillRect(x + 31 - legOff, y + 61, 9, 3);

  // Terno branco
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + 12, y + 26, 34, 28);
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(x + 12, y + 26, 4, 28);
  ctx.fillRect(x + 42, y + 26, 4, 28);
  // Gravata preta
  ctx.fillStyle = "#111827";
  ctx.fillRect(x + 27, y + 32, 4, 14);
  ctx.fillRect(x + 25, y + 30, 8, 4);
  // Asas com braços de terno
  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(x + 6, y + 32 + (step ? -2 : 0), 8, 16);
  ctx.fillRect(x + 44, y + 32 + (step ? 0 : -2), 8, 16);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(x + 6, y + 46, 8, 2);
  ctx.fillRect(x + 44, y + 46, 8, 2);

  // Cabeça de frango branca com cabelo branco penteado para trás
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(hx, y + 8, 26, 22);
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(hx + 2, y + 8, 22, 4);
  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(hx + 6, y + 2, 14, 6);
  ctx.fillStyle = "#dc2626";                    // crista
  ctx.fillRect(hx + 9, y - 1, 6, 4);
  ctx.fillRect(hx + 4, y + 28, 4, 4);          // papo
  ctx.fillStyle = "#f97316";                   // bico
  ctx.fillRect(fl < 0 ? hx - 5 : hx + 26, y + 17, 5, 4);
  ctx.fillStyle = "#e2e8f0";                   // cavanhaque branco
  ctx.fillRect(hx + 10, y + 26, 6, 4);

  // Óculos redondos
  ctx.strokeStyle = frame;
  ctx.lineWidth = 2;
  ctx.strokeRect(hx + 3, y + 13, 8, 7);
  ctx.strokeRect(hx + 15, y + 13, 8, 7);
  ctx.fillStyle = enraged ? "#fecaca" : "#ffffff";
  ctx.fillRect(hx + 5, y + 15, 4, 3);
  ctx.fillRect(hx + 17, y + 15, 4, 3);
  ctx.fillStyle = enraged ? "#dc2626" : "#0f172a";
  ctx.fillRect(hx + 6 + fl, y + 15, 2, 2);
  ctx.fillRect(hx + 18 + fl, y + 15, 2, 2);

  if (enraged) {                              // manchas de molho quando está furioso
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(x + 16, y + 38, 5, 3);
    ctx.fillRect(x + 36, y + 44, 6, 3);
  }
}

// Ovo de frango: branco com sombra embaixo
function drawEgg(bf) {
  const cx = bf.x + bf.w / 2;
  const cy = bf.y + bf.h / 2;
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 1, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fffbeb";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

// --- Inimigo 3: Cachorro-Quente Gigante do Cano ---
function drawPipeHotdogs() {
  for (const ph of game.pipeHotdogs) {
    if (ph.state === "dead" || ph.y >= ph.baseY) continue;

    ctx.save();
    ctx.beginPath();
    ctx.rect(ph.x - 10, ph.topY - 16, ph.w + 20, ph.baseY - (ph.topY - 16));
    ctx.clip();

    const x = ph.x;
    const y = ph.y;
    const wobble = Math.sin(ph.animTimer) * 1.5;

    ctx.fillStyle = "#b45309";
    ctx.fillRect(x + 2, y + 6, 32, 42);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(x + 4, y + 5, 28, 41);
    ctx.fillStyle = "#fcd34d";
    ctx.fillRect(x + 6, y + 6, 6, 38);

    ctx.fillStyle = "#991b1b";
    ctx.fillRect(x + 10, y + wobble * 0.5, 16, 46);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 12, y + 1 + wobble * 0.5, 11, 44);

    ctx.fillStyle = "#fde047";
    for (let my = 0; my < 5; my++) {
      ctx.fillRect(x + 14 + (my % 2 === 0 ? 0 : 4), y + 18 + my * 5, 4, 3);
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 11, y + 6, 5, 6);
    ctx.fillRect(x + 20, y + 6, 5, 6);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 13, y + 8, 2, 3);
    ctx.fillRect(x + 21, y + 8, 2, 3);
    ctx.fillRect(x + 10, y + 4, 6, 2);
    ctx.fillRect(x + 20, y + 4, 6, 2);

    ctx.restore();
  }
}

// --- Inimigo 4: Cachorro-Quente Gigante Voador (estilo Banzai Bill) ---
function drawFlyingHotdogs() {
  for (const fh of game.flyingHotdogs) {
    const x = fh.x;
    const y = fh.y;

    ctx.save();
    ctx.fillStyle = "#991b1b";
    ctx.beginPath();
    ctx.roundRect(x, y + 7, fh.w, 30, 14);
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 9, fh.w - 4, 24, 12);
    ctx.fill();

    ctx.fillStyle = "#f87171";
    ctx.fillRect(x + 8, y + 11, 14, 4);

    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.roundRect(x + 20, y + 2, fh.w - 28, 40, 12);
    ctx.fill();

    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.roundRect(x + 22, y + 4, fh.w - 32, 34, 10);
    ctx.fill();

    ctx.fillStyle = "#fde68a";
    ctx.fillRect(x + 28, y + 6, fh.w - 44, 5);

    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 22, y + 17, fh.w - 30, 11);
    ctx.fillStyle = "#fde047";
    for (let mx = 0; mx < 8; mx++) {
      ctx.fillRect(x + 28 + mx * 7, y + (mx % 2 === 0 ? 19 : 22), 6, 3);
    }

    // Olho e sobrancelha
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 12, y + 8, 16, 13);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 13, y + 12, 6, 7);
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 11);
    ctx.lineTo(x + 29, y + 5);
    ctx.lineTo(x + 29, y + 9);
    ctx.lineTo(x + 10, y + 14);
    ctx.closePath();
    ctx.fill();

    // Boca dentada
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 24);
    ctx.lineTo(x + 34, y + 24);
    ctx.lineTo(x + 30, y + 36);
    ctx.lineTo(x + 10, y + 36);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 9, y + 25, 5, 4);
    ctx.fillRect(x + 16, y + 25, 5, 4);
    ctx.fillRect(x + 23, y + 25, 5, 4);
    ctx.fillRect(x + 12, y + 32, 5, 3);
    ctx.fillRect(x + 19, y + 32, 5, 3);

    ctx.restore();
  }
}

function drawFlyingHotdogWarning() {
  if (
    !game.stage ||
    !game.stage.hasFlyingHotdogs ||
    game.flyingHotdogWarnTimer <= 0
  )
    return;
  if (Math.floor(game.globalTime * 16) % 2 !== 0) return;

  const warnY = 12 * TILE_SIZE - 54;
  ctx.save();
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(VIEW_WIDTH - 46, warnY - 16, 36, 32);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 2;
  ctx.strokeRect(VIEW_WIDTH - 46, warnY - 16, 36, 32);
  ctx.fillStyle = "#fef08a";
  ctx.font = 'bold 16px "Press Start 2P", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("!", VIEW_WIDTH - 28, warnY + 1);
  ctx.restore();
}

// --- Chefões (Rei Brasa e Imperador Porcão) ---
function drawBoss() {
  const b = game.boss;
  if (!b) return;

  if (b.hurtTimer > 0 && Math.floor(b.hurtTimer * 24) % 2 === 0) {
    return;
  }

  const s = b.scale || 1;
  const x = s === 1 ? b.x : 0;                 // com escala, desenha na origem transformada
  const y = s === 1 ? b.y : 0;
  const enraged = b.hp <= b.enrageThreshold;
  const flicker = Math.sin(game.globalTime * 18) * 4;
  const step = Math.sin(b.animTimer) > 0;

  ctx.save();
  if (s !== 1) {
    ctx.translate(b.x, b.y);
    ctx.scale(s, s);
  }
  if (b.state === "defeated") {
    ctx.globalAlpha = Math.max(0.25, game.stateTimer / 2.6);
  }

  if (b.look === "bull") {
    drawBullFinalBoss(b, x, y, enraged, flicker, step);
  } else if (b.look === "bacteria") {
    drawBacteriaBoss(b, x, y, enraged, flicker, step);
  } else if (b.look === "chicken") {
    drawChickenBoss(b, x, y, enraged, flicker, step);
  } else {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + (step ? 10 : 15), y + 48, 12, 16);
    ctx.fillRect(x + (step ? 36 : 31), y + 48, 12, 16);

    ctx.fillStyle = enraged ? "#b91c1c" : "#dc2626";
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 52);
    ctx.quadraticCurveTo(x - 2, y + 22, x + 16, y + 10 + flicker * 0.5);
    ctx.lineTo(x + 29, y - 6 + flicker);
    ctx.lineTo(x + 42, y + 10 - flicker * 0.5);
    ctx.quadraticCurveTo(x + 60, y + 22, x + 54, y + 52);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = enraged ? "#fb923c" : "#f97316";
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 50);
    ctx.quadraticCurveTo(x + 10, y + 26, x + 29, y + 8 + flicker * 0.6);
    ctx.quadraticCurveTo(x + 48, y + 26, x + 46, y + 50);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(x + 29, y + 38, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 14);
    ctx.lineTo(x + 15, y + 2);
    ctx.lineTo(x + 22, y + 8);
    ctx.lineTo(x + 29, y - 2);
    ctx.lineTo(x + 36, y + 8);
    ctx.lineTo(x + 43, y + 2);
    ctx.lineTo(x + 43, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 27, y + 7, 4, 4);

    const eyeShift = b.facing < 0 ? -3 : 3;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 16 + eyeShift, y + 22, 9, 9);
    ctx.fillRect(x + 33 + eyeShift, y + 22, 9, 9);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 19 + eyeShift + b.facing, y + 25, 4, 5);
    ctx.fillRect(x + 36 + eyeShift + b.facing, y + 25, 4, 5);

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 14 + eyeShift, y + 19, 12, 4);
    ctx.fillRect(x + 32 + eyeShift, y + 19, 12, 4);

    ctx.fillStyle = "#450a0a";
    ctx.fillRect(x + 20 + eyeShift, y + 37, 18, 7);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(x + 23 + eyeShift, y + 37, 3, 3);
    ctx.fillRect(x + 32 + eyeShift, y + 37, 3, 3);
  }

  ctx.restore();
}

// Touro andando de lado: 4 patas visíveis, focinho grande e um olho (vista de perfil)
function drawBullWalk(x, y, facingRight, step) {
  const hx = facingRight ? x + 13 : x + 6;      // cabeça do lado do movimento
  const mx = facingRight ? hx + 8 : hx - 4;     // focinho grande
  ctx.fillStyle = "#78350f";                    // rabo
  ctx.fillRect(facingRight ? x + 2 : x + 24, y + 14, 2, 8);
  ctx.fillStyle = "#451a03";                    // patas do lado distante (mais escuras)
  ctx.fillRect(x + (step ? 7 : 10), y + 24, 4, 12);
  ctx.fillRect(x + (step ? 19 : 16), y + 24, 4, 12);
  ctx.fillStyle = "#92400e";                    // corpo
  ctx.fillRect(x + 4, y + 12, 20, 14);
  ctx.fillStyle = "#b45309";                    // lombo
  ctx.fillRect(x + 6, y + 10, 16, 4);
  ctx.fillStyle = "#78350f";                    // mancha
  ctx.fillRect(x + 9, y + 16, 4, 4);
  ctx.fillStyle = "#92400e";                    // patas do lado próximo
  ctx.fillRect(x + (step ? 5 : 8), y + 24, 4, 12);
  ctx.fillRect(x + (step ? 17 : 14), y + 24, 4, 12);
  ctx.fillStyle = "#1c1917";                    // cascos das 4 patas
  ctx.fillRect(x + (step ? 5 : 8), y + 35, 4, 3);
  ctx.fillRect(x + (step ? 17 : 14), y + 35, 4, 3);
  ctx.fillRect(x + (step ? 7 : 10), y + 35, 4, 3);
  ctx.fillRect(x + (step ? 19 : 16), y + 35, 4, 3);
  ctx.fillStyle = "#92400e";                    // cabeça
  ctx.fillRect(hx, y + 6, 10, 12);
  ctx.fillStyle = "#f5f5f4";                    // chifres
  ctx.fillRect(hx + 2, y + 1, 2, 6);
  ctx.fillRect(hx + 6, y + 1, 2, 6);
  ctx.fillStyle = "#fde68a";                    // focinho grande
  ctx.fillRect(mx, y + 10, 6, 7);
  ctx.fillStyle = "#451a03";                    // narina
  ctx.fillRect(facingRight ? mx + 4 : mx + 1, y + 12, 2, 2);
  ctx.fillStyle = "#0f172a";                    // olho (perfil)
  ctx.fillRect(facingRight ? hx + 6 : hx + 2, y + 8, 2, 2);
}

// Vilão: bactéria verde com flagelos (bolas dela deixam o herói lento)
function drawBacteriaBoss(b, x, y, enraged, flicker, step) {
  // flagelos ondulando embaixo
  ctx.strokeStyle = "#166534";
  ctx.lineWidth = 2;
  for (let k = 0; k < 4; k++) {
    const bx = x + 14 + k * 9;
    const wave = Math.sin(game.globalTime * 8 + k) * 4;
    ctx.beginPath();
    ctx.moveTo(bx, y + 52);
    ctx.quadraticCurveTo(bx + wave, y + 60, bx - wave, y + 66);
    ctx.stroke();
  }
  // cílios em cima
  ctx.strokeStyle = "#15803d";
  for (let k = 0; k < 6; k++) {
    const cx2 = x + 12 + k * 7;
    ctx.beginPath();
    ctx.moveTo(cx2, y + 12);
    ctx.lineTo(cx2 + (step ? 2 : -2), y + 5);
    ctx.stroke();
  }
  // corpo (membrana)
  ctx.fillStyle = enraged ? "#4ade80" : "#22c55e";
  ctx.beginPath();
  ctx.ellipse(x + 29, y + 34, 24, 21, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#14532d";
  ctx.lineWidth = 3;
  ctx.stroke();
  // organelas
  ctx.fillStyle = "#86efac";
  ctx.beginPath(); ctx.arc(x + 18, y + 28, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 40, y + 40, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 27, y + 44, 2.5, 0, Math.PI * 2); ctx.fill();
  // rosto zangado
  const eyeShift = b.facing < 0 ? -2 : 2;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x + 16 + eyeShift, y + 22, 8, 8);
  ctx.fillRect(x + 33 + eyeShift, y + 22, 8, 8);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(x + 19 + eyeShift + b.facing, y + 25, 3, 4);
  ctx.fillRect(x + 36 + eyeShift + b.facing, y + 25, 3, 4);
  ctx.fillStyle = "#14532d";
  ctx.fillRect(x + 14 + eyeShift, y + 17, 10, 3);
  ctx.fillRect(x + 34 + eyeShift, y + 17, 10, 3);
  ctx.fillStyle = "#14532d";
  ctx.fillRect(x + 23, y + 39, 12, 3);
}

function drawBossFireballs() {
  for (const bf of game.bossFireballs) {
    if (bf.egg) {
      drawEgg(bf);
      continue;
    }
    const cx = bf.x + bf.w / 2;
    const cy = bf.y + bf.h / 2;
    if (bf.milk) {                              // garrafa de leite (reta ou arremessada)
      ctx.save();
      ctx.translate(cx, cy);
      if (bf.lob) ctx.rotate(Math.atan2(bf.vy, bf.vx));
      else ctx.rotate(-Math.PI / 2);            // reta: em pé, gargalo para cima
      ctx.fillStyle = "#f8fafc";                // corpo da garrafa
      ctx.fillRect(-7, -4, 12, 8);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1;
      ctx.strokeRect(-7, -4, 12, 8);
      ctx.fillStyle = "#e0f2fe";                // leite dentro
      ctx.fillRect(-5, -2, 8, 4);
      ctx.fillStyle = "#f8fafc";                // gargalo
      ctx.fillRect(5, -2, 4, 4);
      ctx.fillStyle = "#2563eb";                // tampa azul
      ctx.fillRect(9, -2.5, 2, 5);
      ctx.restore();
      continue;
    }
    if (bf.sauce) {                             // molho verde
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#86efac";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 7, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.fillStyle = "#b91c1c";
    ctx.beginPath();
    ctx.ellipse(cx, cy, 11, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fb923c";
    ctx.beginPath();
    ctx.ellipse(cx, cy, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(cx + Math.sign(bf.vx) * 2, cy, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawBossHUD() {
  const b = game.boss;
  if (!b || !game.arenaLocked) return;

  const barW = 280;
  const barH = 16;
  const barX = (VIEW_WIDTH - barW) / 2;
  const barY = 58;

  ctx.font = 'bold 11px "Press Start 2P", monospace';
  ctx.textAlign = "center";
  ctx.fillStyle = "#000000";
  ctx.fillText("👑 " + b.name, VIEW_WIDTH / 2 + 1, barY - 7);
  ctx.fillStyle = b.hp <= b.enrageThreshold ? "#f87171" : "#fde047";
  ctx.fillText("👑 " + b.name, VIEW_WIDTH / 2, barY - 8);

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(barX - 3, barY - 3, barW + 6, barH + 6);
  ctx.strokeStyle = "#facc15";
  ctx.lineWidth = 2;
  ctx.strokeRect(barX - 3, barY - 3, barW + 6, barH + 6);

  const ratio = Math.max(0, b.hp / b.maxHp);
  ctx.fillStyle = ratio > 0.5 ? "#ef4444" : "#f97316";
  ctx.fillRect(barX, barY, barW * ratio, barH);
  ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
  ctx.fillRect(barX, barY, barW * ratio, 5);
}
