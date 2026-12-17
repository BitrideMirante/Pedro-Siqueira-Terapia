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
//   canal    link que o Pedro controla e marcou na mão:
//              ?o=qr      QR da tela de bloqueio
//              ?o=ig      bio do Instagram e figurinha de story
//              ?o=gbp     campo site do Perfil da Empresa
//              ?o=tiktok  bio do TikTok
//   resto    busca orgânica e boca a boca
//
// Se vierem juntas, ganha o anúncio. Entre canais, vale o primeiro da visita.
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
const CANAIS = ["qr", "ig", "gbp", "tiktok"] as const;

type Canal = (typeof CANAIS)[number];
type Origem = "anuncio" | "busca" | Canal;

const ehAnuncio = (o: Origem | null) => o === "anuncio" || o === "busca";

function origemDaVisita(): Origem | null {
  const params = new URLSearchParams(window.location.search);
  const o = params.get("o");
  const veioDeAnuncio = MARCAS_ANUNCIO.some((m) => params.get(m));
  const naUrl: Origem | null = veioDeAnuncio
    ? o === "busca"
      ? "busca"
      : "anuncio"
    : CANAIS.includes(o as Canal)
      ? (o as Canal)
      : null;

  // Navegação privada ou storage bloqueado: vale o que está na URL agora.
  try {
    const guardada = sessionStorage.getItem(CHAVE) as Origem | null;
    // anúncio ganha de canal, inclusive se o canal tiver chegado primeiro
    if (ehAnuncio(naUrl) || (naUrl && !ehAnuncio(guardada))) {
      sessionStorage.setItem(CHAVE, naUrl as Origem);
      return naUrl;
    }
    return guardada && (ehAnuncio(guardada) || CANAIS.includes(guardada as Canal)) ? guardada : null;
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
      // data-wa-busca cai em data-wa-anuncio; link sem a versão fica no padrão
      const texto =
        origem === "busca"
          ? a.dataset.waBusca ?? a.dataset.waAnuncio
          : origem === "anuncio"
            ? a.dataset.waAnuncio
            : a.dataset[`wa${origem.charAt(0).toUpperCase()}${origem.slice(1)}`];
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
