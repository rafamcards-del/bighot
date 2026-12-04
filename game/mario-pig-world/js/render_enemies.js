// =====================================================================
// RENDERIZAÇÃO DE INIMIGOS, PERIGOS E CHEFÕES
// =====================================================================

// --- Inimigo 1: Chama com Pernas ---
function drawFlameEnemy(en, step) {
  const x = en.x;
  const y = en.y;

  if (en.state === "squashed") {
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(x + 2, y + 20, 24, 10);
    ctx.fillStyle = "#f97316";
    ctx.fillRect(x + 5, y + 22, 18, 6);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(x + 9, y + 13, 4, 4);
    ctx.fillRect(x + 16, y + 10, 3, 3);
    return;
  }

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
    ctx.fillStyle = "#15803d";
    ctx.fillRect(x + 2, y + 4, 24, 18);
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(x + 5, y + 7, 18, 10);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(x + 2, y + 19, 24, 4);
  } else {
    const facingRight = en.vx > 0;
    ctx.fillStyle = "#fde047";
    ctx.fillRect(facingRight ? x + 16 : x + 2, y + 2, 11, 13);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(facingRight ? x + 22 : x + 4, y + 5, 3, 4);

    ctx.fillStyle = "#15803d";
    ctx.fillRect(x + 4, y + 12, 20, 18);
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(x + 7, y + 15, 14, 11);

    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(x + (step ? 5 : 9), y + 30, 7, 8);
    ctx.fillRect(x + (step ? 16 : 12), y + 30, 7, 8);
  }
}

// --- Desenha todos os inimigos comuns da fase ---
function drawEnemies() {
  for (const en of game.stage.enemies) {
    const step = Math.sin(en.animTimer) > 0;
    if (en.type === "flame") {
      drawFlameEnemy(en, step);
    } else if (en.type === "koopa") {
      drawKoopaEnemy(en, step);
    }
  }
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

  const x = b.x;
  const y = b.y;
  const enraged = b.hp <= b.enrageThreshold;
  const flicker = Math.sin(game.globalTime * 18) * 4;
  const step = Math.sin(b.animTimer) > 0;

  ctx.save();
  if (b.state === "defeated") {
    ctx.globalAlpha = Math.max(0.25, game.stateTimer / 2.6);
  }

  if (b.isFinalBoss) {
    const skinMain = enraged ? "#f43f5e" : "#f472b6";
    const skinLight = enraged ? "#fda4af" : "#fbcfe8";
    const snoutColor = enraged ? "#be123c" : "#ec4899";
    const eyeShift = b.facing < 0 ? -4 : 4;

    if (enraged) {
      ctx.fillStyle = "rgba(249, 115, 22, 0.35)";
      ctx.beginPath();
      ctx.arc(x + 29, y + 34, 34 + flicker * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = snoutColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const tailX = b.facing < 0 ? x + 56 : x + 2;
    ctx.arc(tailX, y + 40, 5, 0, Math.PI * 1.6);
    ctx.stroke();

    ctx.fillStyle = skinMain;
    ctx.fillRect(x + (step ? 9 : 14), y + 48, 13, 10);
    ctx.fillRect(x + (step ? 36 : 31), y + 48, 13, 10);
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(x + (step ? 8 : 13), y + 57, 15, 7);
    ctx.fillRect(x + (step ? 35 : 30), y + 57, 15, 7);

    ctx.fillStyle = skinMain;
    ctx.fillRect(x + 6, y + 14, 46, 38);
    ctx.fillStyle = skinLight;
    ctx.fillRect(x + 12, y + 18, 34, 16);

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 6, y + 36, 46, 14);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(x + 12, y + 40, 5, 5);
    ctx.fillRect(x + 27, y + 40, 5, 5);
    ctx.fillRect(x + 41, y + 40, 5, 5);

    ctx.fillStyle = snoutColor;
    ctx.fillRect(x + 3, y + 8, 10, 12);
    ctx.fillRect(x + 45, y + 8, 10, 12);
    ctx.fillStyle = skinLight;
    ctx.fillRect(x + 5, y + 11, 6, 6);
    ctx.fillRect(x + 47, y + 11, 6, 6);

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 14);
    ctx.lineTo(x + 15, y + 2);
    ctx.lineTo(x + 22, y + 8);
    ctx.lineTo(x + 29, y - 3);
    ctx.lineTo(x + 36, y + 8);
    ctx.lineTo(x + 43, y + 2);
    ctx.lineTo(x + 43, y + 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x + 27, y + 6, 4, 5);

    ctx.fillStyle = enraged ? "#fef08a" : "#ffffff";
    ctx.fillRect(x + 15 + eyeShift, y + 18, 9, 8);
    ctx.fillRect(x + 34 + eyeShift, y + 18, 9, 8);
    ctx.fillStyle = enraged ? "#dc2626" : "#0f172a";
    ctx.fillRect(x + 18 + eyeShift + b.facing, y + 20, 4, 5);
    ctx.fillRect(x + 37 + eyeShift + b.facing, y + 20, 4, 5);

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x + 13 + eyeShift, y + 15, 12, 4);
    ctx.fillRect(x + 33 + eyeShift, y + 15, 12, 4);

    const snoutX = x + 17 + eyeShift * 1.3;
    ctx.fillStyle = snoutColor;
    ctx.fillRect(snoutX, y + 26, 24, 13);
    ctx.fillStyle = "#500724";
    ctx.fillRect(snoutX + 5, y + 29, 4, 6);
    ctx.fillRect(snoutX + 15, y + 29, 4, 6);

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(snoutX + 2, y + 39);
    ctx.lineTo(snoutX + 5, y + 32);
    ctx.lineTo(snoutX + 8, y + 39);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(snoutX + 16, y + 39);
    ctx.lineTo(snoutX + 19, y + 32);
    ctx.lineTo(snoutX + 22, y + 39);
    ctx.fill();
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

function drawBossFireballs() {
  for (const bf of game.bossFireballs) {
    const cx = bf.x + bf.w / 2;
    const cy = bf.y + bf.h / 2;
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
