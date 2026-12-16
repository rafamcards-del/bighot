/*
 * physics.js - Mario Pig World
 * Dano/morte do jogador e movimento com colisão (antiga seção 6 e 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function hurtPlayer() {
            const p = game.player;
            if (p.invincibleTimer > 0 || p.dead || game.immortal || p.starTimer > 0) return;

            if (p.isFire) {
                p.isFire = false;
                p.invincibleTimer = 2.0;
                sound.shrink();
                addFloatingText(p.x, p.y - 10, 'SEM FOGO!', '#fb923c');
            } else if (p.isBig) {
                p.isBig = false;
                p.crouching = false;
                p.y += (p.h - 30);
                p.h = 30;
                p.invincibleTimer = 2.0;
                sound.shrink();
                addFloatingText(p.x, p.y - 10, 'OUCH!', '#f87171');
            } else {
                killPlayer();
            }
        }

        // Modo imortal: a queda e o tempo esgotado só reposicionam o jogador
        function reviveImmortal() {
            const p = game.player;
            if (game.timeLeft <= 0 && game.stage) {
                game.timeLeft = game.stage.timeLimit;
            }
            if (p.y > VIEW_HEIGHT - 40) {
                const col = Math.floor((p.x + p.w / 2) / TILE_SIZE);
                let groundY = 2 * TILE_SIZE;
                for (let row = 0; row < MAP_ROWS; row++) {
                    if (isSolidTile(getTile(col, row))) {
                        groundY = row * TILE_SIZE - p.h;
                        break;
                    }
                }
                p.y = groundY;
                p.vy = 0;
                p.invincibleTimer = 1.5;
            }
        }

        function killPlayer() {
            const p = game.player;
            if (p.dead) return;
            if (game.immortal) {
                reviveImmortal();
                return;
            }
            p.dead = true;
            p.crouching = false;
            p.vx = 0;
            p.vy = -490;
            game.mode = 'dying';
            game.stateTimer = 1.9;
            sound.die();
        }

        // =====================================================================
        // 7. ATUALIZAÇÃO DE FÍSICA E LÓGICA DO JOGO
        // =====================================================================
        function moveEntityX(ent, dt) {
            ent.x += ent.vx * dt;
            if (ent.x < 0) {
                ent.x = 0;
                ent.vx = 0;
            }
            const topRow = Math.floor(ent.y / TILE_SIZE);
            const bottomRow = Math.floor((ent.y + ent.h - 0.01) / TILE_SIZE);

            if (ent.vx > 0) {
                const rightCol = Math.floor((ent.x + ent.w) / TILE_SIZE);
                for (let r = topRow; r <= bottomRow; r++) {
                    if (isSolidTile(getTile(rightCol, r))) {
                        ent.x = rightCol * TILE_SIZE - ent.w - 0.01;
                        return 'right';
                    }
                }
            } else if (ent.vx < 0) {
                const leftCol = Math.floor(ent.x / TILE_SIZE);
                for (let r = topRow; r <= bottomRow; r++) {
                    if (isSolidTile(getTile(leftCol, r))) {
                        ent.x = (leftCol + 1) * TILE_SIZE + 0.01;
                        return 'left';
                    }
                }
            }
            return null;
        }

        function moveEntityY(ent, dt, isPlayer = false) {
            ent.y += ent.vy * dt;
            ent.onGround = false;

            const leftCol = Math.floor((ent.x + 2) / TILE_SIZE);
            const rightCol = Math.floor((ent.x + ent.w - 2) / TILE_SIZE);

            if (ent.vy > 0) {
                const bottomRow = Math.floor((ent.y + ent.h) / TILE_SIZE);
                for (let c = leftCol; c <= rightCol; c++) {
                    if (isSolidTile(getTile(c, bottomRow))) {
                        ent.y = bottomRow * TILE_SIZE - ent.h;
                        ent.vy = 0;
                        ent.onGround = true;
                        return 'bottom';
                    }
                }
            } else if (ent.vy < 0) {
                const topRow = Math.floor(ent.y / TILE_SIZE);
                let hitCol = -1;
                let closestDist = Infinity;
                const centerX = ent.x + ent.w / 2;

                for (let c = leftCol; c <= rightCol; c++) {
                    if (isSolidTile(getTile(c, topRow))) {
                        const tileCenterX = c * TILE_SIZE + TILE_SIZE / 2;
                        const dist = Math.abs(centerX - tileCenterX);
                        if (dist < closestDist) {
                            closestDist = dist;
                            hitCol = c;
                        }
                    }
                }

                if (hitCol !== -1) {
                    ent.y = (topRow + 1) * TILE_SIZE + 0.01;
                    ent.vy = 0;
                    if (isPlayer) {
                        hitBlockFromBelow(hitCol, topRow);
                    }
                    return 'top';
                }
            }
            return null;
        }

        function canStandUp(p) {
            const standH = 46;
            const newY = p.y - (standH - p.h);
            const leftCol = Math.floor((p.x + 2) / TILE_SIZE);
            const rightCol = Math.floor((p.x + p.w - 2) / TILE_SIZE);
            const topRow = Math.floor(newY / TILE_SIZE);
            const curTopRow = Math.floor(p.y / TILE_SIZE);

            for (let r = topRow; r <= curTopRow; r++) {
                for (let c = leftCol; c <= rightCol; c++) {
                    if (isSolidTile(getTile(c, r))) {
                        return false;
                    }
                }
            }
            return true;
        }

