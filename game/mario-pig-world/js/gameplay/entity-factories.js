/*
 * entity-factories.js - Mario Pig World
 * Fábricas de entidades: boss, inimigo e jogador (antiga seção 3 e 4)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function createBoss(stage) {
            const cfg = stage.bossConfig || {};
            const hp = cfg.hp || 8;
            const spawnCol = (stage.bossArenaEndCol || 73) - 6;
            const baseSpeed = cfg.baseSpeed || 95;
            const scale = cfg.scale || 1;
            return {
                name: cfg.name || 'REI BRASA',
                x: spawnCol * TILE_SIZE,
                y: 12 * TILE_SIZE - Math.round(64 * scale),
                w: Math.round(58 * scale),
                h: Math.round(64 * scale),
                scale,
                vx: -baseSpeed,
                vy: 0,
                facing: -1,
                hp,
                maxHp: hp,
                baseSpeed,
                enragedSpeed: cfg.enragedSpeed || 150,
                enrageThreshold: cfg.enrageThreshold || 4,
                doubleShot: !!cfg.doubleShot,
                isFinalBoss: !!cfg.isFinalBoss,
                style: cfg.style || 'fire',
                look: cfg.look || 'chef',
                attack: null,
                attackCooldown: 1.2,
                onGround: false,
                hurtTimer: 0,
                jumpTimer: 2.0,
                shootTimer: 1.8,
                animTimer: 0,
                state: 'active',
                minX: (stage.bossArenaStartCol + 1) * TILE_SIZE,
                maxX: (stage.bossArenaEndCol - 2) * TILE_SIZE - 10
            };
        }

        function createEnemy(type, x, opts = {}) {
            // Touros (koopa) em escala 1,5: mesmo tamanho de desenho do segundo boss
            const bullScale = type === 'koopa' ? 1.5 : 1;
            const h = type === 'koopa' ? Math.round(38 * bullScale) : 30;
            const en = {
                type,
                x,
                y: 12 * TILE_SIZE - h,
                w: type === 'koopa' ? Math.round(28 * bullScale) : 28,
                h,
                vx: type === 'koopa' ? -72 : -62,
                vy: 0,
                state: 'walk',
                deadTimer: 0,
                animTimer: Math.random() * 5,
                onGround: false,
                eggCooldown: 0
            };
            if (type === 'rat' || type === 'roach') {
                // Esgoto: pequenos, andam no chão; pisar derrota, encostar só deixa lento
                // Ratos: dobro do tamanho antigo (24x22 -> 48x44)
                en.w = type === 'rat' ? 48 : 28;
                en.h = type === 'rat' ? 44 : 22;
                en.y = 12 * TILE_SIZE - en.h;
                en.vx = type === 'rat' ? -64 : -48;
            }
            if (type === 'flying_chicken') {
                // Nasce no ar, voando; perde as asas ao ser pisado e vira andarilho
                en.vx = -70;
                en.y = 5 * TILE_SIZE;
                en.baseY = en.y;
                en.wings = true;
                en.flyPhase = Math.random() * 6;
            }
            if (opts.flies) {
                // Inseto voador (asas): voa em onda e perde as asas ao ser pisado
                en.wings = true;
                en.baseY = opts.flyY !== undefined ? opts.flyY : 190;
                en.y = en.baseY;
                en.flyPhase = Math.random() * 6;
            }
            return en;
        }

        function createPlayer(isBig = false, isFire = false) {
            const h = isBig ? 46 : 30;
            return {
                x: 3 * TILE_SIZE,
                y: 12 * TILE_SIZE - h,
                w: 24,
                h,
                vx: 0,
                vy: 0,
                facing: 1,
                onGround: false,
                coyoteTimer: 0,
                jumpBufferTimer: 0,
                isBig,
                isFire,
                crouching: false,
                invincibleTimer: 0,
                starTimer: 0,
                slowTimer: 0,
                warpIn: 0,
                fireCooldown: 0,
                animTimer: 0,
                dead: false
            };
        }

