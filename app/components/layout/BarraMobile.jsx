'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@vercel/analytics';
import { WHATSAPP } from '../../content';
import { IconeWhats } from './WhatsFlutuante';

export default function BarraMobile() {
  const caminho = usePathname();
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('.mesa-ctas, .ci-painel, .pi-topo');
    const diag = document.getElementById('diagnostico');
    let passouHero = false, noDiag = false;
    const atualizar = () => setVisivel(passouHero && !noDiag);
    const io1 = new IntersectionObserver(([e]) => { passouHero = !e.isIntersecting && e.boundingClientRect.top < 0; atualizar(); });
    const io2 = new IntersectionObserver(([e]) => { noDiag = e.isIntersecting; atualizar(); });
    const rolou = () => { passouHero = window.scrollY > 600; atualizar(); };
    if (hero) io1.observe(hero); else { window.addEventListener('scroll', rolou, { passive: true }); rolou(); }
    if (diag) io2.observe(diag);
    return () => { window.removeEventListener('scroll', rolou); io1.disconnect(); io2.disconnect(); };
  }, [caminho]);

  const cartas = caminho === '/cartas-contempladas';
  const msg = cartas ? 'Olá, João. Vim pela página de cartas contempladas e quero uma cotação.' : 'Olá, João! Vi o seu site e quero conversar sobre um diagnóstico patrimonial.';
  // Na home, o simulador tem a própria barra de WhatsApp com o plano montado.
  if (caminho === '/') return null;
  return (
    <div className={`barra-mobile${visivel ? ' on' : ''}`} aria-hidden={!visivel}>
      <a href={cartas ? '#triagem' : '/#diagnostico'} className="btn btn-pri" tabIndex={visivel ? 0 : -1} onClick={() => track('barra_mobile', { acao: cartas ? 'triagem' : 'diagnostico' })}>{cartas ? 'Pedir cotação' : 'Agendar diagnóstico'}</a>
      <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="btn barra-wa" aria-label="Conversar no WhatsApp" tabIndex={visivel ? 0 : -1} onClick={() => track('barra_mobile', { acao: 'whatsapp' })}>
        <IconeWhats size={24} />
      </a>
    </div>
  );
}
