import { WHATSAPP } from './content';

export const metadata = { title: 'Página não encontrada | João Dias · Consórcio Inteligente', robots: { index: false }, alternates: { canonical: null } };

export default function NaoEncontrada() {
  return (
    <main id="conteudo" className="on-green" style={{ background: '#0F2C24', color: '#F3EFE6', padding: 'clamp(72px,10vw,140px) clamp(20px,4vw,56px)', minHeight: '60vh' }}>
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400, fontSize: 'clamp(40px,5vw,64px)', lineHeight: 1.02, margin: 0 }}>Esta página não existe mais.</h1>
        <p style={{ fontSize: 17, lineHeight: 1.65, color: '#C9D3CE', margin: '20px 0 32px', maxWidth: '46ch' }}>O endereço pode ter mudado. Comece pelo simulador ou fale direto comigo no WhatsApp.</p>
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 24px', alignItems: 'center', margin: 0 }}>
          <a href="/" style={{ background: '#CDA662', color: '#0F2C24', borderRadius: 999, padding: '14px 22px', fontWeight: 600, textDecoration: 'none' }}>Ir para o início</a>
          <a href="/simulador" style={{ color: '#F3EFE6', fontWeight: 600 }}>Simulador</a>
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" style={{ color: '#F3EFE6', fontWeight: 600 }}>WhatsApp</a>
        </p>
      </div>
    </main>
  );
}
