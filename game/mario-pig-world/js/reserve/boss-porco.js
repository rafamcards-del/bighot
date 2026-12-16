/*
 * boss-porco.js - RESERVA (não carregado pelo index.html)
 * ---------------------------------------------------------------------
 * Desenho antigo do Imperador Porcão, que era o chefão final.
 * O chefão final agora é O BOI (drawBullFinalBoss, em render_enemies.js).
 *
 * Para voltar ao porco:
 *   1. Adicione <script src="js/reserve/boss-porco.js"></script> no index.html,
 *      antes de js/render/render_enemies.js.
 *   2. Em drawBoss() (render_enemies.js), troque
 *        drawBullFinalBoss(b, x, y, enraged, flicker, step);
 *      por
 *        drawPigFinalBoss(b, x, y, enraged, flicker, step);
 *   3. Em js/stages/fase_boss_2_fortaleza_do_imperador.js, troque o name de volta.
 * =====================================================================
 */

function drawPigFinalBoss(b, x, y, enraged, flicker, step) {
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
}
