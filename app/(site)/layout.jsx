import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import BarraMobile from '../components/layout/BarraMobile';
import WhatsFlutuante from '../components/layout/WhatsFlutuante';

export default function SiteLayout({ children }) {
  return (
    <>
      <a href="#conteudo" className="skip">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">{children}</main>
      <BarraMobile />
      <WhatsFlutuante />
      <Footer />
    </>
  );
}
