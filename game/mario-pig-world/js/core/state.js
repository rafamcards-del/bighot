/*
 * state.js - Mario Pig World
 * Referências do DOM, input e estado global do jogo (antiga seção 4)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 4. ESTADO GLOBAL DO JOGO, INPUTS E ELEMENTOS DOM
        // =====================================================================
        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        const heroPreviewCanvas = document.getElementById('heroPreviewCanvas');
        const heroPreviewCtx = heroPreviewCanvas ? heroPreviewCanvas.getContext('2d') : null;

        const hudScore = document.getElementById('hudScore');
        const hudCoins = document.getElementById('hudCoins');
        const hudStage = document.getElementById('hudStage');
        const hudLives = document.getElementById('hudLives');
        const hudTime = document.getElementById('hudTime');

        const startOverlay = document.getElementById('startOverlay');
        const pauseOverlay = document.getElementById('pauseOverlay');
        const stageOverlay = document.getElementById('stageOverlay');
        const gameOverOverlay = document.getElementById('gameOverOverlay');
        const victoryOverlay = document.getElementById('victoryOverlay');

        const stageOverlayTitle = document.getElementById('stageOverlayTitle');
        const stageOverlayDesc = document.getElementById('stageOverlayDesc');
        const stageOverlayLives = document.getElementById('stageOverlayLives');
        const goScore = document.getElementById('goScore');
        const goCoins = document.getElementById('goCoins');
        const vicScore = document.getElementById('vicScore');
        const vicCoins = document.getElementById('vicCoins');

        const btnSound = document.getElementById('btnSound');
        const btnPause = document.getElementById('btnPause');
        const btnRestartTop = document.getElementById('btnRestartTop');
        const btnStart = document.getElementById('btnStart');
        const btnResume = document.getElementById('btnResume');
        const btnRestartPause = document.getElementById('btnRestartPause');
        const btnRetry = document.getElementById('btnRetry');
        const btnPlayAgain = document.getElementById('btnPlayAgain');

        const nightStars = Array.from({length: 55}, () => ({
            x: Math.random() * VIEW_WIDTH,
            y: Math.random() * (VIEW_HEIGHT * 0.65),
            size: Math.random() < 0.35 ? 3 : 2,
            phase: Math.random() * Math.PI * 2
        }));

        const input = {
            left: false,
            right: false,
            down: false,
            jump: false,
            jumpPressed: false,
            run: false,
            firePressed: false
        };

        const game = {
            mode: 'start',
            stageIndex: 0,
            stage: null,
            score: 0,
            coins: 0,
            lives: 3,
            timeLeft: 120,
            cameraX: 0,
            globalTime: 0,
            stateTimer: 0,
            flagY: 0,
            player: null,
            items: [],
            fireballs: [],
            particles: [],
            floatingTexts: [],
            blockBumps: [],
            powerupsSpawned: 0,
            boss: null,
            bossFireballs: [],
            pipeHotdogs: [],
            flyingHotdogs: [],
            flyingHotdogTimer: 3.5,
            flyingHotdogWarnTimer: 0,
            flyingHotdogEchoes: [],
            logs: [],
            arenaLocked: false,
            immortal: false,
            stars: nightStars
        };

