/*
 * effects.js - Mario Pig World
 * Textos flutuantes, pontuação, moedas e partículas (antiga seção 6)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        function addFloatingText(x, y, text, color = '#fde047') {
            game.floatingTexts.push({
                x,
                y,
                text,
                color,
                timer: 0.85
            });
        }

        function addScore(points, x, y, showText = true) {
            game.score += points;
            if (showText && x !== undefined && y !== undefined) {
                addFloatingText(x, y, '+' + points, '#ffffff');
            }
        }

        function addCoin(x, y) {
            sound.coin();
            game.coins++;
            addScore(100, x, y, true);
            if (game.coins >= 100) {
                game.coins -= 100;
                game.lives++;
                sound.oneUp();
                addFloatingText(x, y - 16, '1-UP!', '#4ade80');
            }
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI * 2 * i) / 6;
                game.particles.push({
                    x,
                    y,
                    vx: Math.cos(angle) * 90,
                    vy: Math.sin(angle) * 90 - 40,
                    size: 4,
                    color: '#fde047',
                    life: 0.35,
                    gravity: 320
                });
            }
        }

        function spawnBrickParticles(col, row) {
            const cx = col * TILE_SIZE + TILE_SIZE / 2;
            const cy = row * TILE_SIZE + TILE_SIZE / 2;
            const dirs = [
                {vx: -130, vy: -340},
                {vx: 130, vy: -340},
                {vx: -90, vy: -220},
                {vx: 90, vy: -220}
            ];
            dirs.forEach(d => {
                game.particles.push({
                    x: cx,
                    y: cy,
                    vx: d.vx,
                    vy: d.vy,
                    size: 9,
                    color: '#c2410c',
                    life: 0.75,
                    gravity: 1100
                });
            });
        }

        function spawnFireParticles(x, y, count = 8) {
            const colors = ['#fef08a', '#fb923c', '#ef4444'];
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = 50 + Math.random() * 110;
                game.particles.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 40,
                    size: 5,
                    color: colors[i % colors.length],
                    life: 0.35,
                    gravity: 250
                });
            }
        }

