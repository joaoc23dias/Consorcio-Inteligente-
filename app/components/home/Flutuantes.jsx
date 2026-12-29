// Barra fixa do celular (agendar e WhatsApp) e a caixa de explicação dos termos.
import { WHATSAPP } from '../../content';
import { IconeWhats } from '../layout/WhatsFlutuante';

const MSG = 'Olá, João! Vi o seu site e quero conversar sobre um diagnóstico patrimonial.';

export default function Flutuantes() {
  return (
    <>
      <div className="fixo" id="fixo">
        <a className="bt bt-ouro" id="fixo-a" href="#diagnostico">Agendar diagnóstico</a>
        <a className="fixo-zap" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MSG)}`} target="_blank" rel="noopener noreferrer"><IconeWhats size={22} />WhatsApp</a>
      </div>
      <div className="def" id="def" aria-live="polite" />
    </>
  );
}
