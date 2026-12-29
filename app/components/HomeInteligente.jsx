'use client';
import { useEffect, useRef } from 'react';
import '../home-inteligente.css';
import '../cinco-secoes.css';
import iniciar from './home/motor';
import Abertura from './home/Abertura';
import Metodo from './home/Metodo';
import Mes from './home/Mes';
import Plano from './home/Plano';
import Confia from './home/Confia';
import Conduz from './home/Conduz';
import Clientes from './home/Clientes';
import Flutuantes from './home/Flutuantes';

// Início nas cinco seções da arquitetura aprovada: abertura, método (com "todo mês"),
// simulação, autoridade e diagnóstico (`meio`: Raio-X e agendamento).
export default function HomeInteligente({ meio }) {
  const ligado = useRef(false);
  useEffect(() => {
    if (ligado.current) return;
    ligado.current = true;
    iniciar();
  }, []);
  // Uma ação dourada por tela: o botão do topo só fica dourado quando não há outro à vista.
  useEffect(() => {
    const vistos = new Set();
    const marcar = () => document.body.classList.toggle('sem-primario', vistos.size === 0);
    const obs = new IntersectionObserver((itens) => {
      itens.forEach((i) => (i.isIntersecting ? vistos.add(i.target) : vistos.delete(i.target)));
      marcar();
    }, { rootMargin: '-72px 0px 0px 0px' });
    document.querySelectorAll('main .bt-ouro, main .btn:not(.btn-sm), main button[type=submit]').forEach((el) => obs.observe(el));
    return () => { obs.disconnect(); document.body.classList.remove('sem-primario'); };
  }, []);
  return (
    <div className="hi inicio5">
      <Abertura />
      <Metodo />
      <Mes />
      <Plano />
      <Confia />
      <div className="quem-relatos">
        <Conduz />
        <Clientes />
      </div>
      {meio}
      <Flutuantes />
    </div>
  );
}
