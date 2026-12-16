/*
 * player.js - Mario Pig World
 * Atualização do herói (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        const PIPE_ARRIVAL_TIME = 0.9;

        function logOverlapsX(p, log) {
            return p.x + p.w > log.x + 4 && p.x < log.x + log.w - 4;
        }

        // Em cima de uma tora: o herói acompanha a tora, que afunda enquanto ele estiver nela
        function resolveLogs(p) {
            if (p.riding && (p.riding.gone || p.vy < 0 || !logOverlapsX(p, p.riding))) {
                p.riding = null;
            }
            if (!p.riding) {
                for (const log of game.logs || []) {
                    if (log.gone || !logOverlapsX(p, log)) continue;
                    if (p.vy >= 0 && p.y + p.h >= log.y - 2 && p.y + p.h <= log.y + 16) {
                        p.riding = log;
                        break;
                    }
                }
            }
            if (p.riding) {
                p.y = p.riding.y - p.h;
                p.vy = 0;
                p.onGround = true;
                p.riding.sinking = true;
            }
        }

        function startPipeArrival(p) {
            p.warpIn = PIPE_ARRIVAL_TIME;
            p.invincibleTimer = 1.2;
        }

        // Rato/barata encostou sem pisar: não machuca, só deixa lento por 2,5 s
        function applySlowdown() {
            const p = game.player;
            if (p.slowTimer <= 0) {
                addFloatingText(p.x + p.w / 2, p.y - 14, 'LENTO!', '#a3e635');
                sound.bump();
            }
            p.slowTimer = 2.5;
        }

        // Pote de sorvete: congela o herói (não anda nem pula) por 2 s
        function applyFreeze() {
            const p = game.player;
            if (p.frozenTimer <= 0) {
                addFloatingText(p.x + p.w / 2, p.y - 14, 'CONGELADO!', '#7dd3fc');
                sound.bump();
            }
            p.frozenTimer = 2.0;
        }

        function updatePlayer(dt) {
            const p = game.player;

            if (p.invincibleTimer > 0) {
                p.invincibleTimer = Math.max(0, p.invincibleTimer - dt);
            }
            if (p.fireCooldown > 0) {
                p.fireCooldown = Math.max(0, p.fireCooldown - dt);
            }

            if (p.slowTimer > 0) p.slowTimer = Math.max(0, p.slowTimer - dt);

            // Saindo do cano de esgoto: sobe do chão sem controle
            if (p.warpIn > 0) {
                p.warpIn = Math.max(0, p.warpIn - dt);
                p.vx = 0;
                p.vy = 0;
                // Sobe da boca do cano: começa escondido abaixo da boca e termina em cima do cano
                const standY = START_PIPE_MOUTH_Y - p.h;
                p.y = standY + (p.h + 4) * (p.warpIn / PIPE_ARRIVAL_TIME);
                return;
            }

            // Congelado: não anda nem pula, só cai
            if (p.frozenTimer > 0) {
                p.frozenTimer = Math.max(0, p.frozenTimer - dt);
                p.vx = 0;
                p.jumpBufferTimer = 0;
                input.jumpPressed = false;
                p.vy = Math.min(PHYSICS.MAX_FALL_SPEED, p.vy + PHYSICS.GRAVITY * dt);
                moveEntityY(p, dt, true);
                if (p.y > VIEW_HEIGHT + 40) killPlayer();
                return;
            }

            // Mecânica de abaixar (apenas quando grande: Hotdog ou Espátula)
            if (p.isBig) {
                if (input.down && p.onGround && !p.crouching) {
                    const crouchH = 28;
                    p.y += (p.h - crouchH);
                    p.h = crouchH;
                    p.crouching = true;
                } else if (!input.down && p.crouching) {
                    if (canStandUp(p)) {
                        const standH = 46;
                        p.y -= (standH - p.h);
                        p.h = standH;
                        p.crouching = false;
                    }
                }
            } else if (p.crouching) {
                p.crouching = false;
            }

            // Disparo de bola de fogo (Espaço ou botão FOGO)
            if (input.firePressed) {
                shootFireball();
                input.firePressed = false;
            }

            // Movimento horizontal (agachado no chão desliza suavemente pelo atrito)
            // Leite: o herói nada (anda mais devagar)
            const milkCol = Math.floor((p.x + p.w / 2) / TILE_SIZE);
            const milkRow = Math.floor((p.y + p.h / 2) / TILE_SIZE);
            p.inMilk = getTile(milkCol, milkRow) === TILE.MILK;
            const milkMul = p.inMilk ? 0.6 : 1;
            const slowMul = p.slowTimer > 0 ? 0.5 : 1; // baratas e bactérias deixam o jogador lento
            const baconMul = p.starTimer > 0 ? 1.4 : 1; // com Bacon o herói fica mais rápido
            const maxSpeed = (input.run ? PHYSICS.RUN_SPEED : PHYSICS.WALK_SPEED) * slowMul * baconMul * milkMul;
            const accel = p.onGround ? PHYSICS.ACCEL_GROUND : PHYSICS.ACCEL_AIR;
            const canMoveHoriz = !(p.crouching && p.onGround);

            if (canMoveHoriz && input.left && !input.right) {
                p.vx -= accel * dt;
                if (p.vx < -maxSpeed) p.vx = -maxSpeed;
                p.facing = -1;
            } else if (canMoveHoriz && input.right && !input.left) {
                p.vx += accel * dt;
                if (p.vx > maxSpeed) p.vx = maxSpeed;
                p.facing = 1;
            } else {
                if (p.crouching && p.onGround && Math.abs(p.vx) < 15) {
                    if (input.left && !input.right) p.facing = -1;
                    if (input.right && !input.left) p.facing = 1;
                }
                const decel = p.onGround ? PHYSICS.FRICTION : PHYSICS.FRICTION * 0.35;
                if (p.vx > 0) {
                    p.vx = Math.max(0, p.vx - decel * dt);
                } else if (p.vx < 0) {
                    p.vx = Math.min(0, p.vx + decel * dt);
                }
            }

            // Coyote time e Jump buffer
            if (p.onGround) {
                p.coyoteTimer = PHYSICS.COYOTE_TIME;
            } else {
                p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
            }

            if (input.jumpPressed) {
                p.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
                input.jumpPressed = false;
            } else {
                p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
            }

            // Nadando no leite: cada toque em pular dá uma braçada para cima
            if (p.inMilk && p.jumpBufferTimer > 0) {
                p.vy = -170;
                p.jumpBufferTimer = 0;
                p.onGround = false;
                sound.jump(p.isBig);
            }

            if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
                const speedRatio = Math.abs(p.vx) / PHYSICS.RUN_SPEED;
                // Lento (barata, rato ou bactéria): o pulo sai mais baixo (70% da força)
                const slowJumpMul = p.slowTimer > 0 ? 0.7 : 1;
                p.vy = (PHYSICS.JUMP_VELOCITY + PHYSICS.RUN_JUMP_BONUS * speedRatio) * slowJumpMul;
                p.onGround = false;
                p.coyoteTimer = 0;
                p.jumpBufferTimer = 0;
                sound.jump(p.isBig);
            }

            if (!input.jump && p.vy < -220) {
                p.vy += PHYSICS.GRAVITY * 1.45 * dt;
            }

            // No leite o herói afunda devagar
            p.vy = Math.min(p.inMilk ? 80 : PHYSICS.MAX_FALL_SPEED, p.vy + PHYSICS.GRAVITY * (p.inMilk ? 0.3 : 1) * dt);
            // Nadando: segurar pular sobe, segurar para baixo afunda
            if (p.inMilk) {
                if (input.jump) p.vy -= 700 * dt;
                if (input.down) p.vy += 500 * dt;
                p.vy = Math.max(-170, Math.min(120, p.vy));
            }

            const hitX = moveEntityX(p, dt);
            if (hitX) p.vx = 0;
            moveEntityY(p, dt, true);
            resolveLogs(p);

            // Água de esgoto mata na hora
            const waterCol = Math.floor((p.x + p.w / 2) / TILE_SIZE);
            const waterRow = Math.floor((p.y + p.h - 4) / TILE_SIZE);
            if (getTile(waterCol, waterRow) === TILE.WATER) killPlayer();

            if (game.stage.isBossStage) {
                const arenaStartX = game.stage.bossArenaStartCol * TILE_SIZE;
                if (!game.arenaLocked && p.x >= arenaStartX + 24) {
                    game.arenaLocked = true;
                    const bossTitle = game.boss ? game.boss.name + '!' : 'CHEFÃO!';
                    addFloatingText(p.x + 80, p.y - 30, bossTitle, '#f87171');
                }
                if (game.arenaLocked && p.x < arenaStartX) {
                    p.x = arenaStartX;
                    if (p.vx < 0) p.vx = 0;
                }
            }

            if (p.onGround && !p.crouching && Math.abs(p.vx) > 20) {
                p.animTimer += dt * (Math.abs(p.vx) / 36);
            } else {
                p.animTimer = 0;
            }

            if (p.y > VIEW_HEIGHT + 40) {
                killPlayer();
                return;
            }

            if (!game.stage.isBossStage) {
                const flagX = game.stage.flagCol * TILE_SIZE + 12;
                if (p.x + p.w >= flagX && p.x <= flagX + 16) {
                    if (p.crouching) {
                        p.y -= (46 - p.h);
                        p.h = 46;
                        p.crouching = false;
                    }
                    game.mode = 'stage_clear';
                    game.stateTimer = 2.6;
                    p.vx = 0;
                    p.vy = 0;
                    p.x = flagX - p.w + 6;
                    sound.flagpole();

                    const heightBonus = Math.max(200, Math.floor((12 * TILE_SIZE - p.y) * 5));
                    addScore(heightBonus, p.x, p.y - 10, true);
                }
            }
        }

