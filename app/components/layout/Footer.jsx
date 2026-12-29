import Image from 'next/image';
import { GAIA, BC_URL } from '../../content';
import { PAGINAS } from './Paginas';
import Selos from './Selos';

export default function Footer() {
  return (
    <footer style={{ padding: '56px 0 40px', background: 'var(--bg)', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap"><Selos className="selos-rodape" /></div>
      <div className="wrap row" style={{ gap: 28, alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div className="row" style={{ alignItems: 'center', gap: 22 }}>
          <Image src="/logo-gaia-vermelho.png" alt="Gaia Group Investimentos & Consórcios" width={78} height={62} />
        </div>
        <nav aria-label="Páginas" className="rodape-nav">
          {[...PAGINAS, { href: '/#estrategia', t: 'Raio-X' }, { href: '/duvidas', t: 'Dúvidas' }].map((p) => <a key={p.href} href={p.href}>{p.t}</a>)}
        </nav>
        <div style={{ maxWidth: 640, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.7 }}>
          <p style={{ margin: 0 }}>
            João Dias atende pela Gaia Group, representante exclusiva da HS Consórcios (Grupo Herval), autorizada pelo Banco Central. Consórcio não é investimento financeiro; a contemplação acontece pela Loteria Federal ou por lance, sem data garantida.
          </p>
          {!GAIA.cnpj.startsWith('[') && (
            <p style={{ margin: '10px 0 0' }}>{GAIA.razaoSocial} · CNPJ {GAIA.cnpj}</p>
          )}
          <p style={{ margin: '10px 0 0' }}>
            <a href={`mailto:${GAIA.email}`}>{GAIA.email}</a> · {GAIA.horario}
          </p>
          <p style={{ margin: '10px 0 0' }}>
            <a href={BC_URL} target="_blank" rel="noopener noreferrer">Consulte a HS Consórcios no Banco Central</a>
            {' · '}
            <a href="/privacidade">Política de Privacidade</a>
            {' · '}
            <a href="https://www.instagram.com/joaodias.consorcio" target="_blank" rel="noopener noreferrer">Instagram @joaodias.consorcio</a>
          </p>
          <p style={{ margin: '10px 0 0' }}>
            Documentos oficiais da HS:{' '}
            <a href="https://hsconsorcios.com.br/entenda-mais#regulamento" target="_blank" rel="noopener noreferrer">Regulamento Geral</a>
            {' · '}
            <a href="https://hsconsorcios.com.br/wp-content/uploads/2025/01/Regulamento-Geral.-Requisitos-para-liberacao-do-credito.pdf" target="_blank" rel="noopener noreferrer">Requisitos para liberação do crédito</a>
          </p>
          <p className="nota nota-seg" style={{ margin: '18px 0 0', color: 'var(--ink-soft)' }}>
            <strong style={{ fontWeight: 600 }}>Segurança:</strong> o único WhatsApp oficial do João Dias é (19) 99818-7567. As parcelas são pagas só pelos boletos da HS Consórcios. Na compra de carta contemplada, a entrada vai para o titular da cota, conforme o contrato de cessão revisado pela advogada da Gaia. Desconfie de qualquer Pix ou depósito fora desses contratos.
          </p>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--rule)', textAlign: 'center' }}>
        <p className="assinatura-c" style={{ margin: 0 }}>
          <span className="ac-txt"><span className="ac-nome">JOÃO DIAS</span><span className="ac-tag">Consórcio Inteligente</span></span>
          <span className="ac-fio" aria-hidden="true" />
          <img src="/hi/cerebro-ouro.svg" alt="" width="30" height="30" />
        </p>
        <p style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '6px 0 0' }}>© {new Date().getFullYear()} Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
