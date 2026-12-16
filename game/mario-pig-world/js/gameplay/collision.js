/*
 * collision.js - Mario Pig World
 * Utilitários de colisão e tiles (antiga seção 6)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 6. UTILITÁRIOS DE COLISÃO, EFEITOS E ITENS
        // =====================================================================
        function isSolidTile(tile) {
            return tile !== TILE.EMPTY && tile !== TILE.WATER && tile !== TILE.MILK;
        }

        function getTile(col, row) {
            if (!game.stage) return TILE.EMPTY;
            if (row < 0) return TILE.EMPTY;
            if (row >= MAP_ROWS) return TILE.EMPTY;
            if (col < 0 || col >= game.stage.cols) return TILE.HARD;
            return game.stage.grid[row][col];
        }

        function rectsOverlap(a, b) {
            return (
                a.x < b.x + b.w &&
                a.x + a.w > b.x &&
                a.y < b.y + b.h &&
                a.y + a.h > b.y
            );
        }

