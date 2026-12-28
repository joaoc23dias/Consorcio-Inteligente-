import HomeInteligente from '../components/HomeInteligente';
import RaioXHome from '../components/RaioXHome';
import AgendarInteligente, { FaqAgendar } from '../components/AgendarInteligente';

// Início: simulador com a tabela HS, agendamento do diagnóstico, como funciona pela rolagem, clientes, fontes oficiais,
// quem conduz, o Raio-X Patrimonial na tela e as dúvidas.
export default function Home() {
  return (
    <>
      <HomeInteligente meio={<AgendarInteligente />} />
      <RaioXHome />
      <FaqAgendar />
    </>
  );
}
