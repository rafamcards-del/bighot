/*
 * game-loop.js - Mario Pig World
 * Redimensionamento, loop principal e inicialização (antiga seção 10)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 10. REDIMENSIONAMENTO E LOOP PRINCIPAL
        // =====================================================================
        function resizeCanvas() {
            canvas.width = VIEW_WIDTH;
            canvas.height = VIEW_HEIGHT;
            ctx.imageSmoothingEnabled = false;
        }

        let lastTimestamp = 0;
        let initialized = false;

        function gameLoop(timestamp) {
            const rawDt = (timestamp - lastTimestamp) / 1000;
            lastTimestamp = timestamp;
            const dt = Math.min(0.05, Math.max(0, rawDt || 0.016));

            // Depois de um erro bloqueante o jogo fica parado (mode 'error') até o reinício
            if (game.mode !== 'error') {
                try {
                    updateGame(dt);
                    render();
                    if (game.mode === 'start') {
                        drawHeroPreview();
                    }
                } catch (err) {
                    reportGameError(`loop principal (fase ${game.stage ? game.stage.id : '?'}, modo ${game.mode})`, err);
                }
            }

            requestAnimationFrame(gameLoop);
        }

        // Confere as fases registradas e mostra um aviso (sem parar o jogo) se houver problemas
        function runStartupChecks() {
            try {
                const problems = validateAllStages();
                if (problems.length > 0) {
                    reportGameError(
                        `verificação das fases (${problems.length} problema(s))`,
                        problems.join('\n'),
                        { blocking: false }
                    );
                }
            } catch (err) {
                reportGameError('verificação das fases', err, { blocking: false });
            }
        }

        function initGame() {
            if (initialized) return;
            initialized = true;
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);
            setupControls();
            runStartupChecks();
            try {
                loadStage(0, false);
                game.mode = 'start';
                drawHeroPreview();
            } catch (err) {
                // Mesmo com erro na primeira fase, o loop precisa rodar para mostrar o aviso
                reportGameError('carregar a primeira fase', err);
            }
            lastTimestamp = performance.now();
            requestAnimationFrame(gameLoop);
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initGame);
        } else {
            initGame();
        }
