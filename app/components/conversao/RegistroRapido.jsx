'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { WHATSAPP } from '../../content';
import { enviaLead, whatsValido, semPais, temLink } from './lead';

// Contato opcional nos resultados do simulador, do Raio-X e das cartas.
// Não trava nada: quem quiser segue direto pelo WhatsApp.
export default function RegistroRapido({ origem, objetivo, resumo, nomeInicial = '' }) {
  const id = useId();
  const [erro, setErro] = useState('');
  const [estado, setEstado] = useState('');
  // o botão enviado fica desativado ou some: leva o foco para a resposta, para quem usa teclado ou leitor de tela
  const resposta = useRef(null);
  useEffect(() => { if ((estado === 'ok' || estado === 'falhou') && document.activeElement === document.body) resposta.current?.focus(); }, [estado]);
  const n = useRef(0);
  // Se a conta muda, o aviso do envio anterior deixa de valer.
  useEffect(() => { n.current += 1; setEstado(''); }, [resumo]);

  function enviar(e) {
    e.preventDefault();
    if (estado === 'enviando' || estado === 'ok') return;
    const f = e.currentTarget;
    const nome = f.nome.value.trim();
    const whatsapp = semPais(f.whatsapp.value);
    const falta = !nome || temLink(nome) ? 'Escreva o seu nome, sem links.'
      : !whatsValido(whatsapp) ? 'Confira o número com DDD, por exemplo (19) 99999-9999.'
        : !f.ok.checked ? 'Marque a autorização para eu poder falar com você.' : '';
    setErro(falta);
    if (falta) return;
    const vez = ++n.current;
    const marca = (v) => { if (vez === n.current) setEstado(v); };
    setEstado('enviando');
    const prazo = setTimeout(() => marca('falhou'), 12000);
    enviaLead({ origem, nome, whatsapp, respostas: { Objetivo: objetivo, Simulação: resumo }, consentimento: true, isca: f.ci_vazio.value })
      .then((ok) => { clearTimeout(prazo); marca(ok ? 'ok' : 'falhou'); track(ok ? 'formulario_enviado' : 'formulario_falhou', { origem }); });
  }

  const texto = `Olá, João. Deixei o meu contato no site. ${resumo}`;
  return (
    <details className="rr">
      <summary>Prefere que eu te chame? Deixe o seu WhatsApp</summary>
      <form noValidate onSubmit={enviar} onChange={() => { setErro(''); if (estado === 'falhou') setEstado(''); }}>
        <label htmlFor={`${id}n`}>Seu nome</label>
        <input id={`${id}n`} name="nome" type="text" autoComplete="name" defaultValue={nomeInicial} />
        <label htmlFor={`${id}w`}>Seu WhatsApp</label>
        <input id={`${id}w`} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(19) 99999-9999" />
        <label className="rr-ok"><input type="checkbox" name="ok" /><span>Autorizo João Dias, da Gaia Group, a falar comigo pelo WhatsApp sobre este pedido, conforme a <a href="/privacidade" target="_blank" rel="noopener">Política de Privacidade</a></span></label>
        <input type="text" name="ci_vazio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="rr-isca" />
        {erro && <p className="rr-erro" role="alert">{erro}</p>}
        {estado !== 'ok' && <button type="submit" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Registrando...' : 'Quero ser chamado'}</button>}
        <div role="status" tabIndex={-1} ref={resposta}>
          {estado === 'ok' && <p>Pedido registrado. Vou te chamar pelo WhatsApp.</p>}
          {estado === 'falhou' && <p className="rr-erro">Não consegui confirmar o registro. <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`} target="_blank" rel="noopener noreferrer">Envie pelo WhatsApp</a>.</p>}
        </div>
      </form>
    </details>
  );
}
