import Hero from '../components/Hero';
import Objetivos from '../components/Objetivos';
import EstrategiaPresente from '../components/EstrategiaPresente';
import Metodo from '../components/Metodo';
import Credenciais from '../components/Credenciais';
import Depoimentos from '../components/Depoimentos';
import CartaJoao from '../components/CartaJoao';
import Agendar from '../components/Agendar';

// Início: topo com plano ao vivo, os quatro objetivos, diagnóstico, como funciona, quem te atende, provas, carta do João e agendamento.
export default function Home() {
  return (
    <>
      <Hero />
      <Objetivos />
      <EstrategiaPresente />
      <Metodo />
      <Credenciais linkSobre />
      <Depoimentos />
      <CartaJoao />
      <Agendar />
    </>
  );
}
