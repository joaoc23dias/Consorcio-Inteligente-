# Etapa 06: registro da implementação

Branch `etapa6-implementacao`, criada a partir de `etapa5-base`. Enviada ao GitHub só para gerar prévia na Vercel. Nada publicado em produção.

## Onde está cada coisa
- `app/components/layout/`: cabeçalho, rodapé, navegação, migalhas, selos.
- `app/components/home/`: uma seção por arquivo; `motor.js` controla as interações.
- `app/components/ferramentas/`: simulador e Raio-X.
- `app/components/conversao/`: agendamento, registro rápido e envio do lead.
- `app/lib/`: tabela HS (única fonte dos valores), validação de contato, datas, formatos, link do WhatsApp.
- `app/styles/tokens.css`: cores, letras e medidas.

## Como validar
    npm install && npm run build
    npm test            # tabela, validação e API
    npm run test:fluxos # jornadas no navegador, sem criar lead real (precisa do Chrome; CHROME_PATH)

## Para uma futura migração à Cloudflare
A branch `test/cloudflare-migration` é anterior a esta etapa. A migração precisa ser refeita sobre este código.
- BotID só funciona na Vercel: fora dela, desligar (restam campo invisível e limite de envios) ou usar Turnstile.
- Analytics e eventos da Vercel param.
- Vídeos: o Safari exige resposta parcial (206); a branch de teste tem um worker para isso.
- Sem otimização de imagem da Vercel; limite de CPU do plano grátis e Safari real não testados.
- Recadastrar as variáveis do aviso de lead; trocar domínio, endereços canônicos e texto de privacidade.
- Qualquer push cria prévia nos dois projetos da Vercel.

## Ajustes finais (29/12/2026)
- Raio-X mostra também a ½ parcela da mesma carta.
- Dúvidas ganhou o link "Simular um plano".
- Depois do envio, o foco do teclado vai para a resposta do formulário.

## Em aberto
- Envio real de teste, iPhone, Safari e leitor de tela.
- Segundo aviso de lead (CallMeBot), domínio, títulos e medição do funil.
- Régua do Método: um traço por mês; no celular fica presa no topo e marca a etapa (aprovado pelo João).

## Conferência com Skills (29/12/2026)
Executadas: web-design-guidelines, design-review e compliance-consorcio-gaia (aprovado; não é parecer jurídico).
Corrigido: link do Raio-X no rodapé e Régua dos Meses na seção Método, previstos nos documentos aprovados.
CSS: regras `!important` removidas. Restam só as 3 necessárias (movimento reduzido e impressão do Raio-X).
