"use client";

import { useEffect } from "react";

// Manda a pessoa pro formulário de avaliação do Google.
//
// Por que não um redirect de servidor: o WhatsApp e as redes só leem o HTML,
// não executam script. Se o servidor redirecionasse, elas nunca veriam a
// prévia, só o Google Maps do outro lado. Então a página responde normal,
// com as meta tags, e o navegador de gente de verdade segue adiante.
export function Redirecionar({ destino }: { destino: string }) {
  useEffect(() => {
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === "function") {
      gtag("event", "clique_avaliar");
    }
    // replace em vez de href: não deixa a pessoa cair aqui de novo no "voltar"
    window.location.replace(destino);
  }, [destino]);

  return null;
}
