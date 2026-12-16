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

                const cloudOffset = -(game.cameraX * 0.22) % 340;
                ctx.fillStyle = 'rgba(254, 215, 170, 0.45)';
                for (let x = cloudOffset - 160; x < VIEW_WIDTH + 180; x += 340) {
                    drawCloud(x + 40, 78, 1);
                    drawCloud(x + 210, 118, 0.8);
                }
            } else {
                const cloudOffset = -(game.cameraX * 0.22) % 340;
                ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
                for (let x = cloudOffset - 160; x < VIEW_WIDTH + 180; x += 340) {
                    drawCloud(x + 40, 76, 1);
                    drawCloud(x + 210, 118, 0.8);
                }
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

        // Curral: celeiro vermelho e cerca ao fundo, fardos de feno no chão
        function drawCorralBackground() {
            const barnOff = -(game.cameraX * 0.3) % 300;
            for (let bx = barnOff - 300; bx < VIEW_WIDTH + 300; bx += 300) {
                ctx.fillStyle = '#7f1d1d';                       // parede do celeiro
                ctx.fillRect(bx, 170, 210, 214);
                ctx.fillStyle = '#451a03';                       // telhado
                ctx.beginPath();
                ctx.moveTo(bx - 12, 172);
                ctx.lineTo(bx + 105, 108);
                ctx.lineTo(bx + 222, 172);
                ctx.closePath();
                ctx.fill();
                ctx.fillStyle = '#f8fafc';                       // porta com X branco
                ctx.fillRect(bx + 72, 240, 66, 144);
                ctx.strokeStyle = '#f8fafc';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(bx + 72, 240); ctx.lineTo(bx + 138, 384);
                ctx.moveTo(bx + 138, 240); ctx.lineTo(bx + 72, 384);
                ctx.stroke();
                ctx.fillStyle = '#fef3c7';                       // janela
                ctx.fillRect(bx + 90, 190, 30, 26);
            }

            const fenceOff = -(game.cameraX * 0.6) % 64;
            ctx.fillStyle = '#a16207';                           // postes
            for (let fx = fenceOff - 64; fx < VIEW_WIDTH + 64; fx += 64) {
                ctx.fillRect(fx, 262, 10, 122);
            }
            ctx.fillStyle = '#b45309';                           // ripas da cerca
            ctx.fillRect(0, 288, VIEW_WIDTH, 9);
            ctx.fillRect(0, 334, VIEW_WIDTH, 9);

            // Fardos de feno (posição no mundo, andam com a câmera)
            for (let i = 0; i < 40; i++) {
                const hx = i * 420 + 150 - game.cameraX;
                if (hx < -60 || hx > VIEW_WIDTH) continue;
                ctx.fillStyle = '#fde047';
                ctx.fillRect(hx, 12 * TILE_SIZE - 34, 44, 34);
                ctx.fillStyle = '#ca8a04';
                ctx.fillRect(hx, 12 * TILE_SIZE - 22, 44, 3);
                ctx.fillRect(hx, 12 * TILE_SIZE - 10, 44, 3);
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

