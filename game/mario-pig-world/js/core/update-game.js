/*
 * update-game.js - Mario Pig World
 * Efeitos, câmera e atualização principal do jogo (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function updateEffects(dt) {
            for (let i = game.particles.length - 1; i >= 0; i--) {
                const pt = game.particles[i];
                pt.vy += pt.gravity * dt;
                pt.x += pt.vx * dt;
                pt.y += pt.vy * dt;
                pt.life -= dt;
                if (pt.life <= 0) game.particles.splice(i, 1);
            }

            for (let i = game.floatingTexts.length - 1; i >= 0; i--) {
                const ft = game.floatingTexts[i];
                ft.y -= 42 * dt;
                ft.timer -= dt;
                if (ft.timer <= 0) game.floatingTexts.splice(i, 1);
            }

            for (let i = game.blockBumps.length - 1; i >= 0; i--) {
                const b = game.blockBumps[i];
                b.timer -= dt;
                if (b.timer <= 0) game.blockBumps.splice(i, 1);
            }
        }

        function updateCamera() {
            const p = game.player;
            const maxCam = Math.max(0, game.stage.width - VIEW_WIDTH);
            if (game.arenaLocked && game.stage.isBossStage) {
                const lockX = Math.min(maxCam, game.stage.bossArenaStartCol * TILE_SIZE);
                game.cameraX += (lockX - game.cameraX) * 0.14;
                return;
            }
            const targetX = p.x - VIEW_WIDTH * 0.38;
            game.cameraX = Math.max(0, Math.min(maxCam, targetX));
        }

        function updateGame(dt) {
            game.globalTime += dt;

            if (game.mode === 'intro') {
                game.stateTimer -= dt;
                if (game.stateTimer <= 0) {
                    stageOverlay.classList.add('hidden');
                    game.mode = 'playing';
                }
                return;
            }

            if (game.mode === 'playing') {
                game.timeLeft -= dt;
                if (game.timeLeft <= 0) {
                    game.timeLeft = 0;
                    killPlayer();
                }

                if (game.player.starTimer > 0) {
                    game.player.starTimer = Math.max(0, game.player.starTimer - dt);
                }
                updatePlayer(dt);
                if (game.mode === 'playing') {
                    updateItems(dt);
                    updateFireballs(dt);
                    updateCoins();
                    updateEnemies(dt);
                    updatePipeHotdogs(dt);
                    updateFlyingHotdogs(dt);
                    updateBoss(dt);
                    updateBossFireballs(dt);
                    updateEffects(dt);
                    updateCamera();
                }
                updateHUD();
            } else if (game.mode === 'boss_defeated') {
                const b = game.boss;
                if (b) {
                    b.vy += PHYSICS.GRAVITY * 0.7 * dt;
                    b.y += b.vy * dt;
                    if (Math.random() < 0.35) {
                        spawnFireParticles(
                            b.x + Math.random() * b.w,
                            b.y + Math.random() * b.h,
                            4
                        );
                    }
                }
                updateEffects(dt);
                updateCamera();

                game.stateTimer -= dt;
                if (game.stateTimer <= 0) {
                    addScore(Math.ceil(game.timeLeft) * 15, game.player.x, game.player.y - 20, false);
                    if (hasNextStage()) {
                        showStageIntro(game.stageIndex + 1, true);
                    } else {
                        game.mode = 'victory';
                        sound.victory();
                        vicScore.textContent = Math.floor(game.score);
                        vicCoins.textContent = game.coins;
                        victoryOverlay.classList.remove('hidden');
                        updateHUD();
                    }
                }
            } else if (game.mode === 'dying') {
                const p = game.player;
                p.vy += PHYSICS.GRAVITY * 0.85 * dt;
                p.y += p.vy * dt;
                updateEffects(dt);

                game.stateTimer -= dt;
                if (game.stateTimer <= 0) {
                    game.lives--;
                    if (game.lives > 0) {
                        showStageIntro(game.stageIndex, false);
                    } else {
                        game.mode = 'gameover';
                        goScore.textContent = Math.floor(game.score);
                        goCoins.textContent = game.coins;
                        gameOverOverlay.classList.remove('hidden');
                        updateHUD();
                    }
                }
            } else if (game.mode === 'stage_clear') {
                const p = game.player;
                const groundY = 12 * TILE_SIZE - p.h;
                const flagBottom = 11 * TILE_SIZE - 8;

                if (game.flagY < flagBottom) {
                    game.flagY = Math.min(flagBottom, game.flagY + 180 * dt);
                }
                if (p.y < groundY) {
                    p.y = Math.min(groundY, p.y + 180 * dt);
                } else {
                    const castleDoorX = game.stage.castleCol * TILE_SIZE + 38;
                    if (p.x < castleDoorX) {
                        p.facing = 1;
                        p.x += 120 * dt;
                        p.animTimer += dt * 7;
                    }
                }

                updateEffects(dt);
                updateCamera();

                game.stateTimer -= dt;
                if (game.stateTimer <= 0) {
                    addScore(Math.ceil(game.timeLeft) * 10, p.x, p.y - 20, false);
                    if (hasNextStage()) {
                        showStageIntro(game.stageIndex + 1, true);
                    } else {
                        game.mode = 'victory';
                        sound.victory();
                        vicScore.textContent = Math.floor(game.score);
                        vicCoins.textContent = game.coins;
                        victoryOverlay.classList.remove('hidden');
                        updateHUD();
                    }
                }
            }
        }

