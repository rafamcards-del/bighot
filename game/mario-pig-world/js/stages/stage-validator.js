/*
 * stage-validator.js - Mario Pig World
 * ---------------------------------------------------------------------
 * Confere os dados de cada fase registrada ANTES de o jogador chegar nela.
 * Pega erros comuns ao criar fases novas: tile desconhecido, grade com
 * tamanho errado, bandeira fora do mapa, boss sem configuração, id repetido...
 *
 * Roda na inicialização (game-loop.js). Os problemas aparecem no aviso da
 * tela e no console, com o número e o id da fase.
 * =====================================================================
 */
(function () {
    'use strict';

    const KNOWN_ENEMY_TYPES = ['ketchup', 'mustard', 'koopa', 'flame', 'flying_chicken', 'rat', 'roach', 'sundae', 'cow', 'seabull', 'seacow'];

    function isInt(v) {
        return typeof v === 'number' && Number.isInteger(v);
    }

    function validateStage(builder, index) {
        const problems = [];
        const label = `Fase índice ${index}`;
        let stage;

        try {
            stage = builder(stageIdFor(index));
        } catch (err) {
            return { id: null, problems: [`${label}: a função da fase lançou erro: ${err.message}`] };
        }

        if (!stage || typeof stage !== 'object') {
            return { id: null, problems: [`${label}: a função não devolveu um objeto de fase`] };
        }

        const id = stage.id;
        const tag = `${label} (${id || 'sem id'})`;

        if (typeof id !== 'string' || id === '') problems.push(`${tag}: "id" precisa ser um texto não vazio`);
        if (typeof stage.name !== 'string' || stage.name === '') problems.push(`${tag}: "name" precisa ser um texto não vazio`);

        // Grade do mapa
        const cols = stage.cols;
        if (!isInt(cols) || cols <= 0) {
            problems.push(`${tag}: "cols" precisa ser um inteiro maior que zero (valor: ${cols})`);
        } else if (!Array.isArray(stage.grid)) {
            problems.push(`${tag}: "grid" precisa ser uma lista de linhas`);
        } else {
            if (stage.grid.length !== MAP_ROWS) {
                problems.push(`${tag}: "grid" tem ${stage.grid.length} linhas, o esperado é ${MAP_ROWS}`);
            }
            const badRow = stage.grid.findIndex((row) => !Array.isArray(row) || row.length !== cols);
            if (badRow !== -1) {
                const len = Array.isArray(stage.grid[badRow]) ? stage.grid[badRow].length : 'não é lista';
                problems.push(`${tag}: a linha ${badRow} do "grid" tem ${len} colunas, o esperado é ${cols}`);
            }
            const knownTiles = new Set(Object.values(TILE));
            const unknown = new Set();
            stage.grid.forEach((row) => {
                if (Array.isArray(row)) row.forEach((t) => { if (!knownTiles.has(t)) unknown.add(t); });
            });
            if (unknown.size > 0) {
                problems.push(`${tag}: tiles desconhecidos no "grid": ${[...unknown].slice(0, 5).join(', ')}`);
            }
        }

        // Posições de fim de fase
        if (isInt(cols) && cols > 0) {
            if (!isInt(stage.flagCol) || stage.flagCol < 0 || stage.flagCol >= cols) {
                problems.push(`${tag}: "flagCol" (${stage.flagCol}) precisa estar entre 0 e ${cols - 1}`);
            }
            if (!isInt(stage.castleCol) || stage.castleCol < 0 || stage.castleCol >= cols) {
                problems.push(`${tag}: "castleCol" (${stage.castleCol}) precisa estar entre 0 e ${cols - 1}`);
            }
            if (isInt(stage.flagCol) && isInt(stage.castleCol) && stage.castleCol < stage.flagCol) {
                problems.push(`${tag}: o castelo (${stage.castleCol}) está antes da bandeira (${stage.flagCol})`);
            }
        }

        if (typeof stage.timeLimit !== 'number' || !(stage.timeLimit > 0)) {
            problems.push(`${tag}: "timeLimit" precisa ser um número maior que zero`);
        }

        // Boss
        if (typeof stage.isBossStage !== 'boolean') {
            problems.push(`${tag}: "isBossStage" precisa ser true ou false`);
        } else if (stage.isBossStage) {
            const cfg = stage.bossConfig;
            if (!cfg || typeof cfg !== 'object') {
                problems.push(`${tag}: fase de boss sem "bossConfig"`);
            } else if (!(cfg.hp > 0)) {
                problems.push(`${tag}: "bossConfig.hp" precisa ser maior que zero`);
            }
            if (cfg && cfg.style !== undefined && !['fire', 'fork', 'egg', 'sauce'].includes(cfg.style)) {
                problems.push(`${tag}: "bossConfig.style" precisa ser "fire", "fork", "egg" ou "sauce" (valor: ${cfg.style})`);
            }
            if (cfg && cfg.look !== undefined && !['chef', 'bull', 'chicken', 'bacteria'].includes(cfg.look)) {
                problems.push(`${tag}: "bossConfig.look" precisa ser "chef", "bull", "chicken" ou "bacteria" (valor: ${cfg.look})`);
            }
            if (isInt(cols)) {
                const s = stage.bossArenaStartCol;
                const e = stage.bossArenaEndCol;
                if (!isInt(s) || !isInt(e) || s < 0 || e >= cols || s >= e) {
                    problems.push(`${tag}: arena do boss inválida (start=${s}, end=${e}, colunas=${cols})`);
                }
            }
        }

        // Inimigos e moedas (posições em pixels)
        const width = isInt(cols) ? cols * TILE_SIZE : Infinity;
        if (!Array.isArray(stage.enemies)) {
            problems.push(`${tag}: "enemies" precisa ser uma lista`);
        } else {
            stage.enemies.forEach((en, i) => {
                if (!en || !KNOWN_ENEMY_TYPES.includes(en.type)) {
                    problems.push(`${tag}: inimigo ${i} tem tipo desconhecido (${en && en.type})`);
                } else if (en.type === 'flame' && !stage.isBossStage) {
                    problems.push(`${tag}: a chama com pernas (flame) só pode aparecer em fases de boss`);
                }
                if (!en || typeof en.x !== 'number' || en.x < 0 || en.x > width) {
                    problems.push(`${tag}: inimigo ${i} está fora do mapa (x=${en && en.x})`);
                }
            });
        }
        if (!Array.isArray(stage.coins)) {
            problems.push(`${tag}: "coins" precisa ser uma lista`);
        } else {
            stage.coins.forEach((c, i) => {
                if (!c || typeof c.x !== 'number' || typeof c.y !== 'number' || c.x < 0 || c.x > width) {
                    problems.push(`${tag}: moeda ${i} tem posição inválida (x=${c && c.x}, y=${c && c.y})`);
                }
            });
        }

        return { id, problems };
    }

    /**
     * Valida todas as fases registradas em window.GAME_STAGES.
     * @returns {string[]} lista de problemas (vazia se estiver tudo certo)
     */
    function validateAllStages() {
        const builders = window.GAME_STAGES || [];
        const problems = [];

        if (builders.length === 0) {
            problems.push('Nenhuma fase foi registrada. Confira as tags <script> das fases no index.html.');
            return problems;
        }

        const seenIds = new Map();
        builders.forEach((builder, index) => {
            if (typeof builder !== 'function') {
                problems.push(`Fase índice ${index}: o registro não é uma função (use registerStage(function (stageId) {...}))`);
                return;
            }
            const result = validateStage(builder, index);
            problems.push(...result.problems);

            if (result.id) {
                if (seenIds.has(result.id)) {
                    problems.push(`Fase índice ${index}: o id "${result.id}" já é usado pela fase ${seenIds.get(result.id)}`);
                } else {
                    seenIds.set(result.id, index);
                }
            }
        });

        return problems;
    }

    window.validateAllStages = validateAllStages;
})();
