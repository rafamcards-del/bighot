/*
 * update-items.js - Mario Pig World
 * Atualização de itens e bolas de fogo (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function updateItems(dt) {
            const p = game.player;
            updateBaconBadge();
            updateSlowBadge();
            for (let i = game.items.length - 1; i >= 0; i--) {
                const it = game.items[i];

                if (it.emerging) {
                    it.y -= 55 * dt;
                    if (it.y <= it.targetY) {
                        it.y = it.targetY;
                        it.emerging = false;
                    }
                } else if (it.type !== 'spatula') {
                    it.vy = Math.min(PHYSICS.MAX_FALL_SPEED, it.vy + PHYSICS.GRAVITY * dt);
                    const hitX = moveEntityX(it, dt);
                    if (hitX) it.vx = -it.vx;
                    moveEntityY(it, dt, false);
                }

                if (it.y > VIEW_HEIGHT + 60) {
                    game.items.splice(i, 1);
                    continue;
                }

                if (!p.dead && rectsOverlap(p, it)) {
                    if (it.type === 'spatula') {
                        if (!p.isBig) {
                            p.y -= (46 - p.h);
                            p.h = 46;
                            p.isBig = true;
                        }
                        p.isFire = true;
                        sound.powerup();
                        addScore(1000, it.x, it.y, true);
                        addFloatingText(p.x + p.w / 2, p.y - 14, 'ESPÁTULA!', '#ffffff');
                    } else if (it.type === 'bacon') {
                        p.starTimer = BACON_DURATION;
                        sound.powerup();
                        addScore(1000, it.x, it.y, true);
                        addFloatingText(p.x + p.w / 2, p.y - 14, 'BACON!', '#fb7185');
                    } else {
                        if (!p.isBig) {
                            p.y -= (46 - p.h);
                            p.h = 46;
                            p.isBig = true;
                        }
                        sound.powerup();
                        addScore(1000, it.x, it.y, true);
                        addFloatingText(p.x + p.w / 2, p.y - 14, 'HOTDOG!', '#fde047');
                    }
                    game.items.splice(i, 1);
                }
            }
        }

        function updateFireballs(dt) {
            for (let i = game.fireballs.length - 1; i >= 0; i--) {
                const fb = game.fireballs[i];
                fb.life -= dt;
                fb.vy = Math.min(PHYSICS.MAX_FALL_SPEED, fb.vy + PHYSICS.GRAVITY * 0.9 * dt);

                const hitX = moveEntityX(fb, dt);
                const hitY = moveEntityY(fb, dt, false);

                if (hitY === 'bottom') {
                    fb.vy = -310;
                    fb.bounces++;
                }

                let exploded = hitX !== null || fb.life <= 0 || fb.bounces > 5 || fb.y > VIEW_HEIGHT + 30;

                if (!exploded) {
                    for (const en of game.stage.enemies) {
                        if (en.state === 'dead' || en.state === 'squashed') continue;
                        if (rectsOverlap(fb, en)) {
                            en.state = 'dead';
                            en.vy = -270;
                            en.vx = fb.vx > 0 ? 110 : -110;
                            en.deadTimer = 1.1;
                            sound.kick();
                            addScore(200, en.x, en.y);
                            exploded = true;
                            break;
                        }
                    }
                }

                if (!exploded && game.boss && game.boss.state === 'active') {
                    if (rectsOverlap(fb, game.boss)) {
                        damageBoss(1, fb.x, fb.y);
                        exploded = true;
                    }
                }

                if (!exploded && game.pipeHotdogs.length > 0) {
                    for (const ph of game.pipeHotdogs) {
                        if (ph.state === 'dead' || ph.y >= ph.baseY - 6) continue;
                        const visibleBox = {
                            x: ph.x + 2,
                            y: ph.y + 2,
                            w: ph.w - 4,
                            h: Math.max(0, ph.baseY - ph.y - 2)
                        };
                        if (rectsOverlap(fb, visibleBox)) {
                            ph.state = 'dead';
                            sound.kick();
                            addScore(200, ph.x + ph.w / 2, ph.y);
                            spawnFireParticles(ph.x + ph.w / 2, ph.y + 16, 10);
                            exploded = true;
                            break;
                        }
                    }
                }

                if (exploded) {
                    spawnFireParticles(fb.x + fb.w / 2, fb.y + fb.h / 2, 7);
                    game.fireballs.splice(i, 1);
                }
            }
        }

