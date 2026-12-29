'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';
import { Analytics } from '@vercel/analytics/react';
import { guardaUtm } from './conversao/lead';

// Animações de entrada ao rolar (desligadas para quem prefere menos movimento)
// e registro de cliques nos botões de agendamento.
export default function Melhorias() {
  useEffect(() => {
    guardaUtm();
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer;
    if (!reduz && 'IntersectionObserver' in window) {
      const alvos = document.querySelectorAll('main section > .wrap');
      document.documentElement.classList.add('reveal-on');
      observer = new IntersectionObserver(
        (entradas) => {
          entradas.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              observer.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      alvos.forEach((el, idx) => {
        [...el.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 6)));
        if (idx === 0) el.classList.add('in'); else observer.observe(el);
      });
    }

    const clique = (ev) => {
      const link = ev.target.closest('a[href$="#diagnostico"]');
      if (link) {
        const secao = link.closest('section, header');
        track('agendar_clique', { origem: secao?.id || secao?.tagName.toLowerCase() || 'pagina' });
      }
      const zap = ev.target.closest('a[href*="wa.me"]');
      if (zap) {
        const secao = zap.closest('section, header, footer');
        track('whatsapp_clique', { origem: zap.id || secao?.id || secao?.tagName.toLowerCase() || 'pagina', pagina: window.location.pathname });
      }
    };
    document.addEventListener('click', clique);
    // Só um vídeo tocando por vez.
    const umPorVez = (ev) => document.querySelectorAll('video:not([muted])').forEach((v) => { if (v !== ev.target && !v.muted && !ev.target.muted) v.pause(); });
    document.addEventListener('play', umPorVez, true);
    return () => {
      document.removeEventListener('click', clique);
      document.removeEventListener('play', umPorVez, true);
      if (observer) observer.disconnect();
    };
  }, []);
  // O link do Raio-X leva o primeiro nome e as respostas: não vai para a medição.
  return <Analytics beforeSend={(e) => { const u = new URL(e.url); u.searchParams.delete('d'); if (u.hash.startsWith('#d=')) u.hash = ''; return { ...e, url: u.toString() }; }} />;
}
