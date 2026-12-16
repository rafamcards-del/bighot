/*
 * cheats.js - Mario Pig World
 * ---------------------------------------------------------------------
 * Código para testar o jogo: digite os 6 dígitos durante a partida para
 * ligar/desligar a imortalidade. Os dígitos são lidos do teclado normal
 * e do teclado numérico.
 *
 * Para mudar o código, troque CHEAT_CODE. Antes de publicar o jogo,
 * remova este arquivo e a tag <script> dele no index.html.
 * =====================================================================
 */
const CHEAT_CODE = '314159';
const cheatBuffer = [];

function setImmortal(on) {
    game.immortal = on;
    const badge = document.getElementById('immortalBadge');
    if (badge) badge.classList.toggle('hidden', !on);
    if (game.player) {
        addFloatingText(game.player.x, game.player.y - 16, on ? 'IMORTAL ON' : 'IMORTAL OFF', on ? '#67e8f9' : '#cbd5e1');
    }
    sound.bump();
}

window.addEventListener('keydown', (event) => {
    if (!/^[0-9]$/.test(event.key)) return;
    cheatBuffer.push(event.key);
    if (cheatBuffer.length > CHEAT_CODE.length) cheatBuffer.shift();
    if (cheatBuffer.join('') === CHEAT_CODE) {
        cheatBuffer.length = 0;
        setImmortal(!game.immortal);
    }
});
