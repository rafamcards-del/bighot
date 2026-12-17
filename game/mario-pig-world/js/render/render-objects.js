/*
 * render-objects.js - Mario Pig World
 * Renderização de bandeira, moedas, itens, bolas de fogo, efeitos e frame (antiga seção 8)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // Final de fase em forma de vaso sanitário (sem nada escrito)
        function drawToiletFinish(x) {
            const base = 12 * TILE_SIZE;
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2;
            // Caixa d'água
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(x + 26, base - 128, 60, 36);
            ctx.strokeRect(x + 26.5, base - 127.5, 59, 35);
            ctx.fillRect(x + 22, base - 134, 68, 8);
            ctx.strokeRect(x + 22.5, base - 133.5, 67, 7);
            // Assento e tigela
            ctx.fillRect(x + 18, base - 92, 84, 8);
            ctx.strokeRect(x + 18.5, base - 91.5, 83, 7);
            ctx.beginPath();
            ctx.moveTo(x + 24, base - 84);
            ctx.lineTo(x + 96, base - 84);
            ctx.quadraticCurveTo(x + 94, base - 30, x + 76, base - 30);
            ctx.lineTo(x + 44, base - 30);
            ctx.quadraticCurveTo(x + 26, base - 30, x + 24, base - 84);
            ctx.fill();
            ctx.stroke();
            // Buraco da tigela
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.ellipse(x + 60, base - 70, 22, 7, 0, 0, Math.PI * 2);
            ctx.fill();
            // Pedestal
            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(x + 40, base - 30, 40, 30);
            ctx.strokeRect(x + 40.5, base - 30.5, 39, 29);
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(x + 28, base - 4, 64, 4);
            // Placa na caixa d'água
            ctx.fillStyle = '#fef3c7';
            ctx.fillRect(x + 30, base - 120, 56, 14);
            ctx.strokeStyle = '#78350f';
            ctx.strokeRect(x + 30.5, base - 119.5, 55, 13);
            ctx.fillStyle = '#78350f';
            ctx.font = 'bold 7px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('close the door', x + 58, base - 110);
        }

        // Toras de cachorro-quente flutuando no rio de esgoto
        function drawFloatingLogs() {
            for (const log of game.logs || []) {
                if (log.gone) continue;
                const x = log.x;
                const y = log.y;
                const w = log.w;
                const h = log.h;
                ctx.fillStyle = '#f5d0a0';          // pão
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#d97706';
                ctx.fillRect(x, y + h - 4, w, 4);
                ctx.fillStyle = '#b91c1c';          // salsicha
                ctx.fillRect(x + 4, y + 3, w - 8, h - 6);
                ctx.fillStyle = '#fde047';          // mostarda
                for (let mx = x + 10; mx < x + w - 10; mx += 18) {
                    ctx.fillRect(mx, y + 6, 8, 2);
                }
            }
        }

        // Hambúrguer no topo da lanchonete Big Hot
        function drawHamburgerTop(cx, cy) {
            const hx = cx + 19;
            const hy = cy - 18;
            ctx.fillStyle = '#d97706';                        // pão de cima
            ctx.beginPath();
            ctx.ellipse(hx + 40, hy + 9, 38, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';                        // gergelim
            ctx.fillRect(hx + 20, hy + 5, 3, 2);
            ctx.fillRect(hx + 40, hy + 3, 3, 2);
            ctx.fillRect(hx + 58, hy + 6, 3, 2);
            ctx.fillStyle = '#22c55e';                        // alface
            ctx.fillRect(hx + 4, hy + 17, 72, 5);
            ctx.fillStyle = '#ef4444';                        // tomate
            ctx.fillRect(hx + 6, hy + 22, 68, 4);
            ctx.fillStyle = '#78350f';                        // carne
            ctx.fillRect(hx + 4, hy + 26, 72, 7);
            ctx.fillStyle = '#d97706';                        // pão de baixo
            ctx.fillRect(hx + 4, hy + 33, 72, 7);
        }

        // Caminhão de sorvete com a placa "milk" (final da fase do curral e da fábrica)
        function drawIceCreamTruck(x) {
            ctx.save();
            ctx.translate(x, 12 * TILE_SIZE);
            ctx.scale(1.6, 1.6);
            drawIceCreamTruckShape(0, 0);
            ctx.restore();
        }

        function drawIceCreamTruckShape(x, base) {
            ctx.fillStyle = '#ffffff';                       // carroceria
            ctx.fillRect(x, base - 72, 96, 60);
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 2;
            ctx.strokeRect(x + 1, base - 71, 94, 58);
            ctx.fillStyle = '#f472b6';                       // faixa rosa
            ctx.fillRect(x, base - 40, 96, 8);
            ctx.fillStyle = '#1e293b';                       // janela de atendimento
            ctx.fillRect(x + 13, base - 60, 52, 26);
            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(x + 16, base - 57, 46, 20);
            for (let k = 0; k < 6; k++) {                    // toldo listrado
                ctx.fillStyle = k % 2 === 0 ? '#f472b6' : '#ffffff';
                ctx.fillRect(x + 10 + k * 10, base - 68, 10, 8);
            }
            ctx.fillStyle = '#1d4ed8';                       // placa "milk"
            ctx.fillRect(x + 14, base - 28, 68, 14);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 11px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('milk', x + 48, base - 17);
            ctx.textAlign = 'left';
            ctx.fillStyle = '#f472b6';                       // cabine
            ctx.fillRect(x + 96, base - 52, 22, 40);
            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(x + 100, base - 48, 12, 12);
            ctx.fillStyle = '#f59e0b';                       // casquinha no teto
            ctx.beginPath();
            ctx.moveTo(x + 30, base - 72);
            ctx.lineTo(x + 50, base - 72);
            ctx.lineTo(x + 40, base - 100);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#f9a8d4';                       // bola de sorvete
            ctx.beginPath(); ctx.arc(x + 40, base - 104, 10, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#111827';                       // rodas
            ctx.beginPath(); ctx.arc(x + 20, base - 8, 9, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 104, base - 8, 9, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#e5e7eb';
            ctx.beginPath(); ctx.arc(x + 20, base - 8, 3, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 104, base - 8, 3, 0, Math.PI * 2); ctx.fill();
        }

        // Final do esgoto: cano verde em pé
        function drawGreenPipeFinish(x) {
            const base = 12 * TILE_SIZE;
            ctx.fillStyle = '#14532d';
            ctx.fillRect(x + 6, base - 64, 52, 64);
            ctx.fillStyle = '#16a34a';
            ctx.fillRect(x + 8, base - 62, 48, 60);
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(x + 12, base - 62, 8, 60);
            ctx.fillStyle = '#14532d';
            ctx.fillRect(x - 2, base - 84, 68, 22);
            ctx.fillStyle = '#16a34a';
            ctx.fillRect(x, base - 82, 64, 18);
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(x + 4, base - 82, 10, 18);
        }

        function drawFlagAndCastle() {
            if (game.stage.isBossStage) return;

            const flagX = game.stage.flagCol * TILE_SIZE + 14;
            const topY = 3 * TILE_SIZE;
            const bottomY = 12 * TILE_SIZE;

            ctx.fillStyle = '#475569';
            ctx.fillRect(flagX - 8, bottomY - 12, 20, 12);

            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(flagX, topY, 4, bottomY - topY);

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(flagX + 2, topY, 7, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.moveTo(flagX, game.flagY);
            ctx.lineTo(flagX - 30, game.flagY + 12);
            ctx.lineTo(flagX, game.flagY + 24);
            ctx.closePath();
            ctx.fill();

            if (game.stage.finishStyle === 'toilet') {
                drawToiletFinish(game.stage.castleCol * TILE_SIZE - 8);
                return;
            }
            if (game.stage.finishStyle === 'icecream') {
                drawIceCreamTruck(game.stage.castleCol * TILE_SIZE - 8);
                return;
            }
            if (game.stage.finishStyle === 'pipe') {
                drawGreenPipeFinish(game.stage.castleCol * TILE_SIZE - 8);
                return;
            }

            // Lanchonete de Hot Dog ("Big Hot")
            const cx = game.stage.castleCol * TILE_SIZE - 8;
            const cy = 12 * TILE_SIZE - 118;
            const shopW = 118;
            const shopH = 118;

            ctx.fillStyle = '#fef3c7';
            ctx.fillRect(cx, cy + 28, shopW, shopH - 28);
            ctx.strokeStyle = '#b91c1c';
            ctx.lineWidth = 3;
            ctx.strokeRect(cx + 1.5, cy + 29.5, shopW - 3, shopH - 31);

            ctx.fillStyle = '#dc2626';
            ctx.fillRect(cx + 2, cy + shopH - 18, shopW - 4, 16);

            const stripeW = 10;
            for (let sx = 0; sx < shopW; sx += stripeW) {
                const isRed = Math.floor(sx / stripeW) % 2 === 0;
                ctx.fillStyle = isRed ? '#dc2626' : '#ffffff';
                ctx.fillRect(cx + sx, cy + 22, Math.min(stripeW, shopW - sx), 16);
                ctx.fillStyle = isRed ? '#991b1b' : '#e2e8f0';
                ctx.fillRect(cx + sx, cy + 36, Math.min(stripeW, shopW - sx), 4);
            }

            // Hot Dog gigante no telhado
            const hdX = cx + shopW / 2 - 26;
            const hdY = cy - 6;
            ctx.fillStyle = '#b45309';
            ctx.fillRect(hdX + 4, hdY + 6, 44, 20);
            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(hdX + 6, hdY + 4, 40, 18);
            ctx.fillStyle = '#b91c1c';
            ctx.fillRect(hdX, hdY + 11, 52, 8);
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(hdX + 2, hdY + 11, 48, 4);
            ctx.fillStyle = '#fde047';
            for (let mx = 0; mx < 6; mx++) {
                ctx.fillRect(hdX + 8 + mx * 6, hdY + (mx % 2 === 0 ? 12 : 14), 5, 2.5);
            }

            if (game.stage.finishStyle === 'burger') drawHamburgerTop(cx, cy);

            // Placa "Big Hot" acima da porta
            const signW = 86;
            const signH = 22;
            const signX = cx + (shopW - signW) / 2;
            const signY = cy + 44;
            ctx.fillStyle = '#7f1d1d';
            ctx.fillRect(signX - 2, signY - 2, signW + 4, signH + 4);
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(signX, signY, signW, signH);
            ctx.strokeStyle = '#facc15';
            ctx.lineWidth = 2;
            ctx.strokeRect(signX + 1, signY + 1, signW - 2, signH - 2);

            ctx.fillStyle = '#fef08a';
            ctx.font = 'bold 9px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('Big Hot', cx + shopW / 2, signY + signH / 2 + 1);

            // Porta central
            const doorW = 34;
            const doorH = 44;
            const doorX = cx + (shopW - doorW) / 2;
            const doorY = cy + shopH - doorH;
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(doorX, doorY, doorW, doorH);
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(doorX + 4, doorY + 4, doorW - 8, 22);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.fillRect(doorX + 6, doorY + 6, 6, 18);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(doorX + doorW - 7, doorY + 28, 3, 6);

            // Janelas laterais
            const drawWindow = (wx) => {
                ctx.fillStyle = '#0f172a';
                ctx.fillRect(wx, cy + 72, 24, 24);
                ctx.fillStyle = '#7dd3fc';
                ctx.fillRect(wx + 2, cy + 74, 20, 20);
                ctx.fillStyle = '#b45309';
                ctx.fillRect(wx - 2, cy + 94, 28, 5);
            };
            drawWindow(cx + 9);
            drawWindow(cx + shopW - 33);
        }

        function drawCoins() {
            const spinWidth = 4 + Math.abs(Math.cos(game.globalTime * 5.5)) * 12;
            const bob = Math.sin(game.globalTime * 4) * 2;
            for (const c of game.stage.coins) {
                if (c.collected) continue;
                const cx = c.x + c.w / 2;
                const cy = c.y + c.h / 2 + bob;

                ctx.fillStyle = '#ca8a04';
                ctx.beginPath();
                ctx.ellipse(cx, cy, spinWidth / 2 + 1.5, 11, 0, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#facc15';
                ctx.beginPath();
                ctx.ellipse(cx, cy, spinWidth / 2, 9.5, 0, 0, Math.PI * 2);
                ctx.fill();

                if (spinWidth > 8) {
                    ctx.fillStyle = '#fef9c3';
                    ctx.fillRect(cx - 1.5, cy - 5, 3, 10);
                }
            }
        }



        function drawBaconItem(x, y) {
            ctx.fillStyle = '#7f1d1d';
            ctx.fillRect(x + 2, y + 6, 24, 17);
            ctx.fillStyle = '#fecdd3';
            ctx.fillRect(x + 3, y + 7, 22, 15);
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(x + 4, y + 9, 20, 3);
            ctx.fillRect(x + 4, y + 15, 20, 3);
            ctx.fillRect(x + 4, y + 21, 20, 2);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(x + 6, y + 10, 4, 1);
        }

        function drawItems() {
            for (const it of game.items) {
                const x = it.x;
                const y = it.y;

                if (it.type === 'bacon') {
                    drawBaconItem(x, y + Math.sin(game.globalTime * 6) * 2);
                } else if (it.type === 'spatula') {
                    const bob = Math.sin(game.globalTime * 6) * 2;
                    const sy = y + bob;

                    ctx.fillStyle = '#1e293b';
                    ctx.fillRect(x + 11, sy + 16, 6, 11);
                    ctx.fillStyle = '#facc15';
                    ctx.fillRect(x + 12, sy + 23, 4, 2);

                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(x + 12, sy + 11, 4, 6);

                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 5, sy + 1, 18, 11);
                    ctx.fillStyle = '#f8fafc';
                    ctx.fillRect(x + 6, sy + 2, 16, 9);

                    ctx.fillStyle = '#475569';
                    ctx.fillRect(x + 8, sy + 4, 2, 5);
                    ctx.fillRect(x + 13, sy + 4, 2, 5);
                    ctx.fillRect(x + 18, sy + 4, 2, 5);
                } else {
                    ctx.fillStyle = '#b45309';
                    ctx.fillRect(x + 2, y + 7, 24, 15);
                    ctx.fillStyle = '#f59e0b';
                    ctx.fillRect(x + 3, y + 6, 22, 13);
                    ctx.fillStyle = '#fcd34d';
                    ctx.fillRect(x + 5, y + 6, 18, 4);

                    ctx.fillStyle = '#b91c1c';
                    ctx.fillRect(x + 1, y + 11, 26, 6);
                    ctx.fillStyle = '#ef4444';
                    ctx.fillRect(x + 2, y + 11, 24, 3);

                    ctx.fillStyle = '#fde047';
                    ctx.fillRect(x + 5, y + 12, 3, 2);
                    ctx.fillRect(x + 8, y + 14, 3, 2);
                    ctx.fillRect(x + 11, y + 12, 3, 2);
                    ctx.fillRect(x + 14, y + 14, 3, 2);
                    ctx.fillRect(x + 17, y + 12, 3, 2);
                    ctx.fillRect(x + 20, y + 14, 3, 2);
                }
            }
        }

        function drawFireballs() {
            for (const fb of game.fireballs) {
                const cx = fb.x + fb.w / 2;
                const cy = fb.y + fb.h / 2;
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(cx, cy, 7, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fb923c';
                ctx.beginPath();
                ctx.arc(cx, cy, 5, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }



        function drawEffects() {
            for (const pt of game.particles) {
                ctx.fillStyle = pt.color;
                ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
            }

            ctx.font = 'bold 11px "Press Start 2P", monospace';
            ctx.textAlign = 'center';
            for (const ft of game.floatingTexts) {
                ctx.fillStyle = '#000000';
                ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
                ctx.fillStyle = ft.color;
                ctx.fillText(ft.text, ft.x, ft.y);
            }
        }

        function render() {
            ctx.clearRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
            drawBackground();

            if (!game.stage) return;

            ctx.save();
            ctx.translate(-Math.floor(game.cameraX), 0);

            const startCol = Math.max(0, Math.floor(game.cameraX / TILE_SIZE) - 1);
            const endCol = Math.min(game.stage.cols - 1, Math.ceil((game.cameraX + VIEW_WIDTH) / TILE_SIZE) + 1);

            for (let r = 0; r < MAP_ROWS; r++) {
                for (let c = startCol; c <= endCol; c++) {
                    const t = game.stage.grid[r][c];
                    if (t !== TILE.EMPTY) {
                        drawTile(t, c, r);
                    }
                }
            }

            drawFlagAndCastle();
            drawCoins();
            drawFloatingLogs();
            drawItems();
            drawFireballs();
            drawPipeHotdogs();
            drawFlyingHotdogs();
            drawEnemies();
            drawBoss();
            drawBossFireballs();
            drawPlayer();
            drawEffects();

            ctx.restore();

            drawFlyingHotdogWarning();
            drawBossHUD();
        }

