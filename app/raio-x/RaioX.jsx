'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { calcula, perfil, jogadas, brl, decodifica, textoMes, respostaValida, PERGUNTAS } from '../raiox';
import { WHATSAPP, PRAZO_ALT, NOTA_PRAZO } from '../content';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

// O Raio-X Patrimonial em 3 páginas A4. É o mesmo conteúdo do PDF que vai por e-mail;
// aqui aparece na tela e pode ser salvo em PDF pela impressão do navegador.
// Primeiro nome: só letras, para o documento não virar espaço de texto livre.
const nomeLimpo = (v) => (Array.from(v.trim().split(/\s+/)[0] || '').filter((ch) => /[\p{L}'-]/u.test(ch)).slice(0, 18).join(''));

export default function RaioX() {
  const sp = useSearchParams();
  // Os dados vêm depois do #, que não é enviado ao servidor; ?d= vale para links antigos.
  const [codigo, setCodigo] = useState(null);
  useEffect(() => {
    const ler = () => setCodigo(new URLSearchParams(window.location.hash.slice(1)).get('d') || sp.get('d') || '');
    ler();
    window.addEventListener('hashchange', ler);
    return () => window.removeEventListener('hashchange', ler);
  }, [sp]);
  if (codigo === null) return null;
  let d = null;
  try { d = decodifica(codigo); } catch { d = null; }
  // O link é editável por qualquer pessoa: só aceitamos respostas que o questionário oferece.
  const valido = d && d.r && PERGUNTAS.every((p) => respostaValida(p, d.r[p.id])) && typeof d.serie === 'string' && /^\d{5}$/.test(d.serie);
  const k = valido ? calcula(d.r) : null;
  if (!valido || !k.c) return (
    <>
      <Header />
      <main id="conteudo" className="rx-vazio">
        <div>
          <h1>{valido ? `Com ${brl(k.valorMes)} por mês, não há carta na tabela da HS` : 'Este Raio-X não foi encontrado'}</h1>
          <p>Responda 5 perguntas e monte o seu agora.</p>
          <p><a className="rx-vazio-bt" href="/#estrategia">Fazer o meu Raio-X</a></p>
        </div>
      </main>
      <Footer />
    </>
  );

  const { r, serie } = d;
  // O nome nunca vem do link, só do navegador de quem fez o questionário.
  let guardado = '';
  try { guardado = window.localStorage.getItem(`rx-nome-${serie}`) || ''; } catch { guardado = ''; }
  const nome = nomeLimpo(guardado);
  const titulo = nome ? `Raio-X Patrimonial de ${nome}` : 'Seu Raio-X Patrimonial';
  const [pNome, pTxt] = perfil(r);
  const { c, fin, cons, cheia, meia, longo, bem } = k;
  const alts = [cheia, meia].filter((l, i, a) => l && a.findIndex((x) => x && x[0] === l[0]) === i).map((l) => [l[0], PRAZO_ALT[k.tipo][l[0]]]).filter(([, a]) => a);
  const hoje = new Date().toLocaleDateString('pt-BR');
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, João! ${nome ? `Sou ${nome}, ` : ''}recebi o meu Raio-X Patrimonial (peça nº ${serie}) e quero conversar sobre a última página.`)}`;
  return (
    <main className="rx">
      <div className="rx-barra"><span>{titulo}</span><button type="button" onClick={() => window.print()}>Salvar em PDF</button></div>

      <section className="rx-pag rx-capa">
        <div className="rx-cab"><span>Peça nº {serie}</span><span>Preparado em {hoje}</span></div>
        <p className="assinatura-c rx-marca">
          <span className="ac-txt"><span className="ac-nome">JOÃO DIAS</span><span className="ac-tag">Consórcio Inteligente</span></span>
          <span className="ac-fio" aria-hidden="true" />
          <img src="/hi/cerebro-ouro.svg" alt="" width="34" height="34" />
        </p>
        <div className="rx-topo">
          <p className="rx-k">Raio-X Patrimonial</p>
          <h1>{nome ? `${nome}, este` : 'Este'} documento foi montado com as suas cinco respostas</h1>
          <p className="rx-sub">Perfil patrimonial: <b>{pNome}</b>. {pTxt}</p>
        </div>
        <div className="rx-valor">
          <p className="rx-expl">O que o seu valor mensal ({textoMes(r.mes)}) comporta em carta para {bem}, pela tabela da HS Consórcios. O crédito sai na contemplação, sem data garantida.</p>
          <div className="rx-cartas">
            <div>
              <p className="rx-k">Com parcela cheia</p>
              {cheia ? <>
                <p className="rx-numero">{brl(cheia[0])}</p>
                <p><span>Parcela mensal</span><b>{brl(cheia[1], true)}</b></p>
                <p><span>Prazo</span><b>{cheia[3]} meses</b></p>
                <p><span>Renda mínima para liberar*</span><b>{brl(cheia[1] * 3)}</b></p>
              </> : <p className="rx-expl">Não há carta nesse valor.</p>}
              {longo.cheia && <p className="rx-longo">Em {longo.cheia[3]} meses, o mesmo valor alcança {brl(longo.cheia[0])}, parcela de {brl(longo.cheia[1], true)}, com custo total maior.</p>}
            </div>
            <div>
              <p className="rx-k">Com ½ parcela</p>
              <p className="rx-numero">{brl(meia[0])}</p>
              <p><span>Até a contemplação</span><b>{brl(meia[2], true)}</b></p>
              <p><span>Depois, a partir de</span><b>{brl(meia[1], true)}</b></p>
              <p><span>Prazo</span><b>{meia[3]} meses</b></p>
              <p><span>Renda mínima para liberar*</span><b>{brl(meia[1] * 3)}</b></p>
              {longo.meia && <p className="rx-longo">Em {longo.meia[3]} meses, o mesmo valor alcança {brl(longo.meia[0])}, ½ parcela de {brl(longo.meia[2], true)} até a contemplação, com custo total maior.</p>}
            </div>
          </div>
          <p className="rx-segredo">A ½ parcela vale até a contemplação. Depois, a diferença é diluída nas parcelas restantes, o que aumenta a parcela, ou abatida do crédito.</p>
          {alts.map(([credito, a]) => <p key={credito} className="rx-segredo"><b>{brl(credito)} também existe em {a[2]} meses:</b> parcela cheia de <b>{brl(a[0], true)}</b> ou ½ de <b>{brl(a[1], true)}</b>. {NOTA_PRAZO[k.tipo]}</p>)}
          <p className="rx-segredo"><b>* Regra de liberação do crédito:</b> a administradora só libera o crédito para quem tem renda líquida de pelo menos 3 vezes a parcela cheia, podendo somar a do cônjuge.</p>
        </div>
        <div className="rx-linha"><div><b>João Dias</b>Especialista em consórcio estratégico</div><div><b>Gaia Group</b>Investimentos e Consórcios</div><div><b>HS Consórcios</b>Grupo Herval, autorizada pelo Banco Central</div></div>
        <div className="rx-rod"><span>Documento pessoal e informativo</span><span>1 de 3</span></div>
      </section>

      <section className="rx-pag">
        <div className="rx-cab"><span>{titulo}</span><span>Peça nº {serie}</span></div>
        <p className="rx-cap">Financiamento e consórcio, lado a lado</p>
        <h2>Carta de {brl(c[0])}: consórcio e financiamento lado a lado</h2>
        <div className="rx-faixa">
          <div><h3>Financiamento bancário</h3><p><span>Entrada</span><b>{brl(fin.entrada)}</b></p><p><span>Por mês, {fin.meses} meses</span><b>{brl(fin.pmt, true)}</b></p><p><span>Total desembolsado</span><b>{brl(fin.total)}</b></p></div>
          <div className="nos"><h3>Consórcio estratégico</h3><p><span>Entrada</span><b>Nenhuma</b></p>{!cheia && <p><span>½ parcela até a contemplação</span><b>{brl(c[2], true)}</b></p>}<p><span>{cheia ? 'Por mês' : 'Parcela cheia'}, {c[3]} meses</span><b>{brl(c[1], true)}</b></p><p><span>Total desembolsado</span><b>{brl(cons.total)}</b></p></div>
        </div>
        <p className="rx-honesto">A conta honesta tem dois lados: o financiamento entrega o {bem} agora, e no consórcio o crédito chega na contemplação, sem data garantida. Por isso a pergunta certa é como chegar antes.</p>
        <p className="rx-cap" style={{ marginTop: '9mm' }}>A jogada para chegar antes</p>
        <div className="rx-jog">{jogadas(r, k).map(([t, x]) => <div key={t} className="rx-bloco"><h3>{t}</h3><p>{x}</p></div>)}</div>
        <p className="rx-fonte">Financiamento: {fin.fonte} Tabela Price, sem seguros e tarifas. Consórcio: estrutura do grupo de {Math.round(cons.pct * 100)}% sobre o crédito, sem o seguro cobrado após a contemplação; {k.tipo === 'imovel' ? 'o total usa um exemplo de reajuste de 5% ao ano (o índice está no contrato).' : 'o veículo acompanha o preço do bem, e o total não inclui esse reajuste, podendo passar do financiamento.'} Prazos diferentes; valores nominais. A HS contempla por sorteio da Loteria Federal e por modalidades de lance, como o fixo de 30% e as Fidelidades, conforme o grupo. Lances aumentam as chances, sem garantia de data.</p>
        <div className="rx-rod"><span>João Dias · Gaia Group</span><span>2 de 3</span></div>
      </section>

      <section className="rx-pag rx-conversa">
        <div className="rx-cab"><span>{titulo}</span><span>Peça nº {serie}</span></div>
        <p className="rx-cap">A página mais importante</p>
        <h2>O que só se resolve numa conversa.</h2>
        <p className="rx-lead">Até aqui, os números saíram de uma tabela. Daqui em diante, eles dependem de coisas que um formulário não pergunta.</p>
        <div className="rx-qs">
          <div><b>A parcela depois da contemplação</b><span>Com ½ parcela, a diferença não paga pode ser diluída nas parcelas restantes ou abatida do crédito. Qual das duas protege mais o seu fluxo depende da sua renda e do seu plano.</span></div>
          <div><b>O histórico de lances do seu grupo</b><span>Cada grupo tem um comportamento. Mostro os lances recentes e onde a sua estratégia se encaixa.</span></div>
          <div><b>O momento de dar o lance</b><span>Lance fixo ou Fidelidade, e em qual assembleia. Isso define as suas chances, sem garantia de data.</span></div>
        </div>
        <p className="rx-convite">Esse é o diagnóstico patrimonial: uma conversa presencial em Ribeirão Preto, São José do Rio Pardo ou Mococa, ou por vídeo. Você recebe o plano por escrito no WhatsApp, no mesmo dia, e decide se segue ou não.</p>
        <a className="rx-cta" href={wa} target="_blank" rel="noopener noreferrer">Agendar o meu diagnóstico</a>
        <div className="rx-assina"><b>João Dias</b>Especialista em consórcio estratégico · Gaia Group · Consórcio Inteligente</div>
        <p className="rx-legal">Documento informativo, gerado a partir das respostas no site e da tabela de referência da HS Consórcios, sem caráter de proposta ou oferta. Consórcio não é investimento e não tem data de contemplação garantida. A liberação do crédito depende da análise cadastral e de renda da administradora (Regulamento HS, item 60.1). Valores sujeitos a reajuste e confirmados no atendimento. Você recebeu este documento porque o solicitou; para não receber mais contatos, é só avisar no WhatsApp (19) 99818-7567.{r.obj === 'renda' ? ' Renda do bem não garantida.' : ''}</p>
        <div className="rx-rod"><span>Peça nº {serie}</span><span>3 de 3</span></div>
      </section>
    </main>
  );
}
