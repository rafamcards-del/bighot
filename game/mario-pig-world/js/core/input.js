/*
 * input.js - Mario Pig World
 * Teclado, toque e eventos de interface (antiga seção 9)
 * Carregado pelo index.html (ordem definida ali; não alterar sem revisar dependências).
 */
        // =====================================================================
        // 9. CONTROLES DE TECLADO, TOUCH E EVENTOS DE UI
        // =====================================================================
        function handleKeyDown(e) {
            const code = e.code;

            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
                e.preventDefault();
            }

            if (code === 'ArrowLeft' || code === 'KeyA') input.left = true;
            if (code === 'ArrowRight' || code === 'KeyD') input.right = true;
            if (code === 'ArrowDown' || code === 'KeyS') input.down = true;

            if (code === 'ArrowUp' || code === 'KeyW') {
                if (!input.jump) input.jumpPressed = true;
                input.jump = true;
            }

            if (code === 'ShiftLeft' || code === 'ShiftRight') {
                input.run = true;
            }

            if (code === 'Space') {
                if (!e.repeat) input.firePressed = true;
            }

            if (code === 'KeyP' && !e.repeat) {
                togglePause();
            }
            if (code === 'KeyM' && !e.repeat) {
                const on = sound.toggle();
                btnSound.textContent = on ? '🔊 SOM: ON' : '🔇 SOM: OFF';
            }
        }

        function handleKeyUp(e) {
            const code = e.code;
            if (code === 'ArrowLeft' || code === 'KeyA') input.left = false;
            if (code === 'ArrowRight' || code === 'KeyD') input.right = false;
            if (code === 'ArrowDown' || code === 'KeyS') input.down = false;
            if (code === 'ArrowUp' || code === 'KeyW') input.jump = false;
            if (code === 'ShiftLeft' || code === 'ShiftRight') input.run = false;
        }

        function bindTouchButton(element, onDown, onUp) {
            if (!element) return;
            const start = (e) => {
                e.preventDefault();
                sound.init();
                element.classList.add('active');
                onDown();
            };
            const end = (e) => {
                e.preventDefault();
                element.classList.remove('active');
                if (onUp) onUp();
            };

            element.addEventListener('touchstart', start, {passive: false});
            element.addEventListener('touchend', end, {passive: false});
            element.addEventListener('touchcancel', end, {passive: false});
            element.addEventListener('mousedown', start);
            element.addEventListener('mouseup', end);
            element.addEventListener('mouseleave', end);
        }

        function setupControls() {
            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('keyup', handleKeyUp);
            window.addEventListener('blur', resetInputs);

            bindTouchButton(document.getElementById('touchLeft'), () => {input.left = true;}, () => {input.left = false;});
            bindTouchButton(document.getElementById('touchDown'), () => {input.down = true;}, () => {input.down = false;});
            bindTouchButton(document.getElementById('touchRight'), () => {input.right = true;}, () => {input.right = false;});
            bindTouchButton(document.getElementById('touchRun'), () => {input.run = true;}, () => {input.run = false;});
            bindTouchButton(document.getElementById('touchFire'), () => {input.firePressed = true;}, null);
            bindTouchButton(
                document.getElementById('touchJump'),
                () => {
                    if (!input.jump) input.jumpPressed = true;
                    input.jump = true;
                },
                () => {input.jump = false;}
            );

            btnStart.addEventListener('click', startNewGame);
            btnRetry.addEventListener('click', startNewGame);
            btnPlayAgain.addEventListener('click', startNewGame);
            btnRestartTop.addEventListener('click', startNewGame);
            btnRestartPause.addEventListener('click', startNewGame);
            btnPause.addEventListener('click', togglePause);
            btnResume.addEventListener('click', togglePause);

            btnSound.addEventListener('click', () => {
                sound.init();
                const on = sound.toggle();
                btnSound.textContent = on ? '🔊 SOM: ON' : '🔇 SOM: OFF';
            });
        }

