"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Carimba a origem da visita na mensagem do WhatsApp.
//
// O Google Ads adiciona um parâmetro na URL em todo clique de anúncio
// (gclid, ou gbraid/wbraid no tráfego de iOS). Se ele estiver lá, todo link
// de WhatsApp da página passa a abrir com a mensagem de anúncio.
//
// Por que no navegador e não na montagem do link: as páginas são
// renderizadas no servidor, e o parâmetro pode já ter saído da URL se a
// pessoa navegou pra outra rota depois de entrar. Guardar na sessionStorage
// na primeira carga e ler de lá resolve isso. A sessão dura o tempo da
// visita, que é o que importa aqui.
//
// Nada disso depende de cookie de terceiros nem de consentimento: o
// parâmetro vem na própria URL.

const CHAVE = "origem-anuncio";
const MARCAS = ["gclid", "gbraid", "wbraid"];

function veioDeAnuncio() {
  const naUrl = MARCAS.some((m) => new URLSearchParams(window.location.search).get(m));

  // Navegação privada ou storage bloqueado: vale o que está na URL agora.
  try {
    if (naUrl) sessionStorage.setItem(CHAVE, "1");
    return sessionStorage.getItem(CHAVE) === "1";
  } catch {
    return naUrl;
  }
}

export function Origem() {
  const rota = usePathname();

  // Roda na primeira carga e a cada troca de rota, pra pegar também os
  // links da página nova (ex.: o botão do fim da /servicos).
  useEffect(() => {
    if (!veioDeAnuncio()) return;

    document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"][data-wa-anuncio]').forEach((a) => {
      const texto = a.dataset.waAnuncio;
      if (!texto) return;
      try {
        const url = new URL(a.href);
        a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(texto)}`;
      } catch {
        // link estranho: deixa como está
      }
    });
  }, [rota]);

  return null;
}
