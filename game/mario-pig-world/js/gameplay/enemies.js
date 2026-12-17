/*
 * enemies.js - Mario Pig World
 * Moedas e atualização dos inimigos (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function updateCoins() {
            const p = game.player;
            for (const c of game.stage.coins) {
                if (c.collected) continue;
                if (rectsOverlap(p, c)) {
                    c.collected = true;
                    addCoin(c.x, c.y);
                }
            }
        }

        function updateEnemies(dt) {
            const p = game.player;
            const enemies = game.stage.enemies;
            updateLogs(dt);

            for (let i = enemies.length - 1; i >= 0; i--) {
                const en = enemies[i];

                if (en.x > game.cameraX + VIEW_WIDTH + 120) continue;

                // Inimigo em cima de tora que afundou: some junto com ela
                if (en.log && en.log.gone && en.state === 'walk') {
                    en.log = null;
                    en.state = 'squashed';
                    en.deadTimer = 0.45;
                    en.vx = 0;
                }

                if (en.state === 'squashed') {
                    en.deadTimer -= dt;
                    if (en.deadTimer <= 0) enemies.splice(i, 1);
                    continue;
                }

                if (en.state === 'dead') {
                    en.vy += PHYSICS.GRAVITY * dt;
                    en.x += en.vx * dt;
                    en.y += en.vy * dt;
                    en.deadTimer -= dt;
                    if (en.deadTimer <= 0 || en.y > VIEW_HEIGHT + 80) {
                        enemies.splice(i, 1);
                    }
                    continue;
                }

                en.animTimer += dt * 7;

                // Vaca bípede: para quando o herói está na frente dela e atira leite em linha reta
                if (en.type === 'cow' && en.state === 'walk' && en.onGround) {
                    en.shootCd = Math.max(0, (en.shootCd || 0) - dt);
                    const dxCow = (game.player.x + game.player.w / 2) - (en.x + en.w / 2);
                    const dyCow = Math.abs(game.player.y - en.y);
                    if (!game.player.dead && Math.abs(dxCow) < 420 && dyCow < 120) {
                        en.facing = dxCow > 0 ? 1 : -1;
                        // anda em direção ao herói até ficar a distância de tiro
                        en.vx = Math.abs(dxCow) > 150 ? en.facing * 50 : 0;
                        if (en.shootCd <= 0) {
                            // alterna: garrafa reta, depois garrafa arremessada em arco
                            en.lobNext = !en.lobNext;
                            const lob = en.lobNext;
                            game.bossFireballs.push({
                                x: en.facing > 0 ? en.x + en.w : en.x - 14,
                                // garrafa reta: em pé, com a base no chão; arremessada: sai da altura do ombro
                                y: lob ? en.y + 30 : en.y + en.h - 16,
                                w: 14,
                                h: lob ? 10 : 16,
                                vx: en.facing * (lob ? 240 : 220),
                                vy: lob ? -560 : 0,
                                milk: true,
                                bottle: true,
                                lob,
                                life: 3
                            });
                            en.shootCd = 2.2;
                            sound.bump();
                        }
                    } else if (en.vx === 0) {
                        en.vx = (en.facing || -1) * 40;
                    } else {
                        en.facing = en.vx > 0 ? 1 : -1;
                    }
                }

                // Touro de curral: quando o herói chega perto, avança para cima dele
                if (en.rush && en.state === 'walk' && en.onGround) {
                    const dxRush = (game.player.x + game.player.w / 2) - (en.x + en.w / 2);
                    const near = !game.player.dead && Math.abs(dxRush) < BULL_RUSH_RANGE
                        && Math.abs(game.player.y - en.y) < 90;
                    if (near) {
                        en.vx = Math.sign(dxRush) * BULL_RUSH_SPEED;
                        en.rushing = true;
                    } else if (en.rushing) {
                        en.rushing = false;
                        en.vx = Math.sign(en.vx || -1) * BULL_WALK_SPEED;
                    }
                }

                // Frango voador (com asas): voa em onda, sem gravidade
                // Em cima de tora: anda na tora e acompanha quando ela afunda
                const riding = !!(en.log && !en.log.gone);
                const flying = !riding && (!!en.wings || !!en.swims);
                if (riding) {
                    en.y = en.log.y - en.h;
                    en.vy = 0;
                    en.onGround = true;
                } else if (flying) {
                    if (en.swims) {
                        // Aceleram em direção ao herói quando ele está perto (cruzeiro quando longe)
                        const hero = game.player;
                        const dxS = (hero.x + hero.w / 2) - (en.x + en.w / 2);
                        const dyS = (hero.y + hero.h / 2) - (en.baseY + en.h / 2);
                        if (Math.abs(dxS) < 320 && !hero.dead) {
                            en.vx = Math.sign(dxS || 1) * PHYSICS.RUN_SPEED;
                            en.baseY += Math.sign(dyS) * Math.min(Math.abs(dyS), 120 * dt);
                            en.baseY = Math.max(32, Math.min(11 * TILE_SIZE - en.h, en.baseY));
                        } else {
                            en.vx += (en.cruiseVx - en.vx) * Math.min(1, dt * 2);
                        }
                    }
                    const swimming = !!en.swims;
                    en.flyPhase += dt * (swimming ? 1.4 : 2.6);
                    en.y = en.baseY + Math.sin(en.flyPhase) * (swimming ? 22 : 34);
                    en.vy = 0;
                    // Barata voadora: se o herói passa por baixo, perde as asas e cai em cima dele
                    if (en.type === 'roach') {
                        const pcxR = p.x + p.w / 2;
                        const ecxR = en.x + en.w / 2;
                        if (!p.dead && Math.abs(pcxR - ecxR) < (en.w + p.w) / 2 - 4 && p.y > en.y && p.y - en.y < 230) {
                            en.wings = false;
                            en.dropped = true;
                            sound.bump();
                        }
                    }
                    // Frango voador: se o herói passa por baixo dele, solta um ovo na cabeça
                    if (en.type === 'flying_chicken') {
                        en.eggCooldown = Math.max(0, en.eggCooldown - dt);
                        const pcx = p.x + p.w / 2;
                        const ecx = en.x + en.w / 2;
                        if (en.eggCooldown <= 0 && !p.dead && Math.abs(pcx - ecx) < 18 && p.y > en.y + en.h) {
                            game.bossFireballs.push({
                                x: ecx - 7,
                                y: en.y + en.h,
                                w: 14,
                                h: 16,
                                vx: 0,
                                vy: 0,
                                egg: true,
                                life: 4
                            });
                            en.eggCooldown = 1.6;
                            sound.bump();
                        }
                    }
                } else {
                    en.vy = Math.min(PHYSICS.MAX_FALL_SPEED, en.vy + PHYSICS.GRAVITY * dt);
                }

                const hitX = moveEntityX(en, dt);
                if (hitX) {
                    en.vx = -en.vx;
                    if (en.state === 'shell_slide') sound.bump();
                }
                if (!flying && !riding) moveEntityY(en, dt, false);
                if (en.dropped && en.onGround) en.dropped = false;
                if (en.dropped && en.y > VIEW_HEIGHT) {
                    enemies.splice(i, 1);
                    continue;
                }

                if (riding) {
                    const log = en.log;
                    if (en.x < log.x || en.x + en.w > log.x + log.w) {
                        en.vx = -en.vx;
                        en.x = Math.min(Math.max(en.x, log.x), log.x + log.w - en.w);
                    }
                }

                // Evita que inimigos caminhando caiam em precipícios, fazendo-os voltar na beira
                if (en.onGround && en.state === 'walk' && en.vx !== 0 && !hitX && !riding) {
                    const lookAheadX = en.vx > 0 ? en.x + en.w + 2 : en.x - 2;
                    const checkCol = Math.floor(lookAheadX / TILE_SIZE);
                    const belowRow = Math.floor((en.y + en.h + 2) / TILE_SIZE);
                    if (!isSolidTile(getTile(checkCol, belowRow))) {
                        en.vx = -en.vx;
                    }
                }

                if (en.y > VIEW_HEIGHT + 60) {
                    enemies.splice(i, 1);
                    continue;
                }

                // Casco deslizante derrota outros inimigos
                if (en.state === 'shell_slide') {
                    for (const other of enemies) {
                        if (other === en || other.state === 'dead' || other.state === 'squashed') continue;
                        if (rectsOverlap(en, other)) {
                            other.state = 'dead';
                            other.vy = -260;
                            other.vx = en.vx > 0 ? 120 : -120;
                            other.deadTimer = 1.1;
                            sound.kick();
                            addScore(200, other.x, other.y);
                        }
                    }
                }

                // Interação com o jogador
                if (!p.dead && rectsOverlap(p, en) && p.starTimer > 0) {
                    defeatEnemyByBacon(en, p);
                    continue;
                }
                if (!p.dead && rectsOverlap(p, en)) {
                    // Chama com pernas: não pode ser pisada, qualquer contato machuca
                    if (en.type === 'flame') {
                        hurtPlayer();
                        continue;
                    }

                    const playerBottom = p.y + p.h;
                    const enemyMidY = en.y + en.h * 0.55;
                    const isStomp = p.vy > 0 && playerBottom <= enemyMidY + 12;

                    if (isStomp) {
                        p.vy = -370;
                        if (en.wings) {
                            // Como o Paratroopa: a primeira pisada tira as asas
                            en.wings = false;
                            en.vy = 0;
                            p.vy = -430;
                            sound.stomp();
                            addScore(100, en.x, en.y);
                        } else if (en.type === 'ketchup' || en.type === 'mustard' || en.type === 'flying_chicken' || en.type === 'rat' || en.type === 'roach' || en.type === 'sundae' || en.type === 'cow' || en.type === 'seabull' || en.type === 'seacow') {
                            en.state = 'squashed';
                            en.deadTimer = 0.45;
                            en.vx = 0;
                            sound.stomp();
                            addScore(100, en.x, en.y);
                        } else if (en.type === 'koopa') {
                            if (en.state === 'walk') {
                                en.state = 'shell';
                                en.vx = 0;
                                en.y += (en.h - 24);
                                en.h = 24;
                                sound.stomp();
                                addScore(100, en.x, en.y);
                            } else if (en.state === 'shell') {
                                en.state = 'shell_slide';
                                en.vx = p.x + p.w / 2 < en.x + en.w / 2 ? 320 : -320;
                                sound.kick();
                                addScore(200, en.x, en.y);
                            } else if (en.state === 'shell_slide') {
                                en.state = 'shell';
                                en.vx = 0;
                                sound.stomp();
                            }
                        }
                    } else if (en.type === 'roach' && en.dropped) {
                        hurtPlayer();          // barata que caiu das asas machuca quando cai em cima
                    } else if (en.type === 'sundae') {
                        applyFreeze();        // pote de sorvete: não machuca, congela
                    } else if (en.type === 'rat') {
                        // rato: encostar não machuca nem deixa lento
                    } else if (en.type === 'roach') {
                        applySlowdown();
                    } else {
                        if (en.state === 'shell') {
                            en.state = 'shell_slide';
                            en.vx = p.x + p.w / 2 < en.x + en.w / 2 ? 320 : -320;
                            en.x += en.vx > 0 ? 8 : -8;
                            sound.kick();
                            addScore(100, en.x, en.y);
                        } else {
                            hurtPlayer();
                        }
                    }
                }
            }
        }


// --- Toras de cachorro-quente flutuando no esgoto ---
const BULL_RUSH_RANGE = 260;   // distância horizontal que faz o touro avançar
const BULL_RUSH_SPEED = 190;
const BULL_WALK_SPEED = 72;
const LOG_SINK_SPEED = 9;          // px/s quando alguém está em cima
const LOG_RISE_SPEED = 30;         // px/s para voltar à altura original
const WATER_TOP_Y = 12 * TILE_SIZE; // superfície da água

function createFloatingLog(cfg) {
    return {
        x: cfg.col * TILE_SIZE + 2,
        y: WATER_TOP_Y - 16,
        w: cfg.cols * TILE_SIZE - 4,
        h: 16,
        sinking: false,
        gone: false
    };
}

function updateLogs(dt) {
    if (!game.logs || game.logs.length === 0) return;
    for (const log of game.logs) {
        if (log.baseY === undefined) log.baseY = log.y;
        // 'contact' é renovado a cada quadro em que o herói está em cima do tronco
        if (log.contact > 0) {
            log.contact -= dt;
            log.sinking = true;
        } else {
            log.sinking = false;
        }
        if (log.sinking) {
            log.y += LOG_SINK_SPEED * dt;
        } else if (log.y > log.baseY) {
            log.y = Math.max(log.baseY, log.y - LOG_RISE_SPEED * dt);   // sobe de volta
        }
        if (log.y > WATER_TOP_Y + 6) log.gone = true;
    }
    game.logs = game.logs.filter((l) => !l.gone);
}
