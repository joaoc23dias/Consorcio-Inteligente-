// Selos de confiança, como no site oficial da Gaia Group (gaiagroup.com.br): HS Consórcios, ABAC, Banco Central e Reclame Aqui.
const BC = "https://olinda.bcb.gov.br/olinda/servico/Instituicoes_em_funcionamento/versao/v1/odata/SedesConsorcios?$format=text/html&$filter=startswith(CNPJ,'73516106')";
const RA = 'https://www.reclameaqui.com.br/empresa/hs-consorcios/';

export default function Selos({ tom = 'escuro', titulo = 'Gaia Group, representante exclusiva da HS Consórcios', className = '' }) {
  const v = tom === 'claro' ? 'claro' : 'escuro';
  return (
    <div className={`selos selos-${v} ${className}`}>
      <p className="selos-t">{titulo}</p>
      <ul>
        <li><a href="https://www.hsconsorcios.com.br" target="_blank" rel="noopener noreferrer"><img src={`/selos/hs-${v}.png`} alt="HS Consórcios, uma empresa do Grupo Herval" width="666" height="178" className="selo-hs" /></a></li>
        <li><img src={`/selos/abac-${v}.png`} alt="ABAC, Associação Brasileira de Administradoras de Consórcios" width="234" height="231" className="selo-abac" /></li>
        <li><a href={BC} target="_blank" rel="noopener noreferrer"><img src={`/selos/bc-${v}.png`} alt="Banco Central do Brasil: consultar a autorização da HS" width="215" height="187" className="selo-bc" /></a></li>
        <li><a href={RA} target="_blank" rel="noopener noreferrer"><img src={`/selos/ra-${v}.png`} alt="Empresa verificada no Reclame Aqui" width="802" height="246" className="selo-ra" /></a></li>
      </ul>
    </div>
  );
}
