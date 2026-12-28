// Selos de confiança, como no site oficial da Gaia Group (gaiagroup.com.br): HS Consórcios, ABAC, Banco Central e Reclame Aqui.
export default function Selos({ tom = 'escuro', titulo = 'Corretor autorizado HS Consórcios', className = '' }) {
  const v = tom === 'claro' ? 'claro' : 'escuro';
  return (
    <div className={`selos selos-${v} ${className}`}>
      <p className="selos-t">{titulo}</p>
      <ul>
        <li><img loading="lazy" src="/logo-hs.png" alt="HS Consórcios, uma empresa do Grupo Herval" width="135" height="36" className="selo-hs" /></li>
        <li><img loading="lazy" src={`/selos/abac-${v}.png`} alt="ABAC, Associação Brasileira de Administradoras de Consórcios" width="234" height="231" className="selo-abac" /></li>
        <li><img loading="lazy" src={`/selos/bc-${v}.png`} alt="Banco Central do Brasil" width="215" height="187" className="selo-bc" /></li>
        <li><img loading="lazy" src={`/selos/ra-${v}.png`} alt="Empresa verificada no Reclame Aqui" width="802" height="246" className="selo-ra" /></li>
      </ul>
    </div>
  );
}
