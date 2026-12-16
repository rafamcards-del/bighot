// =====================================================================
// RENDERIZAÇÃO DO HERÓI (PORQUINHO)
// =====================================================================

function drawHeroSprite(targetCtx, footX, footY, scale = 1, opts = {}) {
  const {
    facing = 1,
    isBig = false,
    isFire = false,
    crouching = false,
    running = false,
    jumping = false,
    animPhase = 0,
  } = opts;

  // Com a espátula de fogo: macacão branco, boné e camisa pretos
  const hatMain = isFire ? "#0f172a" : "#dc2626";
  const hatDark = isFire ? "#020617" : "#991b1b";
  const shirtMain = isFire ? "#0f172a" : "#dc2626";
  const overallsMain = isFire ? "#f8fafc" : "#0f172a";
  const overallsStrap = isFire ? "#e2e8f0" : "#1e293b";
  const pigSkin = "#fda4af";
  const pigSnout = "#f472b6";
  const pigDark = "#831843";
  const mustacheColor = "#29170a";
  const bootColor = "#78350f";

  const isCrouched = isBig && crouching;
  const swing = !isCrouched && running ? Math.sin(animPhase * 1.6) * 4 : 0;
  const totalH = isCrouched ? 28 : isBig ? 46 : 30;
  const headH = isCrouched ? 15 : isBig ? 18 : 14;
  const torsoH = isCrouched ? 9 : isBig ? 17 : 10;
  const legH = totalH - headH - torsoH;

  targetCtx.save();
  targetCtx.translate(footX, footY);
  targetCtx.scale(facing * scale, scale);

  // Pernas e botas
  if (isCrouched) {
    targetCtx.fillStyle = overallsMain;
    targetCtx.fillRect(-10, -legH - 2, 20, legH);
    targetCtx.fillStyle = bootColor;
    targetCtx.fillRect(-10, -4, 9, 4);
    targetCtx.fillRect(2, -4, 9, 4);
  } else {
    const leftLegX = jumping ? -8 : -7 + swing;
    const rightLegX = jumping ? 3 : 1 - swing;
    const leftLegY = jumping ? -legH - 2 : -legH;
    const rightLegY = jumping ? -legH + 1 : -legH;

    targetCtx.fillStyle = overallsMain;
    targetCtx.fillRect(leftLegX, leftLegY, 6, legH - 3);
    targetCtx.fillRect(rightLegX, rightLegY, 6, legH - 3);

    targetCtx.fillStyle = bootColor;
    targetCtx.fillRect(leftLegX - 1, leftLegY + legH - 4, 8, 4);
    targetCtx.fillRect(rightLegX - 1, rightLegY + legH - 4, 9, 4);
  }

  // Tronco
  const torsoY = -legH - torsoH;
  targetCtx.fillStyle = shirtMain;
  targetCtx.fillRect(
    isCrouched ? -10 : -9,
    torsoY,
    isCrouched ? 20 : 18,
    torsoH,
  );

  if (!isCrouched) {
    targetCtx.fillStyle = shirtMain;
    targetCtx.fillRect(
      -11,
      torsoY + 2 - (jumping ? 5 : swing * 0.4),
      4,
      isBig ? 10 : 7,
    );
    targetCtx.fillStyle = "#ffffff";
    targetCtx.fillRect(
      -11,
      torsoY + (isBig ? 10 : 7) - (jumping ? 5 : swing * 0.4),
      4,
      4,
    );
  }

  // Macacão com alças e botões amarelos
  targetCtx.fillStyle = overallsMain;
  targetCtx.fillRect(
    isCrouched ? -9 : -8,
    torsoY + (isCrouched ? 2 : isBig ? 5 : 3),
    isCrouched ? 18 : 16,
    torsoH - (isCrouched ? 2 : isBig ? 5 : 3),
  );
  targetCtx.fillStyle = overallsStrap;
  targetCtx.fillRect(-6, torsoY, 3, isCrouched ? 4 : isBig ? 7 : 5);
  targetCtx.fillRect(3, torsoY, 3, isCrouched ? 4 : isBig ? 7 : 5);
  targetCtx.fillStyle = "#facc15";
  targetCtx.fillRect(-6, torsoY + (isCrouched ? 3 : isBig ? 6 : 4), 3, 3);
  targetCtx.fillRect(3, torsoY + (isCrouched ? 3 : isBig ? 6 : 4), 3, 3);

  // Braço da frente
  const frontArmY = isCrouched
    ? torsoY + 2
    : torsoY + 2 + (jumping ? -6 : swing * 0.5);
  targetCtx.fillStyle = shirtMain;
  targetCtx.fillRect(7, frontArmY, 5, isCrouched ? 5 : isBig ? 10 : 7);
  targetCtx.fillStyle = "#ffffff";
  targetCtx.fillRect(8, frontArmY + (isCrouched ? 4 : isBig ? 8 : 5), 5, 4);

  // Cabeça de porco
  const headY = torsoY - headH + (isCrouched ? 2 : 0);

  // Orelhas de porco
  targetCtx.fillStyle = pigSnout;
  targetCtx.fillRect(-10, headY + 2, 4, 5);
  targetCtx.fillStyle = pigSkin;
  targetCtx.fillRect(-9, headY + 3, 2, 3);

  // Rosto rosa claro
  targetCtx.fillStyle = pigSkin;
  targetCtx.fillRect(-8, headY + 3, 17, headH - 3);

  // Boné
  targetCtx.fillStyle = hatMain;
  targetCtx.fillRect(-9, headY - 2, 18, 6);
  targetCtx.fillStyle = hatDark;
  targetCtx.fillRect(-8, headY + 3, 22, 3);
  targetCtx.fillStyle = isFire ? "#facc15" : "#ffffff";
  targetCtx.fillRect(2, headY - 1, 4, 3);

  // Olho expressivo
  targetCtx.fillStyle = "#ffffff";
  targetCtx.fillRect(2, headY + 6, 4, 5);
  targetCtx.fillStyle = "#0f172a";
  targetCtx.fillRect(4, headY + 7, 2, 4);

  // Focinho saliente de porco com narinas
  const snoutY = headY + (isCrouched ? 7 : isBig ? 9 : 7);
  targetCtx.fillStyle = pigSnout;
  targetCtx.fillRect(7, snoutY, 7, 6);
  targetCtx.fillStyle = pigDark;
  targetCtx.fillRect(9, snoutY + 2, 1.5, 2.5);
  targetCtx.fillRect(11.5, snoutY + 2, 1.5, 2.5);

  // Bigode clássico
  targetCtx.fillStyle = mustacheColor;
  targetCtx.fillRect(2, snoutY + 5, 10, 3);
  targetCtx.fillRect(4, snoutY + 4, 7, 2);

  targetCtx.restore();
}

function drawPlayer() {
  const p = game.player;
  if (!p) return;
  // Saindo do cano: só aparece acima da boca do cano
  if (p.warpIn > 0 && game.stage.arrivesByPipe) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-2000, -2000, 6000, START_PIPE_MOUTH_Y + 2000);
    ctx.clip();
    drawPlayerSprite();
    ctx.restore();
    return;
  }
  drawPlayerSprite();
}

function drawPlayerSprite() {
  const p = game.player;
  if (!p) return;

  if (p.invincibleTimer > 0 && Math.floor(p.invincibleTimer * 16) % 2 === 0) {
    return;
  }

  // Bacon: aura colorida e herói piscando enquanto dura a invencibilidade
  const starOn = p.starTimer > 0;
  if (starOn) {
    ctx.save();
    ctx.fillStyle = `hsla(${(game.globalTime * 260) % 360}, 100%, 65%, 0.35)`;
    ctx.beginPath();
    ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 24 + Math.sin(game.globalTime * 10) * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (Math.floor(game.globalTime * 14) % 2 === 0) ctx.globalAlpha = 0.3;
  }

  drawHeroSprite(ctx, p.x + p.w / 2, p.y + p.h, 1, {
    facing: p.facing,
    isBig: p.isBig,
    isFire: p.isFire,
    crouching: p.crouching,
    running: p.onGround && !p.crouching && Math.abs(p.vx) > 20,
    jumping: !p.onGround,
    animPhase: p.animTimer,
  });
  // Congelado pelo pote de sorvete: capa de gelo
  if (p.frozenTimer > 0) {
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#bae6fd";
    ctx.fillRect(p.x - 3, p.y - 3, p.w + 6, p.h + 6);
  }
  ctx.globalAlpha = 1;
}

function drawHeroPreview() {
  if (!heroPreviewCtx) return;
  heroPreviewCtx.clearRect(0, 0, 96, 96);
  drawHeroSprite(heroPreviewCtx, 46, 84, 1.45, {
    facing: 1,
    isBig: true,
    isFire: false,
    crouching: false,
    running: true,
    jumping: false,
    animPhase: game.globalTime * 7,
  });
}
