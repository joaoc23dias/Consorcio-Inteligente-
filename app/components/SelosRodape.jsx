'use client';
import { usePathname } from 'next/navigation';
import Selos from './Selos';

// As páginas que já mostram os selos no corpo não repetem a faixa no rodapé.
const JA_TEM = ['/', '/cartas-contempladas', '/sobre'];

export default function SelosRodape() {
  const rota = usePathname();
  if (JA_TEM.includes(rota)) return null;
  return <div className="wrap"><Selos className="selos-rodape" /></div>;
}
