import { GAIA, WHATSAPP, OG_BASE } from '../../content';

export const metadata = {
  title: 'Política de Privacidade | João Dias · Consórcio Inteligente',
  description: 'Como tratamos os dados pessoais enviados pelo site, conforme a Lei Geral de Proteção de Dados (LGPD).',
  alternates: { canonical: '/privacidade' },
  openGraph: { ...OG_BASE, title: 'Política de Privacidade | João Dias', description: 'Como tratamos os dados pessoais enviados pelo site, conforme a LGPD.', url: '/privacidade' },
};

export default function Privacidade() {
  const whats = `+${WHATSAPP.slice(0, 2)} (${WHATSAPP.slice(2, 4)}) ${WHATSAPP.slice(4, 9)}-${WHATSAPP.slice(9)}`;
  const temDados = !GAIA.cnpj.startsWith('[');
  const temEmail = !GAIA.email.startsWith('[');
  return (
        <section className="sec">
          <div className="wrap texto">
            <p className="eyebrow">Transparência</p>
            <h1 className="h2">Política de Privacidade</h1>
            <p>
              Esta política explica como os dados pessoais enviados por este site são tratados, conforme a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais, LGPD).
            </p>

            <h2>Quem é o controlador</h2>
            <p>{temDados ? `${GAIA.razaoSocial}, CNPJ ${GAIA.cnpj}` : 'Gaia Group Investimentos & Consórcios'}, por meio do especialista João Dias. Contato: {temEmail ? `${GAIA.email} ou ` : ''}WhatsApp {whats}.</p>

            <h2>Quais dados coletamos</h2>
            <ul>
              <li>Os que você informa nos formulários: nome, WhatsApp, cidade, objetivo e horário preferido para contato.</li>
              <li>O valor de crédito que você escolhe no Raio-X. Ele vai no link do seu documento e, quando você decide enviar o resultado, também na mensagem ou no contato.</li>
              <li>As respostas do Raio-X Patrimonial, do simulador e das perguntas da página de cartas, quando você decide enviá-las pelo WhatsApp ou deixar o seu contato.</li>
              <li>A página de onde o contato foi enviado e, se houver, a campanha de origem (parâmetros UTM).</li>
              <li>Os valores que você escolhe no simulador, quando decide enviá-los pelo WhatsApp ou deixar o seu contato.</li>
              <li>As opções em que você clica no Raio-X, no simulador e na página de cartas, registrados para medir o uso do site, sem o seu nome ou telefone.</li>
              <li>Dados de navegação anônimos e agregados, para medir o uso do site (páginas vistas e cliques), sem cookies de publicidade.</li>
            </ul>

            <h2>Para que usamos</h2>
            <ul>
              <li>Barrar envios automáticos e repetidos: o envio passa pela verificação anti-robô da Vercel (BotID), que analisa dados técnicos do navegador, e o endereço IP e o contato informado são usados por alguns minutos para limitar a quantidade de envios.</li>
              <li>Entrar em contato para agendar e realizar o seu diagnóstico patrimonial.</li>
              <li>Apresentar propostas de consórcio administradas pela HS Consórcios, quando você pedir.</li>
              <li>Melhorar o site e o atendimento.</li>
            </ul>
            <p>A base legal é o seu consentimento e os procedimentos preliminares a um contrato solicitados por você (art. 7º, incisos I e V, da LGPD).</p>

            <h2>Com quem compartilhamos</h2>
            <p>
              Com a HS Consórcios, apenas quando você decide seguir com uma proposta, e com fornecedores que operam o site e o atendimento (hospedagem, planilha, e-mail e mensagens), sempre limitados ao necessário. Não vendemos seus dados.
            </p>
            <p>
              Quando você envia um formulário, o contato passa pelo servidor do site (Vercel), é registrado em uma planilha do Google e gera um aviso por e-mail para o nosso atendimento. Se a entrega falhar, os dados do envio ficam temporariamente no registro técnico do servidor, para que o atendimento não se perca. A mensagem de WhatsApp que se abre em seguida só é enviada se você confirmar. O envio do formulário só acontece depois que você marca a autorização.
            </p>

            <h2>O que fica guardado no seu navegador</h2>
            <p>O primeiro nome digitado no Raio-X fica salvo só no seu aparelho, para aparecer no documento, até você apagar os dados do navegador. A campanha de origem (parâmetros UTM) fica salva enquanto a aba está aberta.</p>

            <h2>Dados fora do Brasil</h2>
            <p>Os fornecedores do site e do atendimento, como a Vercel e o Google, podem armazenar e processar dados em servidores fora do Brasil.</p>

            <h2>Por quanto tempo guardamos</h2>
            <p>Pelo tempo necessário ao atendimento ou ao cumprimento de obrigações legais. Depois disso, os dados são eliminados ou anonimizados.</p>

            <h2>Seus direitos</h2>
            <p>
              Você pode pedir, a qualquer momento, confirmação do tratamento, acesso, correção, eliminação dos dados, informação sobre compartilhamento e revogação do consentimento. Basta {temEmail ? `escrever para ${GAIA.email} ou ` : ''}chamar no WhatsApp {whats}.
            </p>

            <p style={{ marginTop: 40, fontSize: 13 }}>Última atualização: 29/12/2026.</p>
          </div>
        </section>
  );
}
