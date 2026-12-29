// Ilustração em linha dourada dos bens (casa, carro, prédio), a mesma do simulador da home.
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' };

export default function LinhaBem({ nome = 'casa', className = '' }) {
  if (nome === 'carro') {
    return (
      <svg viewBox="0 0 120 64" className={className} aria-hidden="true">
        <line x1="4" y1="60" x2="116" y2="60" {...P} />
        <path d="M10 46 V36 Q10 30 18 29 L34 27 L46 14 Q49 11 54 11 H80 Q86 11 90 15 L102 27 Q112 29 112 37 V46 Q112 48 110 48 H100" {...P} />
        <path d="M38 48 H82" {...P} /><path d="M20 48 H12 Q10 48 10 46" {...P} />
        <circle cx="29" cy="48" r="9" {...P} /><circle cx="91" cy="48" r="9" {...P} />
        <path d="M42 27 L52 16 H64 V27 Z" {...P} /><path d="M70 16 H80 Q84 16 86 19 L94 27 H70 Z" {...P} />
      </svg>
    );
  }
  if (nome === 'predio') {
    return (
      <svg viewBox="0 0 120 92" className={className} aria-hidden="true">
        <line x1="4" y1="88" x2="116" y2="88" {...P} /><rect x="18" y="20" width="40" height="68" {...P} /><rect x="64" y="40" width="38" height="48" {...P} />
        <line x1="38" y1="20" x2="38" y2="8" {...P} />
        {[32, 44, 56, 68].map((y) => <g key={y}><line x1="26" y1={y} x2="34" y2={y} {...P} /><line x1="42" y1={y} x2="50" y2={y} {...P} /></g>)}
        {[52, 64].map((y) => <g key={y}><line x1="72" y1={y} x2="80" y2={y} {...P} /><line x1="86" y1={y} x2="94" y2={y} {...P} /></g>)}
        <rect x="34" y="76" width="8" height="12" {...P} /><rect x="79" y="76" width="8" height="12" {...P} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 84" className={className} aria-hidden="true">
      <line x1="4" y1="80" x2="116" y2="80" {...P} /><polyline points="18,80 18,40 60,10 102,40 102,80" {...P} />
      <polyline points="10,46 60,8 110,46" {...P} /><rect x="50" y="52" width="20" height="28" {...P} />
      <rect x="26" y="48" width="16" height="14" {...P} /><rect x="78" y="48" width="16" height="14" {...P} />
      <polyline points="80,24 80,12 90,12 90,31" {...P} />
    </svg>
  );
}
