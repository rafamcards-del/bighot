/*
 * =====================================================================
 * CHATBOT "ChatPork" - Big Hot
 * ---------------------------------------------------------------------
 * Arquivo separado do site para facilitar a evolução do chat.
 * Este script cria sozinho o botão flutuante e a janela do chat,
 * então basta incluir <script src="js/chatbot.js"></script> no fim do <body>.
 *
 * Para aperfeiçoar o chat, mexa principalmente em CHATBOT_CONFIG
 * e em buildSystemInstruction().
 * =====================================================================
 */
(function () {
    'use strict';

    // =====================================================================
    // 1. CONFIGURAÇÃO
    // =====================================================================
    const CHATBOT_CONFIG = {
        // Modelo e endpoint da API (Gemini)
        model: 'gemini-3-flash-preview',
        apiBase: 'https://generativelanguage.googleapis.com/v1beta/models',

        // Chave da API. ATENÇÃO: deixar a chave aqui no front-end a expõe
        // para qualquer visitante. Para produção, aponte `endpoint` para um
        // backend próprio que guarda a chave e repassa a requisição.
        apiKey: '',

        // Se preenchido, substitui a chamada direta à API do Gemini.
        // Ex.: 'https://seu-servidor.exemplo/chat'
        endpoint: '',

        // Quantas mensagens do histórico são enviadas a cada chamada.
        maxHistoryMessages: 20,

        // Textos exibidos na interface
        texts: {
            botName: 'ChatPork',
            botSubtitle: 'Atendente Virtual da Big Hot',
            inputPlaceholder: 'Digite sua mensagem...',
            greeting:
                'Oinc! Olá! Sou o Pig da Silva, o atendente da BigHot. Bateu vontade de uma Linguiça? Me fale qual você deseja no nosso cardápio! 🌭',
            errorGeneric: 'Oinc! Algo deu errado na cozinha. Tente novamente mais tarde!',
            errorConnection: 'Oinc! Tivemos um problema de conexão com a matriz. Volto logo!'
        },

        // Dados do negócio usados na persona do bot
        restaurant: {
            name: 'Big Hot',
            neighborhood: 'Tijuca, Rio de Janeiro',
            hours: 'Terça a Domingo (18h às 02h). Segunda: fechado.',
            menu: [
                { name: 'Tradicional', desc: 'Pão, 1 salsicha premium, milho, ervilha, batata palha, molho e queijo.', price: 15.0 },
                { name: 'Duplo Especial (Mais Vendido)', desc: '2 salsichas, cheddar, bacon e batata palha.', price: 22.0 },
                { name: 'O Monstro (Big Hot)', desc: 'Pão 30cm, 3 salsichas, chilli, queijo, bacon, ovo.', price: 35.0 }
            ]
        }
    };

    // =====================================================================
    // 2. PERSONA / INSTRUÇÃO DO SISTEMA
    // =====================================================================
    function buildSystemInstruction() {
        const r = CHATBOT_CONFIG.restaurant;
        const menuLines = r.menu
            .map((item, i) => `  ${i + 1}. ${item.name}: ${item.desc} R$ ${item.price.toFixed(2).replace('.', ',')}.`)
            .join('\n');

        return `Você é o "Chefinho", um simpático e divertido porco cozinheiro que trabalha como atendente virtual na lanchonete '${r.name}', no Rio de Janeiro (${r.neighborhood}).
Seu tom é amigável, faminto e você usa trocadilhos com porcos (como 'Oinc!') e emojis relacionados a comida.
Informações importantes:
- A lanchonete vende apenas cachorros-quentes e é conhecida por seu tamanho generoso e fundo de listras rosas.
- Cardápio atual:
${menuLines}
- Endereço: ${r.neighborhood}.
- Horário: ${r.hours}
Responda as perguntas dos clientes de forma concisa (máximo 3 frases longas) e guie-os a pedir através do site.`;
    }

    // =====================================================================
    // 3. ESTRUTURA VISUAL (criada pelo script)
    // =====================================================================
    function injectMarkup() {
        const t = CHATBOT_CONFIG.texts;
        const html = `
    <!-- 7. Chatbot -->
    <button id="chatbot-toggle"
        class="fixed bottom-6 right-6 w-16 h-16 bg-hotpink text-white rounded-full shadow-[0_5px_15px_rgba(255,0,127,0.4)] flex items-center justify-center text-2xl z-50 hover:scale-110 hover:bg-pink-600 transition-transform duration-300">
        <i class="fa-solid fa-comment-dots"></i>
        <span
            class="absolute top-0 right-0 w-4 h-4 bg-green-400 border-2 border-white rounded-full animate-pulse"></span>
    </button>

    <div id="chatbot-window"
        class="fixed bottom-28 right-6 w-[340px] max-w-[90vw] bg-white rounded-2xl shadow-2xl z-50 flex flex-col hidden overflow-hidden border-2 border-lightpink origin-bottom-right transition-all">
        <div class="bg-lightpink p-4 flex items-center justify-between text-black">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center text-2xl shadow-inner">
                    <img src="img/chatpork.jpg" alt="Mascote da Big Hot">
                </div>
                <div>
                    <h4 class="font-bold leading-tight">${t.botName}</h4>
                    <p class="text-xs text-gray-700">${t.botSubtitle}</p>
                </div>
            </div>
            <button id="chatbot-close" class="text-black hover:text-hotpink transition text-xl">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>

        <div id="chat-messages" class="flex-1 p-4 bg-gray-50 h-80 overflow-y-auto chat-scroll flex flex-col gap-3"></div>

        <div class="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input type="text" id="chat-input" placeholder="${t.inputPlaceholder}"
                class="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-lightpink">
            <button id="chat-send"
                class="w-10 h-10 bg-hotpink text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition shadow-md">
                <i class="fa-solid fa-paper-plane text-sm"></i>
            </button>
        </div>
    </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    }

    // =====================================================================
    // 4. LÓGICA DO CHAT
    // =====================================================================
    let chatHistory = [];

    function getApiUrl() {
        if (CHATBOT_CONFIG.endpoint) return CHATBOT_CONFIG.endpoint;
        return `${CHATBOT_CONFIG.apiBase}/${CHATBOT_CONFIG.model}:generateContent?key=${CHATBOT_CONFIG.apiKey}`;
    }

    function appendMessage(text, isUser = false) {
        const chatMessages = document.getElementById('chat-messages');
        const msgDiv = document.createElement('div');
        msgDiv.className = `flex gap-2 items-end ${isUser ? 'flex-row-reverse' : ''}`;

        const avatar = isUser
            ? ''
            : `<div class="w-8 h-8 rounded-full bg-lightpink flex-shrink-0 flex items-center justify-center text-lg shadow-sm">🐷</div>`;

        const bubbleClass = isUser
            ? 'bg-hotpink text-white rounded-2xl rounded-br-none shadow-sm'
            : 'bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-bl-none shadow-sm';

        // Usa textContent para o texto do usuário não ser interpretado como HTML
        msgDiv.innerHTML = `${avatar}<div class="p-3 text-sm max-w-[80%] whitespace-pre-line ${bubbleClass}"></div>`;
        msgDiv.querySelector('div:last-child').textContent = text;

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const chatMessages = document.getElementById('chat-messages');
        const msgDiv = document.createElement('div');
        msgDiv.id = 'typing-indicator';
        msgDiv.className = 'flex gap-2 items-end';
        msgDiv.innerHTML = `
            <div class="w-8 h-8 rounded-full bg-lightpink flex-shrink-0 flex items-center justify-center text-lg shadow-sm">🐷</div>
            <div class="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 flex gap-1">
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
                <span class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></span>
            </div>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    // Recorta o histórico para não crescer sem limite
    function trimHistory() {
        const max = CHATBOT_CONFIG.maxHistoryMessages;
        if (chatHistory.length > max) {
            chatHistory = chatHistory.slice(chatHistory.length - max);
        }
    }

    // Extrai o texto da resposta, aceitando o formato do Gemini
    function extractReply(result) {
        const parts = result && result.candidates && result.candidates[0] &&
            result.candidates[0].content && result.candidates[0].content.parts;
        if (!parts || !parts.length) return null;
        return parts.map(p => p.text || '').join('').trim() || null;
    }

    async function sendMessage() {
        const chatInput = document.getElementById('chat-input');
        const text = chatInput.value.trim();
        if (!text) return;

        chatInput.value = '';
        appendMessage(text, true);

        chatHistory.push({ role: 'user', parts: [{ text }] });
        trimHistory();

        showTypingIndicator();

        try {
            const payload = {
                contents: chatHistory,
                systemInstruction: { parts: [{ text: buildSystemInstruction() }] }
            };

            const response = await fetch(getApiUrl(), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            removeTypingIndicator();

            const reply = extractReply(result);
            if (reply) {
                appendMessage(reply, false);
                chatHistory.push({ role: 'model', parts: [{ text: reply }] });
                trimHistory();
            } else {
                appendMessage(CHATBOT_CONFIG.texts.errorGeneric, false);
            }
        } catch (error) {
            console.error('Erro na API do chatbot:', error);
            removeTypingIndicator();
            appendMessage(CHATBOT_CONFIG.texts.errorConnection, false);
        }
    }

    // =====================================================================
    // 5. INICIALIZAÇÃO
    // =====================================================================
    function init() {
        injectMarkup();

        const chatbotToggle = document.getElementById('chatbot-toggle');
        const chatbotWindow = document.getElementById('chatbot-window');
        const chatbotClose = document.getElementById('chatbot-close');
        const chatInput = document.getElementById('chat-input');
        const chatSend = document.getElementById('chat-send');

        appendMessage(CHATBOT_CONFIG.texts.greeting, false);

        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.classList.toggle('hidden');
            if (!chatbotWindow.classList.contains('hidden')) chatInput.focus();
        });

        chatbotClose.addEventListener('click', () => chatbotWindow.classList.add('hidden'));
        chatSend.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
