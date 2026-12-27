import HomeInteligente from '../components/HomeInteligente';
import RaioXHome from '../components/RaioXHome';
import AgendarInteligente from '../components/AgendarInteligente';

// Início: simulador com a tabela HS, como funciona pela rolagem, clientes, fontes oficiais,
// quem conduz, o Raio-X Patrimonial na tela e o agendamento do diagnóstico.
export default function Home() {
  return (
    <>
      <HomeInteligente />
      <RaioXHome />
      <AgendarInteligente />
    </>
  );
}
