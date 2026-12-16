/*
 * config.js - Mario Pig World
 * Constantes do motor e da física (antiga seção 2)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 2. CONSTANTES DO MOTOR E FÍSICA
        // =====================================================================
        const VIEW_WIDTH = 800;
        const VIEW_HEIGHT = 450;
        const TILE_SIZE = 32;
// Boca do cano verde de início (cano de altura 1, na linha 11)
const START_PIPE_MOUTH_Y = 11 * TILE_SIZE;
        const MAP_ROWS = 14; // 14 * 32 = 448px

        const TILE = {
            EMPTY: 0,
            GROUND: 1,
            BRICK: 2,
            Q_COIN: 3,
            Q_MUSHROOM: 4, // Hotdog (2x por fase)
            USED: 5,
            HARD: 6,
            PIPE_TL: 7,
            PIPE_TR: 8,
            PIPE_BL: 9,
            PIPE_BR: 10,
            Q_SPATULA: 11, // Espátula de fogo (1x por fase)
            Q_BACON: 12,   // Bloco de Bacon: solta o Bacon (invencibilidade temporária)
            WATER: 13,     // Água de esgoto: não é sólida e mata quem encosta
            MILK: 14       // Leite: não é sólido; o herói nada nele
        };

        const BACON_DURATION = 8; // segundos de invencibilidade piscante

        const PHYSICS = {
            GRAVITY: 1650,
            MAX_FALL_SPEED: 780,
            WALK_SPEED: 205,
            RUN_SPEED: 315,
            ACCEL_GROUND: 1550,
            ACCEL_AIR: 1050,
            FRICTION: 1750,
            JUMP_VELOCITY: -685,
            RUN_JUMP_BONUS: -55,
            COYOTE_TIME: 0.11,
            JUMP_BUFFER: 0.12
        };

