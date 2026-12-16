/*
 * level-builder.js - Mario Pig World
 * Construção de dados de fase: grades, canos, escadas (antiga seção 3)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 3. CONSTRUÇÃO DAS 8 FASES (MUNDOS 1 E 2)
        // =====================================================================
        function createEmptyGrid(cols) {
            const grid = [];
            for (let r = 0; r < MAP_ROWS; r++) {
                grid.push(new Array(cols).fill(TILE.EMPTY));
            }
            return grid;
        }

        function fillGround(grid, startCol, endCol) {
            for (let c = startCol; c <= endCol; c++) {
                grid[12][c] = TILE.GROUND;
                grid[13][c] = TILE.GROUND;
            }
        }

        function addPipe(grid, col, height) {
            const topRow = 12 - height;
            grid[topRow][col] = TILE.PIPE_TL;
            grid[topRow][col + 1] = TILE.PIPE_TR;
            for (let r = topRow + 1; r < 12; r++) {
                grid[r][col] = TILE.PIPE_BL;
                grid[r][col + 1] = TILE.PIPE_BR;
            }
        }

        function addStairs(grid, startCol, height, ascending = true) {
            for (let step = 0; step < height; step++) {
                const col = startCol + step;
                const h = ascending ? step + 1 : height - step;
                for (let r = 12 - h; r < 12; r++) {
                    grid[r][col] = TILE.HARD;
                }
            }
        }

        // Id exibido no HUD: mundo-fase, com 4 fases por mundo (1-1, 1-2, 1-3, 1-4, 2-1...)
        // Quantas fases cada mundo tem (4 em cada mundo: 1-1, 1-2, 1-3 e o boss 1-4)
        const WORLD_SIZES = [4, 4, 4];

        function stageIdFor(stageIndex) {
            let rest = stageIndex;
            for (let w = 0; w < WORLD_SIZES.length; w++) {
                if (rest < WORLD_SIZES[w]) return `${w + 1}-${rest + 1}`;
                rest -= WORLD_SIZES[w];
            }
            // Mundos além dos listados têm 4 fases
            return `${WORLD_SIZES.length + Math.floor(rest / 4) + 1}-${(rest % 4) + 1}`;
        }

        function buildStageData(stageIndex) {
            const builders = window.GAME_STAGES || [];
            const builder = builders[stageIndex];
            // Sem fallback silencioso: um índice errado precisa aparecer como erro
            if (typeof builder !== 'function') {
                throw new Error(`Fase de índice ${stageIndex} não existe. Fases registradas: ${builders.length}.`);
            }
            return builder(stageIdFor(stageIndex));
        }


