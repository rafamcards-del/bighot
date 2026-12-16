/*
 * error-reporter.js - Mario Pig World
 * ---------------------------------------------------------------------
 * Central de erros do jogo. Todo erro de execução passa por aqui, então:
 *  - aparece no console com um prefixo fácil de achar;
 *  - fica guardado em um histórico (getGameErrorLog());
 *  - aparece na tela para quem joga e para quem desenvolve.
 *
 * Uso:
 *   reportGameError('carregar a fase 3', erro);                 // bloqueia o jogo (padrão)
 *   reportGameError('verificação das fases', texto, {blocking: false}); // só avisa
 *
 * Erros bloqueantes deixam game.mode = 'error', o que faz o loop parar
 * de atualizar e desenhar até o jogador reiniciar.
 * =====================================================================
 */
(function () {
    'use strict';

    const MAX_LOG_ENTRIES = 100;
    const errorLog = [];
    // Evita abrir um overlay novo a cada frame com o mesmo erro
    const shownKeys = new Set();
    let buttonsWired = false;

    function describeError(err) {
        if (err instanceof Error) {
            return { message: err.message || err.name || 'Erro sem mensagem', stack: err.stack || '' };
        }
        if (err && typeof err === 'object' && 'message' in err) {
            return { message: String(err.message), stack: err.stack ? String(err.stack) : '' };
        }
        return { message: String(err), stack: '' };
    }

    function byId(id) {
        return document.getElementById(id);
    }

    function hideErrorOverlay() {
        const overlay = byId('errorOverlay');
        if (overlay) overlay.classList.add('hidden');
    }

    function wireButtons() {
        if (buttonsWired) return;
        buttonsWired = true;

        const retry = byId('btnErrorRetry');
        if (retry) {
            retry.addEventListener('click', () => {
                hideErrorOverlay();
                shownKeys.clear();
                if (typeof startNewGame === 'function') {
                    try {
                        startNewGame();
                    } catch (err) {
                        reportGameError('reiniciar o jogo', err);
                    }
                }
            });
        }

        const dismiss = byId('btnErrorDismiss');
        if (dismiss) dismiss.addEventListener('click', hideErrorOverlay);
    }

    function showErrorOverlay(info) {
        const overlay = byId('errorOverlay');
        if (!overlay) return;

        byId('errorTitle').textContent = info.blocking
            ? 'Ops! O jogo encontrou um problema'
            : 'Aviso para desenvolvimento';
        byId('errorIntro').textContent = info.blocking
            ? 'O jogo foi pausado para evitar problemas maiores. Clique em "Reiniciar jogo" para tentar de novo. ' +
              'Se o problema continuar, envie as informações abaixo para quem cuida do jogo.'
            : 'O jogo continua funcionando, mas há algo que precisa ser corrigido. As informações abaixo ajudam a encontrar o problema.';
        byId('errorContext').textContent = info.context;
        byId('errorMessage').textContent = info.message;
        byId('errorStack').textContent = info.stack || '(sem pilha de execução)';

        byId('btnErrorRetry').classList.toggle('hidden', !info.blocking);
        byId('btnErrorDismiss').textContent = info.blocking ? 'FECHAR' : 'CONTINUAR';

        overlay.classList.remove('hidden');
    }

    /**
     * Registra e mostra um erro.
     * @param {string} context  o que o jogo estava fazendo (ex.: "carregar a fase 3")
     * @param {*}      err      Error, string ou qualquer valor lançado
     * @param {{blocking?: boolean}} [options] blocking: false só avisa, sem parar o jogo
     */
    function reportGameError(context, err, options) {
        const blocking = !(options && options.blocking === false);
        const details = describeError(err);

        const entry = {
            time: new Date().toISOString(),
            context,
            message: details.message,
            stack: details.stack,
            blocking
        };
        errorLog.push(entry);
        if (errorLog.length > MAX_LOG_ENTRIES) errorLog.shift();

        console.error(`[Mario Pig World] ${context}: ${details.message}`, err);

        if (blocking && typeof game !== 'undefined') {
            game.mode = 'error';
        }

        wireButtons();

        const key = `${context}|${details.message}`;
        if (shownKeys.has(key)) return;
        shownKeys.add(key);

        showErrorOverlay({ context, message: details.message, stack: details.stack, blocking });
    }

    // Erros que escapam de qualquer try/catch (ex.: em cliques nos botões)
    window.addEventListener('error', (event) => {
        reportGameError('erro não tratado', event.error || event.message);
    });
    window.addEventListener('unhandledrejection', (event) => {
        reportGameError('promessa rejeitada', event.reason);
    });

    window.reportGameError = reportGameError;
    window.getGameErrorLog = () => errorLog.slice();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', wireButtons);
    } else {
        wireButtons();
    }
})();
