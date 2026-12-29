// Atalho fixo do plano no celular e a caixa de explicação dos termos.
export default function Flutuantes() {
  return (
    <>
      <div className="fixo" id="fixo">
        <a className="bt bt-ouro" id="fixo-a" href="#diagnostico">Escolher horário com este plano</a>
      </div>
      <div className="def" id="def" aria-live="polite" />
    </>
  );
}
