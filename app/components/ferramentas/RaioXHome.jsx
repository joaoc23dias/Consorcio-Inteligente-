'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import '../../home-inteligente.css';
import '../../cartas-inteligente.css';
import '../../paginas-inteligente.css';
import { PERGUNTAS, calcula, perfil, brl, codifica, leValor, textoMes } from '../../raiox';
import { RX as C } from '../paginasCopy';
import RegistroRapido from '../conversao/RegistroRapido';
import { linkWhats as wa } from '../../lib/whatsapp';


// Exemplo mostrado antes de começar: respostas fictícias, valores calculados pela mesma tabela HS.
const EXEMPLO = { obj: 'imovel', mes: 1500, tempo: '3a', rec: '0', pri: 'seg' };

export default function RaioXHome() {
  const [passo, setPasso] = useState(-1);
  const [r, setR] = useState({});
  const [nome, setNome] = useState('');
  const [digitado, setDigitado] = useState('');
  const [erroValor, setErroValor] = useState(false);
  const foco = useRef(null);
  const serieRef = useRef(String(Date.now()).slice(-5));
  useEffect(() => { if (passo >= 0) foco.current?.focus({ preventScroll: true }); }, [passo]);
  useEffect(() => {
    const comObjetivo = (e) => { setR({ obj: e.detail }); setPasso(1); track('raiox_inicio', { obj: e.detail }); };
    window.addEventListener('raiox-objetivo', comObjetivo);
    return () => window.removeEventListener('raiox-objetivo', comObjetivo);
  }, []);
  const fim = passo >= PERGUNTAS.length;
  const q = PERGUNTAS[passo];
  const rot = (id, de = r) => { const p = PERGUNTAS.find((x) => x.id === id); if (p.valor) return de[id] ? brl(de[id]) : ''; return (p.op.find(([v]) => v === de[id]) || [, ''])[1]; };

  const ultimaResposta = useRef(0);
  const escolhe = (v) => {
    // Toque duplo não responde duas perguntas de uma vez.
    if (Date.now() - ultimaResposta.current < 400) return;
    ultimaResposta.current = Date.now();
    const novo = { ...r, [q.id]: v };
    setR(novo); setPasso(passo + 1); track('raiox_resposta', { p: q.id, v: q.valor ? 'valor' : v });
    if (passo + 1 >= PERGUNTAS.length) track('raiox_fim', {});
  };

  const enviaValor = (e) => {
    e.preventDefault();
    const v = leValor(digitado);
    if (!v) { setErroValor(true); return; }
    escolhe(v);
  };

  const ex = passo < 0;
  const vista = ex ? EXEMPLO : r;
  const exK = calcula(EXEMPLO);

  const longo = (texto, l, i) => l && <small className="rxh-longo">{texto.replace('{m}', l[3]).replace('{c}', brl(l[0])).replace('{p}', brl(l[i], true))}</small>;

  let res = null;
  let semCarta = null;
  if (fim) {
    const k = calcula(r); const [pNome, pTxt] = perfil(r);
    if (!k.c) semCarta = k;
    else {
      const serie = serieRef.current;
      // O nome fica só neste navegador: se fosse no link, qualquer pessoa poderia montar um com o nome de outra.
      try { window.localStorage.setItem(`rx-nome-${serie}`, nome.trim()); } catch { /* sem armazenamento, o Raio-X sai sem nome */ }
      const link = `/raio-x#d=${codifica({ r, serie })}`;
      const objetivo = r.obj === 'veiculo' ? 'Veículo' : r.obj === 'imovel' || r.obj === 'terreno' ? 'Imóvel' : 'Patrimônio';
      const contas = [
        k.cheia && `carta de ${brl(k.cheia[0])}, ${k.cheia[3]} meses, parcela cheia de ${brl(k.cheia[1], true)}`,
        k.meia && `com ½ parcela: carta de ${brl(k.meia[0])}, ${k.meia[3]} meses, ½ de ${brl(k.meia[2], true)}`,
      ].filter(Boolean).join('; ');
      const plano = JSON.stringify({ objetivo, texto: `${contas} (Raio-X: ${rot('obj').toLowerCase()})` });
      res = { k, pNome, pTxt, link, plano, contas };
    }
  }

  return (
    <section className="hi rxh" id="estrategia" aria-labelledby="rxh-t">
      <div className="rxh-grade">
        <div className="rxh-esq">
          <h2 id="rxh-t" className="hi-h2">{C.h2}</h2>
          <p className="rxh-lead">{C.lead}</p>
          {passo < 0 && (
            <div className="rxh-inicio">
              <button type="button" className="bt bt-ouro" onClick={() => { setPasso(0); track('raiox_inicio', {}); }}>{C.cta}</button>
              <a className="rxh-pular" href="#diagnostico">Prefiro escolher o horário</a>
              <p className="rxh-meta">{C.meta}</p>
            </div>
          )}
          {q && (
            <fieldset key={passo} className="rxh-q">
              <legend><span className="rxh-prog">{C.prog.replace('{n}', passo + 1).replace('{t}', PERGUNTAS.length)}</span><span className="rxh-qt" ref={foco} tabIndex={-1}>{q.t}</span></legend>
              {q.valor ? (
                <form className="rxh-valor" noValidate onSubmit={enviaValor}>
                  <input type="text" inputMode="numeric" autoComplete="off" aria-label={q.t} aria-invalid={erroValor} aria-describedby={erroValor ? 'rxh-valor-erro' : undefined} placeholder={C.mesPh} value={digitado} onChange={(e) => { setDigitado(e.target.value.slice(0, 12)); setErroValor(false); }} />
                  <button type="submit" className="bt bt-ouro">{C.mesBt}</button>
                  {erroValor && <p id="rxh-valor-erro" className="ag-erro" role="alert">{C.mesErro}</p>}
                </form>
              ) : (
                <div className="rxh-ops">{q.op.map(([v, t]) => <button key={v} type="button" onClick={() => escolhe(v)}>{t}</button>)}</div>
              )}
              {passo > 0 && <button type="button" className="rxh-voltar" onClick={() => setPasso(passo - 1)}>{C.voltar}</button>}
            </fieldset>
          )}
          {semCarta && (
            <div className="rxh-res">
              <h3 ref={foco} tabIndex={-1}>{C.semCarta.replace('{v}', brl(semCarta.valorMes))}</h3>
              <button type="button" className="rxh-voltar" onClick={() => { setPasso(0); track('raiox_refazer', {}); }}>Mudar respostas</button>
            </div>
          )}
          {res && (
            <div className="rxh-res">
              <h3 ref={foco} tabIndex={-1}>{res.pNome}</h3>
              <p>{res.pTxt} {C.pronto}</p>
              <dl>
                <div><dt>{C.rCheia}</dt>{res.k.cheia
                  ? <dd className="hi-num">{brl(res.k.cheia[0])}<small>{C.rCheiaNota.replace('{p}', brl(res.k.cheia[1], true)).replace('{m}', res.k.cheia[3]).replace('{r}', brl(res.k.cheia[1] * 3))}</small></dd>
                  : <dd><small>{C.rSemCheia}</small></dd>}{res.k.longo.cheia && <dd className="rxh-aviso">{longo(C.rLongoCheia, res.k.longo.cheia, 1)}</dd>}</div>
                <div><dt>{C.rMeia}</dt><dd className="hi-num">{brl(res.k.meia[0])}<small>{C.rMeiaNota.replace('{p}', brl(res.k.meia[2], true)).replace('{cheia}', brl(res.k.meia[1], true)).replace('{m}', res.k.meia[3]).replace('{r}', brl(res.k.meia[1] * 3))}</small></dd>{res.k.longo.meia && <dd className="rxh-aviso">{longo(C.rLongoMeia, res.k.longo.meia, 2)}</dd>}</div>
              </dl>
              <p className="rxh-meia">{C.rMeiaExp}</p>
              <label className="rxh-nome"><span className="rotulo">{C.nomeL}</span><input value={nome} onChange={(e) => setNome(Array.from(e.target.value).slice(0, 18).join(''))} placeholder={C.nomePh} autoComplete="given-name" /></label>
              <div className="ci-acoes">
                <a className="bt bt-ouro" href={wa(C.msg.replace('{perfil}', res.pNome).replace('{credito}', brl(res.k.c[0])).replace('{mes}', textoMes(r.mes)))} target="_blank" rel="noopener noreferrer">{C.levar}</a>
                <a className="ci-link" href="#diagnostico" data-plano={res.plano} data-origem="raiox">Levar esta conta para o diagnóstico</a>
                <a className="ci-link" href={res.link} target="_blank" rel="noopener" onClick={() => track('raiox_abrir', {})}>{C.abrir}</a>
              </div>
              <p className="ci-micro rxh-nota">{C.nota}{r.obj === 'renda' ? ' Renda do bem não garantida.' : ''}</p>
              <button type="button" className="rxh-voltar" onClick={() => { setPasso(0); track('raiox_refazer', {}); }}>Mudar respostas</button>
              <RegistroRapido origem="raio-x" objetivo={rot('obj')} nomeInicial={nome} resumo={`Raio-X ${res.pNome}: ${res.contas}.`} />
            </div>
          )}
        </div>

        <aside className="rxh-ficha" aria-label={C.fichaAria}>
          <header><b>{C.ficha}</b><span>{ex ? 'Exemplo' : fim ? C.fichaOk : C.fichaN.replace('{n}', Object.keys(r).length)}</span></header>
          <ol>
            {PERGUNTAS.map((p, i) => (
              <li key={p.id} className={vista[p.id] ? 'on' : passo === i ? 'agora' : ''}>
                <span>{C.campos[p.id]}</span><b>{vista[p.id] ? rot(p.id, vista) : '\u00a0'}</b>
              </li>
            ))}
          </ol>
          {ex ? (
            <p className="rxh-exemplo">Carta que cabe neste exemplo<b className="hi-num">{brl(exK.cheia[0])}</b>Parcela cheia de {brl(exK.cheia[1], true)}, {exK.cheia[3]} meses. Com ½ parcela de {brl(exK.meia[2], true)}, carta de {brl(exK.meia[0])}. Pela tabela HS. Sem data de contemplação garantida.</p>
          ) : (
            <div className="rxh-barra" aria-hidden="true"><i style={{ width: `${(Object.keys(r).length / PERGUNTAS.length) * 100}%` }} /></div>
          )}
        </aside>
      </div>
    </section>
  );
}
