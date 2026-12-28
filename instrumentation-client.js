// Verificação anti-robô invisível (Vercel BotID) no envio do formulário.
import { initBotId } from 'botid/client/core';

initBotId({ protect: [{ path: '/api/lead', method: 'POST' }] });
