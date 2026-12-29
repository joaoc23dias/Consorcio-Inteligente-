'use client';
import { useEffect, useRef } from 'react';
import './../home-inteligente.css';
import './../cinco-secoes.css';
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
  return (
    <div className="hi inicio5">
      <Abertura />
      <Metodo />
      <Mes />
      <Plano />
      <Confia />
      <Conduz />
      <Clientes />
      {meio}
      <Flutuantes />
    </div>
  );
}
