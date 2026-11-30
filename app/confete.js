"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega o react-confetti num chunk separado, fora do bundle inicial,
// para não atrasar a hidratação da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;

    // Quem pediu menos animação no sistema não recebe confete
    // (e o chunk do react-confetti nem chega a ser baixado): como o tamanho
    // nunca é definido, o componente continua renderizando null.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = null;

    function atualizarTamanho() {
      // Agrupa vários eventos de resize num único render por frame.
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
      });
    }

    // A medida inicial também passa pelo requestAnimationFrame, para não
    // chamar setState de forma síncrona dentro do efeito.
    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho, { passive: true });

    return () => {
      window.removeEventListener("resize", atualizarTamanho);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [terminou]);

  // Depois que o último confete cai, desmonta o canvas e remove o listener.
  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
