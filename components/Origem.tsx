"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Carimba a origem da visita na mensagem do WhatsApp.
//
// Três caminhos, três textos:
//
//   anúncio  o Google Ads adiciona gclid na URL em todo clique de anúncio
//            (gbraid ou wbraid no tráfego de iOS)
//   busca    anúncio que também traz o=busca, o sufixo de URL final da
//            campanha de pesquisa. A Performance Max manda o=pmax e cai no
//            texto genérico de anúncio, que é o dela
//   QR       o QR da tela de bloqueio aponta pro site com ?o=qr no fim
//   resto    busca orgânica, Perfil da Empresa, Instagram, boca a boca
//
// Se as duas marcas vierem juntas, ganha o anúncio.
//
// Por que no navegador e não na montagem do link: as páginas são
// renderizadas no servidor, e a marca pode já ter saído da URL se a pessoa
// navegou pra outra rota depois de entrar. Guardar na sessionStorage na
// primeira carga e ler de lá resolve isso. A sessão dura o tempo da visita,
// que é o que importa aqui.
//
// Nada disso depende de cookie de terceiros nem de consentimento: as marcas
// vêm na própria URL.

const CHAVE = "origem";
const MARCAS_ANUNCIO = ["gclid", "gbraid", "wbraid"];

type Origem = "anuncio" | "busca" | "qr";

function origemDaVisita(): Origem | null {
  const params = new URLSearchParams(window.location.search);
  const ehAnuncio = MARCAS_ANUNCIO.some((m) => params.get(m));
  const naUrl: Origem | null = ehAnuncio
    ? params.get("o") === "busca"
      ? "busca"
      : "anuncio"
    : params.get("o") === "qr"
      ? "qr"
      : null;

  // Navegação privada ou storage bloqueado: vale o que está na URL agora.
  try {
    const guardada = sessionStorage.getItem(CHAVE) as Origem | null;
    // anúncio ganha de QR, inclusive se o QR tiver chegado primeiro
    const ehAnuncioGuardado = guardada === "anuncio" || guardada === "busca";
    if ((naUrl === "anuncio" || naUrl === "busca") || (naUrl && !ehAnuncioGuardado)) {
      sessionStorage.setItem(CHAVE, naUrl);
      return naUrl;
    }
    return guardada === "anuncio" || guardada === "busca" || guardada === "qr" ? guardada : null;
  } catch {
    return naUrl;
  }
}

export function Origem() {
  const rota = usePathname();

  // Roda na primeira carga e a cada troca de rota, pra pegar também os
  // links da página nova (ex.: o botão do fim da /servicos).
  useEffect(() => {
    const origem = origemDaVisita();
    if (!origem) return;

    document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"]').forEach((a) => {
      // link sem a versão específica cai na de anúncio, e só então no padrão
      const texto =
        origem === "busca"
          ? a.dataset.waBusca ?? a.dataset.waAnuncio
          : origem === "anuncio"
            ? a.dataset.waAnuncio
            : a.dataset.waQr;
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
