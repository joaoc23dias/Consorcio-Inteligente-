import HomeInteligente from '../components/HomeInteligente';
import EstrategiaPresente from '../components/EstrategiaPresente';
import Agendar from '../components/Agendar';

// Início: simulador com a tabela HS, como funciona pela rolagem, clientes, fontes oficiais,
// quem conduz, o diagnóstico por e-mail e o agendamento.
export default function Home() {
  return (
    <>
      <HomeInteligente />
      <EstrategiaPresente />
      <Agendar />
    </>
  );
}
