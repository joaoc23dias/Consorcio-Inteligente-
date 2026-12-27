import { Suspense } from 'react';
import RaioX from './RaioX';

export const metadata = {
  title: 'Raio-X Patrimonial | João Dias · Consórcio Inteligente',
  description: 'Raio-X Patrimonial montado com as suas respostas e a tabela HS.',
  alternates: { canonical: '/raio-x' },
  robots: { index: false, follow: false },
};

export default function PaginaRaioX() {
  return <Suspense fallback={null}><RaioX /></Suspense>;
}
