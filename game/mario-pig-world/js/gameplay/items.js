/*
 * items.js - Mario Pig World
 * Power-ups, bola de fogo e acerto de blocos (antiga seção 6)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function spawnPowerup(col, row, type) {
            sound.powerupAppear();
            game.powerupsSpawned++;
            if (type === 'spatula') {
                game.items.push({
                    type: 'spatula',
                    x: col * TILE_SIZE + 2,
                    y: row * TILE_SIZE - 4,
                    w: 28,
                    h: 28,
                    vx: 0,
                    vy: 0,
                    emerging: true,
                    targetY: (row - 1) * TILE_SIZE + 4
                });
            } else {
                game.items.push({
                    type: 'mushroom',
                    x: col * TILE_SIZE + 2,
                    y: row * TILE_SIZE - 4,
                    w: 28,
                    h: 28,
                    vx: 95,
                    vy: 0,
                    emerging: true,
                    targetY: (row - 1) * TILE_SIZE + 4
                });
            }
        }

        // Bacon: sai do bloco, desliza como o hotdog, mas não muda o tamanho do herói
        function spawnBacon(col, row) {
            sound.powerupAppear();
            game.items.push({
                type: 'bacon',
                x: col * TILE_SIZE + 2,
                y: row * TILE_SIZE - 4,
                w: 28,
                h: 28,
                vx: 85,
                vy: 0,
                emerging: true,
                targetY: (row - 1) * TILE_SIZE + 4
            });
        }

        // Durante o Bacon, encostar em inimigo derrota ele (como a estrela do Mario)
        function defeatEnemyByBacon(en, p) {
            en.state = 'dead';
            en.vy = -280;
            en.vx = p.x + p.w / 2 < en.x + en.w / 2 ? 140 : -140;
            en.deadTimer = 1.1;
            sound.kick();
            addScore(200, en.x, en.y);
        }

        function updateBaconBadge() {
            const badge = document.getElementById('baconBadge');
            if (!badge) return;
            const left = game.player ? game.player.starTimer : 0;
            badge.classList.toggle('hidden', !(left > 0));
            if (left > 0) badge.textContent = `🥓 BACON ${Math.ceil(left)}s`;
        }

        function updateSlowBadge() {
            const badge = document.getElementById('slowBadge');
            if (!badge) return;
            badge.classList.toggle('hidden', !(game.player && game.player.slowTimer > 0));
        }

        function shootFireball() {
            const p = game.player;
            if (!p || !p.isFire || p.dead) return;
            if (p.fireCooldown > 0 || game.fireballs.length >= 2) return;

            p.fireCooldown = 0.24;
            sound.fireball();

            game.fireballs.push({
                x: p.facing > 0 ? p.x + p.w - 2 : p.x - 12,
                y: p.crouching ? p.y + 8 : p.y + 14,
                w: 12,
                h: 12,
                vx: p.facing * 390,
                vy: 80,
                bounces: 0,
                life: 2.2
            });
        }

        function bumpEnemiesOnBlock(col, row) {
            const blockRect = {
                x: col * TILE_SIZE,
                y: (row - 1) * TILE_SIZE,
                w: TILE_SIZE,
                h: TILE_SIZE
            };
            game.stage.enemies.forEach(en => {
                if (en.state === 'dead' || en.state === 'squashed') return;
                if (rectsOverlap(blockRect, en)) {
                    en.state = 'dead';
                    en.vy = -280;
                    en.vx = en.x < blockRect.x ? -90 : 90;
                    en.deadTimer = 1.2;
                    sound.kick();
                    addScore(200, en.x, en.y);
                }
            });
        }

        function hitBlockFromBelow(col, row) {
            const tile = getTile(col, row);
            const p = game.player;

            if (tile === TILE.Q_COIN) {
                game.stage.grid[row][col] = TILE.USED;
                game.blockBumps.push({col, row, offset: -10, timer: 0.16});
                addCoin(col * TILE_SIZE + 8, row * TILE_SIZE - 12);
                bumpEnemiesOnBlock(col, row);
            } else if (tile === TILE.Q_MUSHROOM || tile === TILE.Q_SPATULA) {
                game.stage.grid[row][col] = TILE.USED;
                game.blockBumps.push({col, row, offset: -10, timer: 0.16});
                const maxPowerups = game.stage.isBossStage ? 2 : 3;
                if (game.powerupsSpawned < maxPowerups) {
                    // Pequeno -> somente hotdog; Grande -> somente espátula
                    const powerupType = p.isBig ? 'spatula' : 'mushroom';
                    spawnPowerup(col, row, powerupType);
                } else {
                    addCoin(col * TILE_SIZE + 8, row * TILE_SIZE - 12);
                }
                bumpEnemiesOnBlock(col, row);
            } else if (tile === TILE.Q_BACON) {
                game.stage.grid[row][col] = TILE.USED;
                game.blockBumps.push({col, row, offset: -10, timer: 0.16});
                spawnBacon(col, row);
                bumpEnemiesOnBlock(col, row);
            } else if (tile === TILE.BRICK) {
                bumpEnemiesOnBlock(col, row);
                if (p.isBig) {
                    game.stage.grid[row][col] = TILE.EMPTY;
                    sound.breakBlock();
                    spawnBrickParticles(col, row);
                    addScore(50, col * TILE_SIZE + 4, row * TILE_SIZE, false);
                } else {
                    sound.bump();
                    game.blockBumps.push({col, row, offset: -8, timer: 0.14});
                }
            } else {
                sound.bump();
            }
        }

