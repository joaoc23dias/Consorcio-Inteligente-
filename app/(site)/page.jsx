import HomeInteligente from '../components/HomeInteligente';
import RaioXHome from '../components/ferramentas/RaioXHome';
import AgendarInteligente, { FaqAgendar } from '../components/conversao/AgendarInteligente';

// Início: abertura, método, o que acontece todo mês, simulador, fontes, quem conduz, clientes,
// Raio-X (opcional), agendamento e dúvidas.
export default function Home() {
  return (
    <>
      <HomeInteligente meio={<><RaioXHome /><AgendarInteligente /></>} />
      <FaqAgendar />
    </>
  );
}
