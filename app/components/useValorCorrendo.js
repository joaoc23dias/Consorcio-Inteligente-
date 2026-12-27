import { useEffect, useRef, useState } from 'react';

// Número que corre até o valor novo, em vez de saltar.
export default function useValorCorrendo(alvo) {
  const [v, setV] = useState(alvo);
  const atual = useRef(alvo);
  useEffect(() => {
    if (alvo == null) return;
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const de = atual.current;
    if (calmo || de === alvo) { atual.current = alvo; setV(alvo); return; }
    let raf; const t0 = performance.now(); const DUR = 520;
    const passo = (t) => {
      const k = Math.min(1, (t - t0) / DUR);
      const e = 1 - Math.pow(1 - k, 3);
      const n = de + (alvo - de) * e;
      atual.current = n; setV(n);
      if (k < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [alvo]);
  return v;
}

