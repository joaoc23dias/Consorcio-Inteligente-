'use client';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import '../../home-inteligente.css';
import '../../cartas-inteligente.css';
import '../../paginas-inteligente.css';
import { PERGUNTAS, calcula, perfil, brl, codifica, creditos, respostasValidas } from '../../raiox';
import { RX as C } from '../paginasCopy';
import RegistroRapido from '../conversao/RegistroRapido';
import { linkWhats as wa } from '../../lib/whatsapp';


// Raio-X ao vivo: a pessoa move o crédito e os meses, e as parcelas da tabela HS respondem na hora.
// Enquanto ela não mexe no crédito, o valor na tela é só um exemplo e não vai para lugar nenhum.
const INICIAL = { obj: 'imovel', cred: 300000 };
const REFINOS = ['tempo', 'rec', 'pri'];
const pergunta = (id) => PERGUNTAS.find((p) => p.id === id);
const rotulo = (id, v) => (pergunta(id).op.find(([x]) => x === v) || [, ''])[1];

function Grupo({ nome, titulo, opcoes, valor, muda, className = '' }) {
  return (
    <fieldset className={`rxh-grupo ${className}`}>
      <legend>{titulo}</legend>
      <div>{opcoes.map(([v, t]) => (
        <label key={v}><input type="radio" name={nome} value={v} checked={valor === v} onChange={() => muda(v)} /><span>{t}</span></label>
      ))}</div>
    </fieldset>
  );
}

// Um traço por mês do plano: a altura é a parcela daquele mês; ouro até o mês de exemplo.
function Regua({ n, m, antes, depois, teto, muda, max }) {
  const toque = (e) => {
    if (e.type === 'pointermove' && !e.buttons) return;
    const c = e.currentTarget.getBoundingClientRect();
    muda(Math.min(max, Math.max(1, Math.round(((e.clientX - c.left) / c.width) * n))));
  };
  return (
    <svg className="rxh-regua" viewBox={`0 0 ${n} 100`} preserveAspectRatio="none" aria-hidden="true" onPointerDown={toque} onPointerMove={toque}>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={i + 0.2} y="0" width="0.6" height="100" className={i < m ? 'ate' : 'apos'} style={{ transform: `scaleY(${(i < m ? antes : depois) / teto})` }} />
      ))}
    </svg>
  );
}

export default function RaioXHome() {
  const [r, setR] = useState(INICIAL);
  const [escolheu, setEscolheu] = useState(false);
  const [modo, setModo] = useState('meia');
  const [apos, setApos] = useState('diluida');
  const [longo, setLongo] = useState(false);
  const [mes, setMes] = useState(24);
  const [nome, setNome] = useState('');
  const serieRef = useRef(String(Date.now()).slice(-5));
  const iniciou = useRef(false);
  const terminou = useRef(false);

  const inicia = (dados) => { if (!iniciou.current) { iniciou.current = true; track('raiox_inicio', dados || {}); } };
  const lista = creditos(r.obj);
  const pos = Math.max(0, lista.indexOf(r.cred));

  const trocaObjetivo = (obj) => {
    inicia({ obj });
    setR((v) => {
      const novas = creditos(obj);
      // Imóvel e veículo têm créditos diferentes: vale o mais próximo da tabela.
      const cred = novas.includes(v.cred) ? v.cred : novas.reduce((a, b) => (Math.abs(b - v.cred) < Math.abs(a - v.cred) ? b : a));
      if (cred !== v.cred) setEscolheu(false);
      return { ...v, obj, cred };
    });
    setLongo(false);
    track('raiox_resposta', { p: 'obj', v: obj });
  };
  const trocaCredito = (i) => {
    const cred = lista[Math.min(lista.length - 1, Math.max(0, i))];
    inicia(); setEscolheu(true); setLongo(false); setR((v) => ({ ...v, cred }));
  };
  const soltaCredito = () => track('raiox_resposta', { p: 'cred', v: String(r.cred) });
  const responde = (id, v) => { inicia(); setR((de) => ({ ...de, [id]: v })); track('raiox_resposta', { p: id, v }); };

  useEffect(() => {
    const comObjetivo = (e) => trocaObjetivo(e.detail);
    window.addEventListener('raiox-objetivo', comObjetivo);
    return () => window.removeEventListener('raiox-objetivo', comObjetivo);
    // trocaObjetivo só usa atualizadores de estado; registrar uma vez basta.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const completo = escolheu && respostasValidas(r);
  useEffect(() => { if (completo && !terminou.current) { terminou.current = true; track('raiox_fim', {}); } }, [completo]);

  const k = calcula(r);
  const usaLongo = longo && Boolean(k.alt);
  const [cheia, meia, n] = usaLongo ? k.alt : [k.c[1], k.c[2], k.c[3]];
  const max = Math.floor(n / 2);
  const m = Math.min(mes, max);
  const antes = modo === 'meia' ? meia : cheia;
  const depois = modo === 'meia' && apos === 'diluida' ? cheia + ((cheia - meia) * m) / (n - m) : cheia;
  const abatido = modo === 'meia' && apos === 'abatida' ? (cheia - meia) * m : 0;

  const bemRot = rotulo('obj', r.obj);
  const objetivo = r.obj === 'veiculo' ? 'Veículo' : r.obj === 'imovel' || r.obj === 'terreno' ? 'Imóvel' : 'Patrimônio';
  const contas = `carta de ${brl(r.cred)}, ${n} meses, parcela cheia de ${brl(cheia, true)} ou ½ de ${brl(meia, true)}`;
  const plano = JSON.stringify({ objetivo, texto: `${contas} (Raio-X: ${bemRot.toLowerCase()})` });
  const faltam = REFINOS.filter((id) => !r[id]).length;

  let res = null;
  if (completo) {
    const [pNome, pTxt] = perfil(r);
    const serie = serieRef.current;
    // O nome fica só neste navegador: se fosse no link, qualquer pessoa poderia montar um com o nome de outra.
    try { window.localStorage.setItem(`rx-nome-${serie}`, nome.trim()); } catch { /* sem armazenamento, o Raio-X sai sem nome */ }
    res = { pNome, pTxt, link: `/raio-x#d=${codifica({ r, serie })}` };
  }

  return (
    <section className="hi rxh" id="estrategia" aria-labelledby="rxh-t">
      <div className="rxh-topo">
        <h2 id="rxh-t" className="hi-h2">{C.h2}</h2>
        <div>
          <p className="rxh-lead">{C.lead}</p>
          <a className="rxh-pular" href="#diagnostico">Prefiro escolher o horário</a>
        </div>
      </div>

      <Grupo nome="rxh-obj" className="rxh-objetivo" titulo={pergunta('obj').t} opcoes={pergunta('obj').op} valor={r.obj} muda={trocaObjetivo} />

      <div className="rxh-grade">
        <div className="rxh-painel">
          <div className="rxh-cred">
            <label htmlFor="rxh-credito">{C.rCred}{!escolheu && <em>Exemplo</em>}</label>
            <output htmlFor="rxh-credito" className="rxh-grande hi-num">{brl(r.cred)}</output>
            <div className="rxh-ctl">
              <button type="button" aria-label="Crédito anterior da tabela" onClick={() => { trocaCredito(pos - 1); track('raiox_resposta', { p: 'cred', v: 'menos' }); }} disabled={pos === 0}>−</button>
              <input id="rxh-credito" type="range" min="0" max={lista.length - 1} step="1" value={pos} aria-valuetext={brl(r.cred)} style={{ '--p': `${(pos / (lista.length - 1)) * 100}%` }}
                onChange={(e) => trocaCredito(Number(e.target.value))} onPointerUp={soltaCredito} />
              <button type="button" aria-label="Próximo crédito da tabela" onClick={() => { trocaCredito(pos + 1); track('raiox_resposta', { p: 'cred', v: 'mais' }); }} disabled={pos === lista.length - 1}>+</button>
            </div>
            <p className="rxh-faixa"><span>{brl(lista[0])}</span><span>{escolheu ? '' : 'Arraste para escolher o seu'}</span><span>{brl(lista.at(-1))}</span></p>
          </div>

          <Grupo nome="rxh-modo" titulo="Como começar pagando" opcoes={[['meia', C.rMeia], ['cheia', C.rCheia]]} valor={modo} muda={(v) => { inicia(); setModo(v); }} />
          {k.alt && <Grupo nome="rxh-prazo" titulo="Prazo da carta" opcoes={[['n', `${k.c[3]} meses`], ['l', `${k.alt[2]} meses`]]} valor={usaLongo ? 'l' : 'n'} muda={(v) => { inicia(); setLongo(v === 'l'); }} />}

          <dl className="rxh-leituras">
            <div className="principal"><dt>{modo === 'meia' ? C.rMeia : C.rCheia}</dt><dd className="hi-num">{brl(antes, true)}</dd><dd className="sub">{modo === 'meia' ? C.rMeiaNota.replace('{cheia}', brl(cheia, true)) : `${n} meses`}</dd></div>
            <div><dt>Renda mínima</dt><dd className="hi-num">{brl(cheia * 3)}</dd><dd className="sub">para liberar o crédito</dd></div>
          </dl>

          <div className="rxh-meses">
            <p className="rxh-meses-t"><b>Régua dos Meses</b><span>{n} meses</span></p>
            <Regua n={n} m={m} antes={antes} depois={depois} teto={cheia * 1.5} max={max} muda={(v) => { inicia(); setMes(v); }} />
            <label className="rxh-mes">
              <span>Se a contemplação vier no mês <b className="hi-num">{m}</b></span>
              <input type="range" min="1" max={max} value={m} style={{ '--p': `${((m - 1) / (max - 1)) * 100}%` }} onChange={(e) => { inicia(); setMes(Number(e.target.value)); }} />
            </label>
            {modo === 'meia' && <Grupo nome="rxh-apos" titulo="Depois dela, a diferença" opcoes={[['diluida', 'Entra nas parcelas'], ['abatida', 'Sai do crédito']]} valor={apos} muda={(v) => { inicia(); setApos(v); }} />}
            <p className="rxh-conta" aria-live="polite">
              Até o mês {m}: <b>{brl(antes, true)}</b>. Depois: <b>{brl(depois, true)}</b>{abatido ? <>, com crédito de <b>{brl(r.cred - abatido)}</b></> : null}.
            </p>
            <p className="rxh-fonte">Mês de exemplo, até a metade do prazo. Sem data de contemplação garantida. Estimativa pela tabela HS, sem o reajuste anual.</p>
          </div>
        </div>

        <div className="rxh-lado">
          {REFINOS.map((id) => <Grupo key={id} nome={`rxh-${id}`} titulo={pergunta(id).t} opcoes={pergunta(id).op} valor={r[id]} muda={(v) => responde(id, v)} className="rxh-lista" />)}

          {res ? (
            <div className="rxh-res">
              <h3>{res.pNome}</h3>
              <p>{res.pTxt} {C.pronto}</p>
              <p className="rxh-meia">{C.rMeiaExp}</p>
              <label className="rxh-nome"><span className="rotulo">{C.nomeL}</span><input value={nome} onChange={(e) => setNome(Array.from(e.target.value).slice(0, 18).join(''))} placeholder={C.nomePh} autoComplete="given-name" /></label>
              <div className="ci-acoes">
                <a className="bt bt-ouro" href={wa(C.msg.replace('{perfil}', res.pNome).replace('{credito}', brl(r.cred)))} target="_blank" rel="noopener noreferrer">{C.levar}</a>
                <a className="ci-link" href="#diagnostico" data-plano={plano} data-origem="raiox">Levar esta conta para o diagnóstico</a>
                <a className="ci-link" href={res.link} target="_blank" rel="noopener" onClick={() => track('raiox_abrir', {})}>{C.abrir}</a>
              </div>
              <p className="ci-micro rxh-nota">{C.nota}{r.obj === 'renda' ? ' Renda do bem não garantida.' : ''}</p>
              <RegistroRapido origem="raio-x" objetivo={bemRot} nomeInicial={nome} resumo={`Raio-X ${res.pNome}: ${contas}.`} />
            </div>
          ) : (
            <div className="rxh-falta">
              <p>{!escolheu ? 'Escolha o seu crédito no controle' : `Falta ${faltam} ${faltam === 1 ? 'resposta' : 'respostas'}`} para ver o seu perfil e o Raio-X completo.</p>
              {escolheu ? <a className="ci-link" href="#diagnostico" data-plano={plano} data-origem="raiox">Levar esta conta para o diagnóstico</a> : <a className="ci-link" href="#diagnostico">Agendar diagnóstico</a>}
              <p className="ci-micro rxh-nota">{C.nota}{r.obj === 'renda' ? ' Renda do bem não garantida.' : ''}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
