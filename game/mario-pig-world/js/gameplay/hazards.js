/*
 * hazards.js - Mario Pig World
 * Cachorros-quentes perigosos: canos e voadores (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function updatePipeHotdogs(dt) {
            const p = game.player;
            for (const ph of game.pipeHotdogs) {
                if (ph.state === 'dead') continue;
                ph.animTimer += dt * 8;

                if (ph.state === 'hidden') {
                    ph.timer -= dt;
                    const distX = Math.abs((p.x + p.w / 2) - (ph.x + ph.w / 2));
                    if (ph.timer <= 0 && distX > 46) {
                        ph.state = 'rising';
                    }
                } else if (ph.state === 'rising') {
                    ph.y -= 58 * dt;
                    if (ph.y <= ph.topY) {
                        ph.y = ph.topY;
                        ph.state = 'up';
                        ph.timer = 1.65;
                    }
                } else if (ph.state === 'up') {
                    ph.timer -= dt;
                    if (ph.timer <= 0) {
                        ph.state = 'lowering';
                    }
                } else if (ph.state === 'lowering') {
                    ph.y += 58 * dt;
                    if (ph.y >= ph.baseY) {
                        ph.y = ph.baseY;
                        ph.state = 'hidden';
                        ph.timer = 1.75;
                    }
                }

                if (!p.dead && ph.y < ph.baseY - 6) {
                    const hitBox = {
                        x: ph.x + 5,
                        y: ph.y + 4,
                        w: ph.w - 10,
                        h: Math.max(0, ph.baseY - ph.y - 4)
                    };
                    if (rectsOverlap(p, hitBox)) {
                        hurtPlayer();
                    }
                }
            }
        }

        // Altura média do segundo cachorro-quente da salva: passa por baixo de quem anda,
        // mas acerta quem pula na hora errada
        const HOTDOG_MEDIUM_Y = 9 * TILE_SIZE - 44;

        const HOTDOG_LOW_Y = 12 * TILE_SIZE - 76;

        // Salva de cachorros-quentes: o primeiro sai na altura normal; os próximos, depois de 0,7 s
        // cada um (o 2º na altura média; o 3º volta para a altura baixa)
        function hotdogEchoesFor(volley) {
            if (volley === 3) return [{ t: 0.7, y: HOTDOG_MEDIUM_Y }, { t: 1.4, y: HOTDOG_LOW_Y }];
            if (volley === 2) return [{ t: 0.7, y: HOTDOG_MEDIUM_Y }];
            return [];
        }

        function spawnFlyingHotdog(y, fromLeft = false) {
            const stage = game.stage;
            if (stage.hotdogBudget !== undefined) {          // limite de cachorros-quentes da fase
                const sent = stage.hotdogsSent || 0;
                if (sent >= stage.hotdogBudget) return;
                stage.hotdogsSent = sent + 1;
            }
            sound.bossShoot();
            game.flyingHotdogs.push({
                x: fromLeft ? game.cameraX - 96 - 16 : game.cameraX + VIEW_WIDTH + 16,
                y,
                w: 96,
                h: 44,
                vx: fromLeft ? 290 : -290,
                vy: 0,
                state: 'fly',
                smokeTimer: 0
            });
        }

        function updateFlyingHotdogs(dt) {
            const p = game.player;
            if (!game.stage || !game.stage.hasFlyingHotdogs) return;

            const nearFlag = p.x > (game.stage.flagCol - 14) * TILE_SIZE;
            const hotdogY = 12 * TILE_SIZE - 76; // Bottom em 352px: acerta grande em pé (338px), passa sobre agachado (356px)

            // Segundo cachorro-quente da salva (fases com hotdogVolley: 2)
            for (let i = game.flyingHotdogEchoes.length - 1; i >= 0; i--) {
                const echo = game.flyingHotdogEchoes[i];
                echo.t -= dt;
                if (echo.t <= 0) {
                    spawnFlyingHotdog(echo.y, !!game.stage.hotdogBothSides);
                    game.flyingHotdogEchoes.splice(i, 1);
                }
            }

            // Temporizador e aviso antes de disparar o Cachorro-Quente Gigante
            if (!nearFlag && game.flyingHotdogs.length === 0) {
                if (game.flyingHotdogWarnTimer > 0) {
                    game.flyingHotdogWarnTimer -= dt;
                    if (game.flyingHotdogWarnTimer <= 0) {
                        game.flyingHotdogWarnTimer = 0;
                        spawnFlyingHotdog(hotdogY);
                        // Fase com 'hotdogVolley: 2': o segundo sai do mesmo lado, logo depois
                        game.flyingHotdogEchoes = hotdogEchoesFor(game.stage.hotdogVolley);
                        game.flyingHotdogTimer = 4.6 + Math.random() * 2.4;
                    }
                } else {
                    game.flyingHotdogTimer -= dt;
                    if (game.flyingHotdogTimer <= 0) {
                        game.flyingHotdogWarnTimer = 0.75;
                    }
                }
            }

            // Atualiza os cachorros-quentes gigantes voando na horizontal
            for (let i = game.flyingHotdogs.length - 1; i >= 0; i--) {
                const fh = game.flyingHotdogs[i];

                if (fh.state === 'dead') {
                    fh.vy += PHYSICS.GRAVITY * dt;
                    fh.y += fh.vy * dt;
                    if (fh.y > VIEW_HEIGHT + 80) {
                        game.flyingHotdogs.splice(i, 1);
                    }
                    continue;
                }

                fh.x += fh.vx * dt;
                fh.smokeTimer -= dt;
                if (fh.smokeTimer <= 0) {
                    fh.smokeTimer = 0.06;
                    game.particles.push({
                        x: fh.x + fh.w - 2,
                        y: fh.y + 14 + Math.random() * 16,
                        vx: 45 + Math.random() * 40,
                        vy: (Math.random() - 0.5) * 35,
                        size: 7,
                        color: 'rgba(241, 245, 249, 0.85)',
                        life: 0.32,
                        gravity: -40
                    });
                }

                if (fh.x + fh.w < game.cameraX - 80 || (fh.vx > 0 && fh.x > game.cameraX + VIEW_WIDTH + 80)) {
                    game.flyingHotdogs.splice(i, 1);
                    continue;
                }

                // Colisão com o jogador (pular por cima derrota; encostar de frente machuca; abaixar passa por baixo)
                if (!p.dead) {
                    const hitBox = {
                        x: fh.x + 6,
                        y: fh.y + 4,
                        w: fh.w - 12,
                        h: fh.h - 8
                    };
                    if (rectsOverlap(p, hitBox)) {
                        const playerBottom = p.y + p.h;
                        const isStomp = p.vy > 0 && playerBottom <= fh.y + 18;
                        if (isStomp) {
                            p.vy = -420;
                            fh.state = 'dead';
                            fh.vy = -120;
                            sound.stomp();
                            addScore(400, fh.x + fh.w / 2, fh.y);
                        } else {
                            hurtPlayer();
                        }
                    }
                }
            }
        }

