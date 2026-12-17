/*
 * render-stage.js - Mario Pig World
 * Renderização do cenário e dos blocos (antiga seção 8)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 8. RENDERIZAÇÃO PIXEL-ART (CENÁRIO, HERÓI PORCO, ITENS E INIMIGOS)
        // =====================================================================
        function drawBackground() {
            const theme = game.stage ? game.stage.theme : 'day';
            const isNight = theme === 'night';
            const isSunset = theme === 'sunset';
            const isCastle = theme === 'castle' || theme === 'fortress';
            const isFortress = theme === 'fortress';
            const isDesert = theme === 'desert';
            const isSnow = theme === 'snow';
            const isForest = theme === 'forest';
            const isSewer = theme === 'sewer';

            const skyGrad = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
            if (isFortress) {
                skyGrad.addColorStop(0, '#1e293b');
                skyGrad.addColorStop(1, '#334155');
            } else if (isCastle) {
                skyGrad.addColorStop(0, '#334155');
                skyGrad.addColorStop(1, '#475569');
            } else if (isDesert) {
                skyGrad.addColorStop(0, '#f59e0b');
                skyGrad.addColorStop(0.55, '#fbbf24');
                skyGrad.addColorStop(1, '#fef3c7');
            } else if (isSnow) {
                skyGrad.addColorStop(0, '#0284c7');
                skyGrad.addColorStop(0.6, '#7dd3fc');
                skyGrad.addColorStop(1, '#e0f2fe');
            } else if (isSewer) {
                skyGrad.addColorStop(0, '#0b1a12');
                skyGrad.addColorStop(1, '#1c2b22');
            } else if (isForest) {
                skyGrad.addColorStop(0, '#052e16');
                skyGrad.addColorStop(0.6, '#14532d');
                skyGrad.addColorStop(1, '#1e3a8a');
            } else if (isSunset) {
                skyGrad.addColorStop(0, '#4c1d95');
                skyGrad.addColorStop(0.55, '#c2410c');
                skyGrad.addColorStop(1, '#fb923c');
            } else if (isNight) {
                skyGrad.addColorStop(0, '#090d24');
                skyGrad.addColorStop(1, '#1e2959');
            } else {
                skyGrad.addColorStop(0, '#38bdf8');
                skyGrad.addColorStop(1, '#93c5fd');
            }
            ctx.fillStyle = skyGrad;
            ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

            if (theme === 'submarino') {
                drawSubmarinoBackground();
                return;
            }
            if (theme === 'sorveteria') {
                drawSorveteriaBackground();
                return;
            }
            if (theme === 'corral') {
                drawCorralBackground();
                return;
            }

            if (isSewer) {
                // Subsolo: parede de tijolos úmidos e canos, sem céu nem nuvens
                ctx.fillStyle = '#1f2a22';
                ctx.fillRect(0, 0, VIEW_WIDTH, 12 * TILE_SIZE);
                const brickOffset = -(game.cameraX * 0.3) % 48;
                for (let row = 0; row < 12; row++) {
                    const y = row * 32;
                    const shift = row % 2 === 0 ? 0 : 24;
                    ctx.fillStyle = '#14201a';
                    ctx.fillRect(0, y + 31, VIEW_WIDTH, 2);
                    for (let x = brickOffset - 48 + shift; x < VIEW_WIDTH + 48; x += 48) {
                        ctx.fillRect(x, y, 2, 32);
                    }
                }
                // Dois canos horizontais com pingos de lodo
                const pipeOffset = -(game.cameraX * 0.5) % 200;
                for (const py of [72, 150]) {
                    ctx.fillStyle = '#3f6212';
                    ctx.fillRect(0, py, VIEW_WIDTH, 16);
                    ctx.fillStyle = '#65a30d';
                    ctx.fillRect(0, py, VIEW_WIDTH, 3);
                    for (let x = pipeOffset - 200; x < VIEW_WIDTH + 200; x += 200) {
                        ctx.fillStyle = '#84cc16';
                        ctx.fillRect(x + 60, py + 16, 4, 6 + ((x + 60) % 3) * 3);
                    }
                }
                return;
            }

            if (isCastle) {
                // Cozinha industrial de lanchonete fast-food
                const tileOffset = -(game.cameraX * 0.25) % 40;
                ctx.fillStyle = isFortress ? '#cbd5e1' : '#e2e8f0';
                ctx.fillRect(0, 32, VIEW_WIDTH, 12 * TILE_SIZE - 32);

                ctx.strokeStyle = isFortress ? '#94a3b8' : '#cbd5e1';
                ctx.lineWidth = 1.5;
                for (let row = 1; row < 12; row++) {
                    const y = row * 32;
                    ctx.beginPath();
                    ctx.moveTo(0, y);
                    ctx.lineTo(VIEW_WIDTH, y);
                    ctx.stroke();
                }
                for (let x = tileOffset - 40; x < VIEW_WIDTH + 40; x += 40) {
                    ctx.beginPath();
                    ctx.moveTo(x, 32);
                    ctx.lineTo(x, 12 * TILE_SIZE);
                    ctx.stroke();
                }

                // Faixa decorativa vermelha e amarela
                ctx.fillStyle = isFortress ? '#991b1b' : '#dc2626';
                ctx.fillRect(0, 210, VIEW_WIDTH, 16);
                ctx.fillStyle = '#facc15';
                ctx.fillRect(0, 226, VIEW_WIDTH, 5);

                // Coifas de inox, luminárias, prateleiras e chapas ao fundo
                const hoodOffset = -(game.cameraX * 0.45) % 260;
                for (let x = hoodOffset - 120; x < VIEW_WIDTH + 180; x += 260) {
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x + 76, 32, 36, 36);
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 82, 32, 10, 36);

                    ctx.fillStyle = '#475569';
                    ctx.beginPath();
                    ctx.moveTo(x + 62, 68);
                    ctx.lineTo(x + 126, 68);
                    ctx.lineTo(x + 154, 114);
                    ctx.lineTo(x + 34, 114);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 34, 106, 120, 8);
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(x + 42, 108, 104, 3);

                    ctx.fillStyle = '#334155';
                    ctx.fillRect(x + 178, 40, 62, 7);
                    ctx.fillStyle = '#fef9c3';
                    ctx.fillRect(x + 182, 47, 54, 5);

                    ctx.fillStyle = '#475569';
                    ctx.fillRect(x + 46, 176, 116, 7);
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(x + 46, 176, 116, 2);

                    // Ketchup
                    ctx.fillStyle = '#dc2626';
                    ctx.fillRect(x + 60, 152, 12, 24);
                    ctx.fillStyle = '#ef4444';
                    ctx.fillRect(x + 64, 146, 4, 6);
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(x + 62, 160, 8, 7);

                    // Mostarda
                    ctx.fillStyle = '#eab308';
                    ctx.fillRect(x + 80, 154, 12, 22);
                    ctx.fillStyle = '#facc15';
                    ctx.fillRect(x + 84, 148, 4, 6);
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(x + 82, 161, 8, 6);

                    // Panela industrial
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x + 112, 154, 34, 22);
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 116, 156, 10, 18);
                    ctx.fillStyle = '#334155';
                    ctx.fillRect(x + 108, 159, 4, 6);
                    ctx.fillRect(x + 146, 159, 4, 6);

                    // Chapa / balcão industrial
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x + 38, 286, 124, 98);
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 42, 290, 116, 12);
                    ctx.fillStyle = '#334155';
                    ctx.fillRect(x + 50, 314, 46, 56);
                    ctx.fillRect(x + 106, 314, 44, 56);
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(x + 56, 324, 34, 4);
                    ctx.fillRect(x + 112, 324, 32, 4);
                }

                // Lava nos poços
                const lavaWave = Math.sin(game.globalTime * 5) * 3;
                ctx.fillStyle = isFortress ? '#b91c1c' : '#dc2626';
                ctx.fillRect(0, 13 * TILE_SIZE + lavaWave, VIEW_WIDTH, 40);
                ctx.fillStyle = isFortress ? '#facc15' : '#f97316';
                ctx.fillRect(0, 13 * TILE_SIZE + lavaWave, VIEW_WIDTH, 8);
                return;
            }

            if (isNight) {
                for (const s of game.stars) {
                    const alpha = 0.45 + 0.55 * Math.sin(game.globalTime * 2.5 + s.phase);
                    ctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
                    ctx.fillRect(s.x, s.y, s.size, s.size);
                }
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(680, 78, 28, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#0d1435';
                ctx.beginPath();
                ctx.arc(690, 72, 24, 0, Math.PI * 2);
                ctx.fill();
            } else if (isDesert) {
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(670, 78, 36, 0, Math.PI * 2);
                ctx.fill();

                const pyrOffset = -(game.cameraX * 0.25) % 460;
                for (let x = pyrOffset - 200; x < VIEW_WIDTH + 260; x += 460) {
                    ctx.fillStyle = '#d97706';
                    ctx.beginPath();
                    ctx.moveTo(x, 12 * TILE_SIZE);
                    ctx.lineTo(x + 100, 215);
                    ctx.lineTo(x + 200, 12 * TILE_SIZE);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#b45309';
                    ctx.beginPath();
                    ctx.moveTo(x + 100, 215);
                    ctx.lineTo(x + 200, 12 * TILE_SIZE);
                    ctx.lineTo(x + 128, 12 * TILE_SIZE);
                    ctx.closePath();
                    ctx.fill();
                }

                const duneOffset = -(game.cameraX * 0.5) % 340;
                ctx.fillStyle = '#f59e0b';
                for (let x = duneOffset - 160; x < VIEW_WIDTH + 180; x += 340) {
                    ctx.beginPath();
                    ctx.moveTo(x, 12 * TILE_SIZE);
                    ctx.quadraticCurveTo(x + 110, 325, x + 220, 12 * TILE_SIZE);
                    ctx.fill();
                }
                return;
            } else if (isSnow) {
                const mtnOffset = -(game.cameraX * 0.28) % 420;
                for (let x = mtnOffset - 200; x < VIEW_WIDTH + 240; x += 420) {
                    ctx.fillStyle = '#64748b';
                    ctx.beginPath();
                    ctx.moveTo(x, 12 * TILE_SIZE);
                    ctx.lineTo(x + 110, 195);
                    ctx.lineTo(x + 220, 12 * TILE_SIZE);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#f8fafc';
                    ctx.beginPath();
                    ctx.moveTo(x + 110, 195);
                    ctx.lineTo(x + 76, 255);
                    ctx.lineTo(x + 110, 240);
                    ctx.lineTo(x + 144, 255);
                    ctx.closePath();
                    ctx.fill();
                }

                ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
                for (const s of game.stars) {
                    const sx = (s.x - game.cameraX * 0.15 + Math.sin(game.globalTime + s.phase) * 18 + VIEW_WIDTH * 4) % VIEW_WIDTH;
                    const sy = (s.y + game.globalTime * (32 + s.size * 10)) % (12 * TILE_SIZE);
                    ctx.fillRect(sx, sy, s.size + 1, s.size + 1);
                }
                return;
            } else if (isForest) {
                for (const s of game.stars) {
                    const alpha = 0.35 + 0.65 * Math.sin(game.globalTime * 3.2 + s.phase);
                    ctx.fillStyle = `rgba(163, 230, 53, ${alpha.toFixed(2)})`;
                    ctx.fillRect(s.x, s.y + 40, s.size, s.size);
                }

                const treeOffset = -(game.cameraX * 0.38) % 240;
                for (let x = treeOffset - 120; x < VIEW_WIDTH + 160; x += 240) {
                    ctx.fillStyle = '#451a03';
                    ctx.fillRect(x + 48, 12 * TILE_SIZE - 56, 16, 56);
                    ctx.fillStyle = '#064e3b';
                    ctx.beginPath();
                    ctx.moveTo(x + 12, 12 * TILE_SIZE - 45);
                    ctx.lineTo(x + 56, 12 * TILE_SIZE - 145);
                    ctx.lineTo(x + 100, 12 * TILE_SIZE - 45);
                    ctx.closePath();
                    ctx.fill();

                    ctx.fillStyle = '#065f46';
                    ctx.beginPath();
                    ctx.moveTo(x + 22, 12 * TILE_SIZE - 95);
                    ctx.lineTo(x + 56, 12 * TILE_SIZE - 180);
                    ctx.lineTo(x + 90, 12 * TILE_SIZE - 95);
                    ctx.closePath();
                    ctx.fill();
                }
                return;
            } else if (isSunset) {
                ctx.fillStyle = 'rgba(254, 240, 138, 0.85)';
                ctx.beginPath();
                ctx.arc(630, 145, 52, 0, Math.PI * 2);
                ctx.fill();

                drawInteractiveClouds('rgba(254, 215, 170, 0.45)');
            } else {
                drawInteractiveClouds('rgba(255, 255, 255, 0.92)');
            }

            const hillOffset = -(game.cameraX * 0.35) % 420;
            for (let x = hillOffset - 220; x < VIEW_WIDTH + 240; x += 420) {
                ctx.fillStyle = isSunset ? '#7c2d12' : (isNight ? '#14532d' : '#22c55e');
                ctx.beginPath();
                ctx.moveTo(x, 12 * TILE_SIZE);
                ctx.quadraticCurveTo(x + 95, 230, x + 190, 12 * TILE_SIZE);
                ctx.fill();

                ctx.fillStyle = isSunset ? '#9a3412' : (isNight ? '#166534' : '#16a34a');
                ctx.beginPath();
                ctx.moveTo(x + 170, 12 * TILE_SIZE);
                ctx.quadraticCurveTo(x + 250, 280, x + 330, 12 * TILE_SIZE);
                ctx.fill();
            }

            const bushOffset = -(game.cameraX * 0.65) % 310;
            for (let x = bushOffset - 100; x < VIEW_WIDTH + 140; x += 310) {
                ctx.fillStyle = isSunset ? '#451a03' : (isNight ? '#065f46' : '#15803d');
                ctx.beginPath();
                ctx.arc(x + 20, 12 * TILE_SIZE, 18, Math.PI, 0);
                ctx.arc(x + 42, 12 * TILE_SIZE, 24, Math.PI, 0);
                ctx.arc(x + 64, 12 * TILE_SIZE, 16, Math.PI, 0);
                ctx.fill();
            }
        }

        // Submarino de leite: água azul, raios de luz, algas e bolhas
        function drawSubmarinoBackground() {
            const g = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
            g.addColorStop(0, '#f8fafc');
            g.addColorStop(0.6, '#e0f2fe');
            g.addColorStop(1, '#bae6fd');
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.12)';
            const rayOff = -(game.cameraX * 0.1) % 120;
            for (let rx = rayOff - 120; rx < VIEW_WIDTH + 120; rx += 120) {
                ctx.beginPath();
                ctx.moveTo(rx, 0); ctx.lineTo(rx + 40, 0); ctx.lineTo(rx + 90, 330); ctx.lineTo(rx + 40, 330);
                ctx.closePath(); ctx.fill();
            }
            const weedOff = -(game.cameraX * 0.5) % 90;
            for (let wx = weedOff - 90; wx < VIEW_WIDTH + 90; wx += 90) {
                ctx.fillStyle = '#15803d';
                ctx.fillRect(wx + 10, 300, 6, 84);
                ctx.fillRect(wx + 30, 320, 6, 64);
                ctx.fillStyle = '#22c55e';
                ctx.fillRect(wx + 4, 290, 8, 12);
                ctx.fillRect(wx + 26, 310, 8, 12);
            }
            ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
            for (let i = 0; i < 14; i++) {
                const bxp = (i * 157) - game.cameraX * 0.3;
                const bx = ((bxp % VIEW_WIDTH) + VIEW_WIDTH) % VIEW_WIDTH;
                const by = VIEW_HEIGHT - ((game.globalTime * 40 + i * 53) % VIEW_HEIGHT);
                ctx.beginPath(); ctx.arc(bx, by, 2 + (i % 3), 0, Math.PI * 2); ctx.fill();
            }
        }

        // Fábrica de leite e sorveteria: paredes claras, tanques de leite, placa e esteira
        function drawSorveteriaBackground() {
            ctx.fillStyle = '#e0f2fe';
            ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
            const stripeOff = -(game.cameraX * 0.2) % 80;
            ctx.fillStyle = '#bae6fd';
            for (let sx = stripeOff - 80; sx < VIEW_WIDTH + 80; sx += 80) {
                ctx.fillRect(sx, 0, 24, 330);
            }
            ctx.fillStyle = '#94a3b8';                       // tubulação do teto
            ctx.fillRect(0, 34, VIEW_WIDTH, 14);
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(0, 36, VIEW_WIDTH, 4);

            const tankOff = -(game.cameraX * 0.4) % 300;     // tanques de leite
            for (let tx = tankOff - 300; tx < VIEW_WIDTH + 300; tx += 300) {
                ctx.fillStyle = '#cbd5e1';
                ctx.fillRect(tx, 120, 90, 210);
                ctx.fillStyle = '#e2e8f0';
                ctx.beginPath(); ctx.ellipse(tx + 45, 120, 45, 12, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#1e293b';                   // manchas de vaca
                ctx.beginPath(); ctx.arc(tx + 24, 170, 9, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(tx + 62, 230, 12, 0, Math.PI * 2); ctx.fill();
                ctx.beginPath(); ctx.arc(tx + 36, 270, 7, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#64748b';
                ctx.fillRect(tx, 120, 4, 210);
                ctx.fillRect(tx + 86, 120, 4, 210);
            }

            const signOff = -(game.cameraX * 0.5) % 520;     // placa SORVETERIA
            ctx.textAlign = 'center';
            for (let sx = signOff - 520; sx < VIEW_WIDTH + 520; sx += 520) {
                ctx.fillStyle = '#f472b6';
                ctx.fillRect(sx + 150, 60, 190, 30);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 14px sans-serif';
                ctx.fillText('SORVETERIA', sx + 245, 81);
            }
            ctx.textAlign = 'left';

            ctx.fillStyle = '#475569';                       // esteira
            ctx.fillRect(0, 332, VIEW_WIDTH, 20);
            const rollOff = -(game.cameraX * 0.9) % 26;
            ctx.fillStyle = '#94a3b8';
            for (let rx = rollOff - 26; rx < VIEW_WIDTH + 26; rx += 26) {
                ctx.fillRect(rx, 334, 3, 16);
            }
        }

        // Celeiro vermelho (fundo, parallax)
        function drawCorralBarn(bx) {
            const base = 12 * TILE_SIZE;
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(bx, base - 214, 210, 214);
            ctx.fillStyle = '#7f1d1d';
            ctx.beginPath();
            ctx.moveTo(bx - 12, base - 212);
            ctx.lineTo(bx + 105, base - 276);
            ctx.lineTo(bx + 222, base - 212);
            ctx.closePath();
            ctx.fill();
            // Porta do celeiro: vermelha, com tábuas e X pretos
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(bx + 72, base - 144, 66, 144);
            ctx.strokeStyle = '#111111';
            ctx.lineWidth = 2;
            ctx.strokeRect(bx + 72, base - 144, 66, 144);
            ctx.beginPath();
            ctx.moveTo(bx + 94, base - 144); ctx.lineTo(bx + 94, base);
            ctx.moveTo(bx + 116, base - 144); ctx.lineTo(bx + 116, base);
            ctx.stroke();
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(bx + 72, base - 144); ctx.lineTo(bx + 138, base);
            ctx.moveTo(bx + 138, base - 144); ctx.lineTo(bx + 72, base);
            ctx.stroke();
            ctx.fillStyle = '#fef3c7';
            ctx.fillRect(bx + 90, base - 194, 30, 26);
        }

        // Trator agrícola vermelho (x = canto esquerdo, pisa no chão)
        function drawRedTractor(x) {
            const base = 12 * TILE_SIZE;
            ctx.fillStyle = '#374151';                 // escapamento
            ctx.fillRect(x + 60, base - 60, 3, 22);
            ctx.fillStyle = '#a3e635';                 // cabine e corpo (verde limão)
            ctx.fillRect(x + 18, base - 62, 26, 24);
            ctx.fillRect(x + 10, base - 40, 52, 20);
            ctx.fillStyle = '#4d7c0f';                 // teto e capô
            ctx.fillRect(x + 14, base - 66, 34, 5);
            ctx.fillRect(x + 52, base - 36, 22, 16);
            ctx.strokeStyle = '#1f2937';               // contorno para separar do gramado
            ctx.lineWidth = 1.5;
            ctx.strokeRect(x + 10, base - 40, 52, 20);
            ctx.strokeRect(x + 18, base - 62, 26, 24);
            ctx.fillStyle = '#bae6fd';                 // janela
            ctx.fillRect(x + 22, base - 58, 18, 12);
            ctx.fillStyle = '#111827';                 // rodas
            ctx.beginPath(); ctx.arc(x + 22, base - 18, 17, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 66, base - 12, 11, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#facc15';                 // calotas
            ctx.beginPath(); ctx.arc(x + 22, base - 18, 6, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 66, base - 12, 4, 0, Math.PI * 2); ctx.fill();
        }

        // Boi com roupa de vaqueiro: chapéu, lenço vermelho e colete
        function drawCowboyBull(x) {
            const base = 12 * TILE_SIZE;
            ctx.fillStyle = '#e7e5e4';                 // rabo e pernas
            ctx.fillRect(x + 14, base - 18, 6, 18);
            ctx.fillRect(x + 24, base - 18, 6, 18);
            ctx.fillRect(x + 40, base - 18, 6, 18);
            ctx.fillRect(x + 50, base - 18, 6, 18);
            ctx.fillStyle = '#1c1917';                 // cascos
            ctx.fillRect(x + 14, base - 2, 6, 2);
            ctx.fillRect(x + 24, base - 2, 6, 2);
            ctx.fillRect(x + 40, base - 2, 6, 2);
            ctx.fillRect(x + 50, base - 2, 6, 2);
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x + 6, base - 36); ctx.lineTo(x + 2, base - 22); ctx.stroke();
            ctx.fillStyle = '#f5f5f4';                 // corpo
            ctx.beginPath(); ctx.ellipse(x + 34, base - 30, 26, 15, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#78350f';                 // manchas
            ctx.beginPath(); ctx.arc(x + 20, base - 34, 5, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.arc(x + 46, base - 24, 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#92400e';                 // colete de vaqueiro
            ctx.fillRect(x + 22, base - 42, 16, 24);
            ctx.fillStyle = '#451a03';
            ctx.fillRect(x + 29, base - 42, 2, 24);
            ctx.fillStyle = '#f5f5f4';                 // cabeça
            ctx.fillRect(x + 54, base - 52, 22, 18);
            ctx.fillStyle = '#fbcfe8';                 // focinho
            ctx.fillRect(x + 70, base - 40, 8, 9);
            ctx.fillStyle = '#fef3c7';                 // chifres
            ctx.fillRect(x + 58, base - 58, 3, 7);
            ctx.fillRect(x + 68, base - 58, 3, 7);
            ctx.fillStyle = '#0f172a';                 // olho
            ctx.fillRect(x + 62, base - 46, 3, 3);
            ctx.fillStyle = '#dc2626';                 // lenço no pescoço
            ctx.fillRect(x + 48, base - 37, 10, 7);
            ctx.fillStyle = '#78350f';                 // chapéu de vaqueiro
            ctx.fillRect(x + 48, base - 58, 30, 4);
            ctx.fillRect(x + 54, base - 68, 18, 11);
            ctx.fillStyle = '#451a03';
            ctx.fillRect(x + 54, base - 60, 18, 2);
        }

        // Curral: gramado, celeiro, trator e boi ao fundo, cerca e fardos de feno
        // Nuvens interativas (todas as fases com céu): o vento as faz derivar, flutuar e o herói, ao pular
        // por baixo delas, as empurra (depois elas voltam devagar à posição).
        const corralCloudShapes = [{ x: 40, y: 78, s: 1 }, { x: 210, y: 118, s: 0.8 }];
        const corralCloudPush = [0, 0];
        let corralCloudLastT = null;

        function drawInteractiveClouds(fill) {
            const p = game.player;
            const t = game.globalTime || 0;
            const dt = corralCloudLastT === null ? 0 : Math.min(0.05, Math.max(0, t - corralCloudLastT));
            corralCloudLastT = t;
            const period = 340;
            const camX = game.cameraX * 0.22;
            const heroSx = (p.x + p.w / 2) - game.cameraX;
            ctx.fillStyle = fill;
            corralCloudShapes.forEach((shape, j) => {
                corralCloudPush[j] *= Math.exp(-dt * 5);
                const drift = t * 9;                                        // vento
                const bob = Math.sin(t * 1.3 + j * 2) * 3;                   // flutuação
                const base = ((shape.x - camX + drift + corralCloudPush[j]) % period + period) % period - 160;
                for (let sx = base - period; sx < VIEW_WIDTH + period; sx += period) {
                    drawCloud(sx, shape.y + bob, shape.s);
                    // herói pulando por baixo desta nuvem: empurra
                    const halfW = 60 * shape.s;
                    // o herói sobe por baixo da nuvem (faixa de altura que o pulo alcança)
                    if (p.vy < 0 && !p.dead && Math.abs(heroSx - sx) < halfW &&
                        p.y > shape.y + 10 && p.y < shape.y + 230) {
                        corralCloudPush[j] = Math.max(-40, Math.min(40, corralCloudPush[j] + (heroSx < sx ? 1 : -1) * 2));
                    }
                }
            });
        }

        function drawCorralBackground() {
            const base = 12 * TILE_SIZE;
            drawInteractiveClouds('rgba(255, 255, 255, 0.92)');
            // Gramado verde ao fundo
            ctx.fillStyle = '#65a30d';
            ctx.fillRect(0, base - 84, VIEW_WIDTH, 84);
            ctx.fillStyle = '#4d7c0f';
            ctx.fillRect(0, base - 84, VIEW_WIDTH, 6);
            ctx.fillStyle = '#84cc16';
            const tuftOff = -(game.cameraX * 0.2) % 40;
            for (let tx = tuftOff - 40; tx < VIEW_WIDTH + 40; tx += 40) {
                ctx.fillRect(tx, base - 60, 3, 8);
                ctx.fillRect(tx + 14, base - 38, 3, 8);
                ctx.fillRect(tx + 28, base - 22, 3, 8);
            }

            const barnOff = -(game.cameraX * 0.3) % 900;
            for (let bx = barnOff - 900; bx < VIEW_WIDTH + 900; bx += 900) {
                drawCorralBarn(bx);
            }

            const fenceOff = -(game.cameraX * 0.6) % 64;
            ctx.fillStyle = '#f8fafc';                           // postes brancos
            for (let fx = fenceOff - 64; fx < VIEW_WIDTH + 64; fx += 64) {
                ctx.fillRect(fx, 262, 10, 122);
            }
            ctx.fillStyle = '#ffffff';                           // ripas brancas
            ctx.fillRect(0, 288, VIEW_WIDTH, 9);
            ctx.fillRect(0, 334, VIEW_WIDTH, 9);

            // Trator e boi na frente da cerca (paralaxe, no chão)
            const propOff = -(game.cameraX * 0.45) % 560;
            for (let px = propOff - 560; px < VIEW_WIDTH + 560; px += 560) {
                drawRedTractor(px + 120);
                drawCowboyBull(px + 280);
            }


            // Fardos de feno (posição no mundo, andam com a câmera)
            for (let i = 0; i < 40; i++) {
                const hx = i * 420 + 150 - game.cameraX;
                if (hx < -60 || hx > VIEW_WIDTH) continue;
                ctx.fillStyle = '#fde047';
                ctx.fillRect(hx, base - 34, 44, 34);
                ctx.fillStyle = '#ca8a04';
                ctx.fillRect(hx, base - 22, 44, 3);
                ctx.fillRect(hx, base - 10, 44, 3);
            }
        }

        function drawCloud(x, y, scale) {
            ctx.beginPath();
            ctx.arc(x, y, 18 * scale, 0, Math.PI * 2);
            ctx.arc(x + 20 * scale, y - 8 * scale, 22 * scale, 0, Math.PI * 2);
            ctx.arc(x + 42 * scale, y, 17 * scale, 0, Math.PI * 2);
            ctx.fill();
        }

        function drawTile(tile, col, row) {
            let x = col * TILE_SIZE;
            let y = row * TILE_SIZE;

            const bump = game.blockBumps.find(b => b.col === col && b.row === row);
            if (bump) {
                y += Math.sin((bump.timer / 0.16) * Math.PI) * bump.offset;
            }

            if (tile === TILE.GROUND) {
                const theme = game.stage ? game.stage.theme : 'day';
                if (theme === 'castle' || theme === 'fortress') {
                    // Piso quadriculado de cozinha industrial
                    const isEven = (col + row) % 2 === 0;
                    ctx.fillStyle = isEven ? '#f1f5f9' : '#1e293b';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = isEven ? '#e2e8f0' : '#0f172a';
                    ctx.fillRect(x + 16, y, 16, 16);
                    ctx.fillRect(x, y + 16, 16, 16);
                    if (row === 12) {
                        ctx.fillStyle = '#94a3b8';
                        ctx.fillRect(x, y, TILE_SIZE, 5);
                        ctx.fillStyle = '#f8fafc';
                        ctx.fillRect(x, y, TILE_SIZE, 2);
                    }
                    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
                    ctx.lineWidth = 1;
                    ctx.strokeRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
                } else if (theme === 'submarino') {
                    // Areia do fundo do mar
                    ctx.fillStyle = '#d6b35f';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#eab308';
                    ctx.fillRect(x + 4, y + 6, 8, 3);
                    ctx.fillRect(x + 18, y + 20, 9, 3);
                    if (row === 12) {
                        ctx.fillStyle = '#fde68a';
                        ctx.fillRect(x, y, TILE_SIZE, 4);
                    }
                } else if (theme === 'sorveteria') {
                    // Piso de fábrica: ladrilho claro com barra rosa no topo
                    ctx.fillStyle = '#cbd5e1';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#e2e8f0';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    if (row === 12) {
                        ctx.fillStyle = '#f472b6';
                        ctx.fillRect(x, y, TILE_SIZE, 5);
                    }
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x, y + 15, TILE_SIZE, 2);
                } else if (theme === 'corral') {
                    // Chão de terra batida com palha
                    ctx.fillStyle = '#78350f';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#92400e';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    if (row === 12) {
                        ctx.fillStyle = '#65a30d';
                        ctx.fillRect(x, y, TILE_SIZE, 6);
                        ctx.fillStyle = '#a3e635';
                        ctx.fillRect(x, y, TILE_SIZE, 2);
                    }
                    ctx.fillStyle = '#fde047';
                    ctx.fillRect(x + 6, y + 14, 5, 2);
                    ctx.fillRect(x + 19, y + 22, 5, 2);
                } else if (theme === 'desert') {
                    ctx.fillStyle = '#b45309';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#d97706';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    if (row === 12) {
                        ctx.fillStyle = '#fde68a';
                        ctx.fillRect(x, y, TILE_SIZE, 7);
                    }
                    ctx.fillStyle = '#92400e';
                    ctx.fillRect(x + 7, y + 15, 6, 4);
                    ctx.fillRect(x + 19, y + 22, 6, 4);
                } else if (theme === 'snow') {
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    if (row === 12) {
                        ctx.fillStyle = '#f8fafc';
                        ctx.fillRect(x, y, TILE_SIZE, 9);
                        ctx.fillStyle = '#bae6fd';
                        ctx.fillRect(x, y + 7, TILE_SIZE, 3);
                    }
                } else {
                    ctx.fillStyle = '#9a3412';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#c2410c';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    if (row === 12) {
                        ctx.fillStyle = theme === 'sunset' ? '#b45309' : (theme === 'forest' ? '#166534' : (theme === 'sewer' ? '#4d7c0f' : (theme === 'night' ? '#15803d' : '#22c55e')));
                        ctx.fillRect(x, y, TILE_SIZE, 8);
                        ctx.fillStyle = theme === 'sunset' ? '#f59e0b' : (theme === 'forest' ? '#22c55e' : (theme === 'sewer' ? '#84cc16' : (theme === 'night' ? '#166534' : '#4ade80')));
                        ctx.fillRect(x, y, TILE_SIZE, 3);
                    }
                    ctx.fillStyle = '#7c2d12';
                    ctx.fillRect(x + 6, y + 14, 6, 4);
                    ctx.fillRect(x + 19, y + 21, 7, 5);
                }
            } else if (tile === TILE.BRICK) {
                ctx.fillStyle = '#7c2d12';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = '#c2410c';
                ctx.fillRect(x + 1, y + 1, 14, 14);
                ctx.fillRect(x + 17, y + 1, 14, 14);
                ctx.fillRect(x + 1, y + 17, 7, 14);
                ctx.fillRect(x + 10, y + 17, 14, 14);
                ctx.fillRect(x + 26, y + 17, 5, 14);
                ctx.fillStyle = '#ea580c';
                ctx.fillRect(x + 1, y + 1, 14, 3);
                ctx.fillRect(x + 17, y + 1, 14, 3);
            } else if (tile === TILE.HARD) {
                const theme = game.stage ? game.stage.theme : 'day';
                if (theme === 'castle' || theme === 'fortress') {
                    // Bancada/prateleira em aço inox industrial
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                    ctx.fillStyle = '#e2e8f0';
                    ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, 5);
                    ctx.fillStyle = theme === 'fortress' ? '#b91c1c' : '#dc2626';
                    ctx.fillRect(x + 2, y + TILE_SIZE - 7, TILE_SIZE - 4, 4);
                    ctx.fillStyle = '#334155';
                    ctx.fillRect(x + 4, y + 8, 3, 3);
                    ctx.fillRect(x + TILE_SIZE - 7, y + 8, 3, 3);
                    ctx.strokeStyle = '#1e293b';
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
                } else {
                    ctx.fillStyle = '#475569';
                    ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                    ctx.fillStyle = '#64748b';
                    ctx.fillRect(x + 3, y + 3, TILE_SIZE - 6, TILE_SIZE - 6);
                    ctx.fillStyle = '#94a3b8';
                    ctx.fillRect(x + 3, y + 3, TILE_SIZE - 6, 3);
                    ctx.strokeStyle = '#1e293b';
                    ctx.lineWidth = 1.5;
                    ctx.strokeRect(x + 0.5, y + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
                }
            } else if (tile === TILE.Q_COIN || tile === TILE.Q_MUSHROOM || tile === TILE.Q_SPATULA || tile === TILE.Q_BACON) {
                const pulse = Math.sin(game.globalTime * 6) > 0;
                ctx.fillStyle = '#7f1d1d';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = pulse ? '#ef4444' : '#dc2626';
                ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                ctx.fillStyle = '#fca5a5';
                ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, 3);
                ctx.fillStyle = '#991b1b';
                ctx.fillRect(x + 4, y + 5, 3, 3);
                ctx.fillRect(x + 25, y + 5, 3, 3);
                ctx.fillRect(x + 4, y + 25, 3, 3);
                ctx.fillRect(x + 25, y + 25, 3, 3);
                ctx.fillStyle = '#ffffff';
                ctx.font = 'bold 17px "Press Start 2P", monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('?', x + TILE_SIZE / 2 + 1, y + TILE_SIZE / 2 + 2);
            } else if (tile === TILE.MILK) {
                // Leite: branco-azulado, com ondas
                const mw = Math.sin(game.globalTime * 3 + col) * 3;
                ctx.fillStyle = game.stage.theme === 'submarino' ? 'rgba(248, 250, 252, 0.72)' : 'rgba(241, 245, 249, 0.92)';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(x, y + 3 + mw, TILE_SIZE, 4);
                ctx.fillStyle = '#bae6fd';
                ctx.fillRect(x + 6, y + 16 - mw, 10, 3);
                ctx.fillRect(x + 20, y + 24 + mw, 7, 3);
            } else if (tile === TILE.WATER) {
                const wave = Math.sin(game.globalTime * 3 + col) * 3;
                ctx.fillStyle = '#4d7c0f';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = '#84cc16';
                ctx.fillRect(x, y + 4 + wave, TILE_SIZE, 5);
                ctx.fillStyle = '#65a30d';
                ctx.fillRect(x + 6, y + 16 - wave, 8, 3);
                ctx.fillRect(x + 20, y + 24 + wave, 7, 3);
            } else if (tile === TILE.USED) {
                ctx.fillStyle = '#451a03';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = '#78350f';
                ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                ctx.fillStyle = '#451a03';
                ctx.fillRect(x + 5, y + 5, 3, 3);
                ctx.fillRect(x + 24, y + 5, 3, 3);
                ctx.fillRect(x + 5, y + 24, 3, 3);
                ctx.fillRect(x + 24, y + 24, 3, 3);
            } else if (tile === TILE.PIPE_TL || tile === TILE.PIPE_TR) {
                const isLeft = tile === TILE.PIPE_TL;
                ctx.fillStyle = '#14532d';
                ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = '#16a34a';
                ctx.fillRect(x + (isLeft ? 2 : 0), y + 2, TILE_SIZE - 2, TILE_SIZE - 4);
                ctx.fillStyle = '#4ade80';
                ctx.fillRect(x + (isLeft ? 6 : 2), y + 2, 7, TILE_SIZE - 4);
                ctx.fillStyle = '#14532d';
                ctx.fillRect(x, y + TILE_SIZE - 3, TILE_SIZE, 3);
            } else if (tile === TILE.PIPE_BL || tile === TILE.PIPE_BR) {
                const isLeft = tile === TILE.PIPE_BL;
                const pad = isLeft ? 4 : 0;
                const w = TILE_SIZE - 4;
                ctx.fillStyle = '#14532d';
                ctx.fillRect(x + pad, y, w, TILE_SIZE);
                ctx.fillStyle = '#16a34a';
                ctx.fillRect(x + pad + (isLeft ? 2 : 0), y, w - 2, TILE_SIZE);
                ctx.fillStyle = '#4ade80';
                ctx.fillRect(x + pad + (isLeft ? 6 : 2), y, 6, TILE_SIZE);
            }
        }

