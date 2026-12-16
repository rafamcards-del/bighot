/*
 * screens.js - Mario Pig World
 * Telas, overlays, HUD, carregamento de fases e reinício (antiga seção 5)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 5. GERENCIAMENTO DE TELAS, REINÍCIO E TRANSIÇÕES
        // =====================================================================
        function hideAllOverlays() {
            startOverlay.classList.add('hidden');
            pauseOverlay.classList.add('hidden');
            stageOverlay.classList.add('hidden');
            gameOverOverlay.classList.add('hidden');
            victoryOverlay.classList.add('hidden');
        }

        function updateHUD() {
            hudScore.textContent = String(Math.floor(game.score)).padStart(6, '0');
            hudCoins.textContent = '🪙 ' + String(game.coins).padStart(2, '0');
            hudStage.textContent = String(game.stageIndex + 1);
            hudLives.textContent = '❤️ x' + game.lives;
            const t = Math.max(0, Math.ceil(game.timeLeft));
            hudTime.textContent = String(t).padStart(3, '0');
            if (t <= 30 && game.mode === 'playing') {
                hudTime.classList.add('time-low');
            } else {
                hudTime.classList.remove('time-low');
            }
        }

        function randomizeQuestionBlocks(grid, isBossStage = false) {
            const qBlocks = [];
            for (let r = 0; r < grid.length; r++) {
                for (let c = 0; c < grid[r].length; c++) {
                    const t = grid[r][c];
                    if (t === TILE.Q_COIN || t === TILE.Q_MUSHROOM || t === TILE.Q_SPATULA) {
                        grid[r][c] = TILE.Q_COIN;
                        qBlocks.push({r, c});
                    }
                }
            }

            for (let i = qBlocks.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                const tmp = qBlocks[i];
                qBlocks[i] = qBlocks[j];
                qBlocks[j] = tmp;
            }

            // Bacon: 1 por fase normal, dentro de uma das caixas ? (nunca em fase de boss)
            let first = 0;
            if (!isBossStage && qBlocks.length > 0) {
                grid[qBlocks[0].r][qBlocks[0].c] = TILE.Q_BACON;
                first = 1;
            }

            // Fases de Boss têm apenas 2 caixas de power-up; fases normais têm 3
            const powerupCount = isBossStage ? 2 : 3;
            for (let i = first; i < first + powerupCount && i < qBlocks.length; i++) {
                grid[qBlocks[i].r][qBlocks[i].c] = TILE.Q_MUSHROOM;
            }
        }

        function loadStage(stageIndex, keepPowerup = false) {
            const wasBig = keepPowerup && game.player ? game.player.isBig : false;
            const wasFire = keepPowerup && game.player ? game.player.isFire : false;

            game.stageIndex = stageIndex;
            game.stage = buildStageData(stageIndex);
            randomizeQuestionBlocks(game.stage.grid, game.stage.isBossStage);
            game.player = createPlayer(wasBig, wasFire);
            if (game.stage.arrivesByPipe) {
                const pipeCol = game.stage.startPipeCol ?? 3;
                game.player.x = (pipeCol + 1) * TILE_SIZE - game.player.w / 2;   // centro do cano
                startPipeArrival(game.player);
            }

            // Toras de cachorro-quente no rio (com inimigos em cima, se configurado)
            game.logs = [];
            for (const cfg of game.stage.floatingLogs || []) {
                const log = createFloatingLog(cfg);
                game.logs.push(log);
                (cfg.enemies || []).forEach((type, k) => {
                    const en = createEnemy(type, log.x + 12 + k * 40);
                    en.log = log;
                    en.y = log.y - en.h;
                    game.stage.enemies.push(en);
                });
            }
            game.timeLeft = game.stage.timeLimit;
            game.cameraX = 0;
            game.items = [];
            game.fireballs = [];
            game.particles = [];
            game.floatingTexts = [];
            game.blockBumps = [];
            game.powerupsSpawned = 0;
            game.flagY = 4 * TILE_SIZE + 8;
            game.boss = game.stage.isBossStage ? createBoss(game.stage) : null;
            game.bossFireballs = [];
            game.pipeHotdogs = [];
            game.flyingHotdogs = [];
            game.flyingHotdogTimer = 3.5;
            game.flyingHotdogWarnTimer = 0;
            game.flyingHotdogEchoes = [];
            game.arenaLocked = false;

            // Cachorros-quentes gigantes (estilo planta carnívora) escondidos nos canos
            const pipePositions = [];
            for (let r = 0; r < MAP_ROWS; r++) {
                for (let c = 0; c < game.stage.cols; c++) {
                    if (game.stage.grid[r][c] === TILE.PIPE_TL) {
                        pipePositions.push({col: c, row: r});
                    }
                }
            }
            if (pipePositions.length > 0) {
                const chosenIndices = pipePositions.length >= 3
                    ? [1, Math.min(pipePositions.length - 1, 3)]
                    : [0];
                const uniqueIndices = [...new Set(chosenIndices)];
                uniqueIndices.forEach((idx, i) => {
                    const pos = pipePositions[idx];
                    const baseY = pos.row * TILE_SIZE;
                    game.pipeHotdogs.push({
                        x: pos.col * TILE_SIZE + 14,
                        y: baseY,
                        w: 36,
                        h: 46,
                        baseY,
                        topY: baseY - 44,
                        state: 'hidden',
                        timer: 0.9 + i * 0.7,
                        animTimer: 0
                    });
                });
            }

            updateHUD();
        }

        function showStageIntro(stageIndex, keepPowerup = false) {
            loadStage(stageIndex, keepPowerup);
            hideAllOverlays();
            stageOverlayTitle.textContent = 'FASE ' + (stageIndex + 1);
            stageOverlayDesc.textContent = game.stage.name;
            stageOverlayLives.textContent = '❤️ VIDAS: ' + game.lives;
            stageOverlay.classList.remove('hidden');
            game.mode = 'intro';
            game.stateTimer = 1.65;
        }

        // Verdadeiro se existe uma fase depois da atual (usa o total de fases registradas)
        function hasNextStage() {
            return game.stageIndex + 1 < window.GAME_STAGES.length;
        }

        function startNewGame() {
            sound.init();
            game.score = 0;
            game.coins = 0;
            game.lives = 3;
            btnPause.textContent = '⏸ PAUSAR';
            showStageIntro(0, false);
        }

        function togglePause() {
            if (game.mode === 'playing') {
                game.mode = 'paused';
                pauseOverlay.classList.remove('hidden');
                btnPause.textContent = '▶ VOLTAR';
            } else if (game.mode === 'paused') {
                game.mode = 'playing';
                pauseOverlay.classList.add('hidden');
                btnPause.textContent = '⏸ PAUSAR';
            }
        }

        function resetInputs() {
            input.left = false;
            input.right = false;
            input.down = false;
            input.jump = false;
            input.jumpPressed = false;
            input.run = false;
            input.firePressed = false;
        }

