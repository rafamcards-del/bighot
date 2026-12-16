/*
 * boss.js - Mario Pig World
 * Lógica dos bosses e suas bolas de fogo (antiga seção 7)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function damageBoss(amount, hitX, hitY) {
            const b = game.boss;
            if (!b || b.state !== 'active' || b.hurtTimer > 0) return;

            b.hp = Math.max(0, b.hp - amount);
            b.hurtTimer = 0.45;
            sound.bossHit();
            spawnFireParticles(hitX, hitY, 10);
            addScore(amount * 250, hitX, hitY - 12, true);

            if (b.hp <= 0) {
                b.state = 'defeated';
                b.vx = 0;
                b.vy = -340;
                game.bossFireballs = [];
                sound.bossDefeat();
                addScore(5000, b.x + b.w / 2, b.y, true);
                addFloatingText(b.x + b.w / 2, b.y - 26, 'CHEFÃO DERROTADO!', '#4ade80');
                spawnFireParticles(b.x + b.w / 2, b.y + b.h / 2, 24);
                game.mode = 'boss_defeated';
                game.stateTimer = 2.6;
            }
        }

        // Inteligência de plataforma: o boss persegue o herói, para na beirada e só pula
        // quando o pulo calculado cai em cima da plataforma onde o herói está.
        function bossFrontStatus(b, dir) {
            const frontX = dir > 0 ? b.x + b.w + 2 : b.x - 2;
            const col = Math.floor(frontX / TILE_SIZE);
            const footRow = Math.floor((b.y + b.h + 4) / TILE_SIZE);
            const bodyRow = Math.floor((b.y + b.h - 12) / TILE_SIZE);
            return {
                ledge: !isSolidTile(getTile(col, footRow)),
                wall: isSolidTile(getTile(col, bodyRow))
            };
        }

        // Pulo calculado: sobe o suficiente para passar a altura do herói e cai em cima dele
        function bossTryJump(b, p, enraged) {
            if (b.hopCooldown > 0 || p.dead || !p.onGround) return false;
            const G = PHYSICS.GRAVITY;
            const dx = (p.x + p.w / 2) - (b.x + b.w / 2);
            const rise = (b.y + b.h) - (p.y + p.h);       // > 0: herói está num nível mais alto
            if (rise < 30 || Math.abs(dx) > 340) return false;
            const clearance = 40;
            const vy0 = -Math.sqrt(2 * G * (rise + clearance));
            const T = (-vy0 / G) + Math.sqrt(2 * clearance / G);
            const vx = dx / T;
            if (Math.abs(vx) > (enraged ? 330 : 300)) return false;  // longe demais para pular daqui
            b.vy = vy0;
            b.vx = vx;
            b.onGround = false;
            b.hopCooldown = 0.5;
            sound.bump();
            return true;
        }

        // Anda atrás do herói; não cai da beirada (a não ser que o herói esteja abaixo)
        function bossWalkAI(b, p, moveSpeed) {
            const dx = (p.x + p.w / 2) - (b.x + b.w / 2);
            if (Math.abs(dx) < 14) { b.vx = 0; return; }
            const dir = dx > 0 ? 1 : -1;
            const heroBelow = p.y > b.y + 40;
            const front = bossFrontStatus(b, dir);
            if ((front.ledge && !heroBelow) || front.wall) { b.vx = 0; return; }
            b.vx = dir * moveSpeed;
        }

        function bossStopAtLedge(b, p) {
            if (b.vx === 0) return;
            const dir = b.vx > 0 ? 1 : -1;
            const front = bossFrontStatus(b, dir);
            const heroBelow = p.y > b.y + 40;
            if ((front.ledge && !heroBelow) || front.wall) b.vx = 0;
        }

        function updateBoss(dt) {
            const b = game.boss;
            const p = game.player;
            if (!b || b.state !== 'active') return;

            if (!game.arenaLocked && p.x < (game.stage.bossArenaStartCol - 4) * TILE_SIZE) {
                return;
            }

            const enraged = b.hp <= b.enrageThreshold;
            const moveSpeed = enraged ? b.enragedSpeed : b.baseSpeed;

            b.animTimer += dt * (enraged ? 11 : 7);
            b.hopCooldown = Math.max(0, (b.hopCooldown || 0) - dt);
            if (b.hurtTimer > 0) b.hurtTimer = Math.max(0, b.hurtTimer - dt);

            b.facing = (p.x + p.w / 2) < (b.x + b.w / 2) ? -1 : 1;

            if (b.style === 'fork') {
                updateForkBoss(b, p, dt, enraged);
                if (!b.attack && b.onGround && !bossTryJump(b, p, enraged)) {
                    bossStopAtLedge(b, p);
                }
            } else if (b.onGround && !bossTryJump(b, p, enraged)) {
                bossWalkAI(b, p, moveSpeed);
            }

            b.x += b.vx * dt;
            if (b.x < b.minX) {
                b.x = b.minX;
                b.vx = moveSpeed;
            } else if (b.x > b.maxX) {
                b.x = b.maxX;
                b.vx = -moveSpeed;
            }


            b.vy = Math.min(PHYSICS.MAX_FALL_SPEED, b.vy + PHYSICS.GRAVITY * dt);
            moveEntityY(b, dt, false);

            b.shootTimer -= dt;
            if ((b.style === 'fire' || b.style === 'sauce') && b.shootTimer <= 0 && game.arenaLocked) {
                b.shootTimer = enraged ? 1.3 : 2.05;
                sound.bossShoot();
                const speed = enraged ? 285 : 230;
                const shootX = b.facing < 0 ? b.x - 14 : b.x + b.w;
                if (b.doubleShot) {
                    game.bossFireballs.push({
                        x: shootX,
                        y: b.y + 30,
                        w: 18,
                        h: 14,
                        vx: b.facing * speed,
                        vy: 15,
                        life: 3.5,
                        sauce: b.style === 'sauce'
                    });
                    game.bossFireballs.push({
                        x: shootX,
                        y: b.y + 12,
                        w: 18,
                        h: 14,
                        vx: b.facing * (speed * 0.92),
                        vy: -75,
                        life: 3.5,
                        sauce: b.style === 'sauce'
                    });
                } else {
                    game.bossFireballs.push({
                        x: shootX,
                        y: b.y + 24,
                        w: 18,
                        h: 14,
                        vx: b.facing * speed,
                        vy: (p.y < b.y - 20) ? -45 : 0,
                        life: 3.5,
                        sauce: b.style === 'sauce'
                    });
                }
            }

            // Estilo 'egg': joga ovos (um ou dois de uma vez)
            if (b.style === 'egg' && b.shootTimer <= 0 && game.arenaLocked) {
                b.shootTimer = enraged ? 1.2 : 1.9;
                sound.bossShoot();
                throwEggs(b, p, enraged);
            }

            if (!p.dead && rectsOverlap(p, b)) {
                const playerBottom = p.y + p.h;
                const bossHeadZone = b.y + b.h * 0.42;
                const isStomp = p.vy > 0 && playerBottom <= bossHeadZone + 14;

                if (p.starTimer > 0) {
                    damageBoss(1, b.x + b.w / 2, b.y);
                } else if (isStomp) {
                    p.vy = -440;
                    p.y = b.y - p.h - 1;
                    damageBoss(2, b.x + b.w / 2, b.y);
                } else if (b.hurtTimer <= 0) {
                    hurtPlayer();
                }
            }
        }

        // Ataques corpo a corpo do Boi-Cozinheiro (style 'fork'):
        //  - garfo: fica parado, levanta o garfo e dá um golpe curto à frente;
        //  - chifrada: abaixa a cabeça e dispara para frente em alta velocidade.
        const FORK_BOSS = {
            attackRange: 110,
            chargeMaxDist: 380,
            forkWindup: 0.5,
            forkSwing: 0.3,
            forkLength: 52,
            chargeWindup: 0.7,
            chargeTime: 0.75,
            chargeSpeed: 360,
            chargeSpeedEnraged: 440,
            recover: 1.4,
            recoverEnraged: 0.9,
            walkSpeed: 70,
            walkSpeedEnraged: 110
        };

        function forkHitbox(b) {
            const len = FORK_BOSS.forkLength;
            return {
                x: b.facing > 0 ? b.x + b.w - 6 : b.x - len + 6,
                y: b.y + 18,
                w: len,
                h: 26
            };
        }

        function updateForkBoss(b, p, dt, enraged) {
            const cfg = FORK_BOSS;
            const recoverTime = enraged ? cfg.recoverEnraged : cfg.recover;
            b.attackCooldown = Math.max(0, b.attackCooldown - dt);

            const a = b.attack;
            const dist = Math.abs((p.x + p.w / 2) - (b.x + b.w / 2));

            if (!a) {
                if (b.attackCooldown <= 0 && b.onGround && !p.dead) {
                    if (dist <= cfg.attackRange) {
                        b.attack = { kind: 'fork', phase: 'windup', t: cfg.forkWindup, hit: false };
                        return;
                    }
                    // Fora do alcance do garfo, mas não longe demais: chifrada
                    if (dist > cfg.attackRange && dist <= cfg.chargeMaxDist) {
                        b.attack = { kind: 'charge', phase: 'windup', t: cfg.chargeWindup, dir: b.facing };
                        return;
                    }
                }
                // Sem ataque: anda devagar em direção ao jogador
                b.vx = b.facing * (enraged ? cfg.walkSpeedEnraged : cfg.walkSpeed);
                return;
            }

            if (a.kind === 'fork') {
                b.vx = 0;
                a.t -= dt;
                if (a.phase === 'windup' && a.t <= 0) {
                    a.phase = 'swing';
                    a.t = cfg.forkSwing;
                    sound.bump();
                } else if (a.phase === 'swing') {
                    if (!a.hit && !p.dead && rectsOverlap(p, forkHitbox(b))) {
                        a.hit = true;
                        hurtPlayer();
                    }
                    if (a.t <= 0) {
                        b.attack = null;
                        b.attackCooldown = recoverTime;
                    }
                }
                return;
            }

            // chifrada
            if (a.phase === 'windup') {
                b.vx = 0;
                a.t -= dt;
                if (a.t <= 0) {
                    a.phase = 'charge';
                    a.t = cfg.chargeTime;
                    sound.kick();
                }
                return;
            }

            b.vx = a.dir * (enraged ? cfg.chargeSpeedEnraged : cfg.chargeSpeed);
            a.t -= dt;
            const hitWall = b.x <= b.minX + 1 || b.x >= b.maxX - 1;
            if (a.t <= 0 || hitWall) {
                b.attack = null;
                b.vx = 0;
                b.attackCooldown = recoverTime;
            }
        }

        // Ovos do Coronel Frango: fazem um arco e somem ao cair no chão ou numa parede
        function throwEggs(b, p, enraged) {
            const shootX = b.facing < 0 ? b.x - 14 : b.x + b.w;
            const shootY = b.y + 22;
            const targetX = p.x + p.w / 2;
            const groundTop = 12 * TILE_SIZE;   // chão: ovo cai até aqui
            const g = PHYSICS.GRAVITY * 0.85;   // gravidade própria do ovo
            // Mira: cada ovo cai onde o jogador estava, em um tempo de voo escolhido
            // Par = um ovo alto (tempo longo) e um ovo baixo (tempo curto)
            const pair = Math.random() < 0.45;
            const flights = pair ? [1.15, 0.7] : [0.95];
            for (const f of flights) {
                const T = enraged ? f * 0.85 : f;
                const vx = (targetX - shootX) / T;
                const vy = ((groundTop - 16) - shootY - 0.5 * g * T * T) / T;
                game.bossFireballs.push({
                    x: shootX,
                    y: shootY,
                    w: 14,
                    h: 16,
                    vx,
                    vy,
                    egg: true,
                    life: 4
                });
            }
        }

        function updateBossFireballs(dt) {
            const p = game.player;
            for (let i = game.bossFireballs.length - 1; i >= 0; i--) {
                const bf = game.bossFireballs[i];
                if (bf.egg || bf.lob) {
                    bf.vy += PHYSICS.GRAVITY * 0.85 * dt;
                }
                bf.x += bf.vx * dt;
                bf.y += bf.vy * dt;
                bf.life -= dt;

                // Garrafa reta: desliza em pé pelo chão e quebra ao bater num objeto
                if (bf.bottle && !bf.lob) {
                    const frontX = bf.vx > 0 ? bf.x + bf.w : bf.x;
                    const frontCol = Math.floor(frontX / TILE_SIZE);
                    const bodyRow = Math.floor((bf.y + bf.h / 2) / TILE_SIZE);
                    if (isSolidTile(getTile(frontCol, bodyRow))) {
                        spawnFireParticles(bf.x + bf.w / 2, bf.y + bf.h / 2, 6);
                        game.bossFireballs.splice(i, 1);
                        continue;
                    }
                }

                if (bf.egg || bf.lob) {
                    const cx = Math.floor((bf.x + bf.w / 2) / TILE_SIZE);
                    const cy = Math.floor((bf.y + bf.h / 2) / TILE_SIZE);
                    if (bf.y + bf.h >= 12 * TILE_SIZE || isSolidTile(getTile(cx, cy))) {
                        spawnFireParticles(bf.x + bf.w / 2, bf.y + bf.h / 2, 5);
                        game.bossFireballs.splice(i, 1);
                        continue;
                    }
                }

                if (!p.dead && rectsOverlap(p, bf)) {
                    // 1º acerto: deixa lento. Acerto enquanto já está lento: causa dano.
                    if (bf.sauce && game.player.slowTimer <= 0) applySlowdown();
                    else hurtPlayer();
                    spawnFireParticles(bf.x + bf.w / 2, bf.y + bf.h / 2, 6);
                    game.bossFireballs.splice(i, 1);
                    continue;
                }

                if (bf.life <= 0 || bf.x < game.cameraX - 40 || bf.x > game.cameraX + VIEW_WIDTH + 40) {
                    game.bossFireballs.splice(i, 1);
                }
            }
        }

