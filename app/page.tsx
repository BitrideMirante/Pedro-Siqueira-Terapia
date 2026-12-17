import type { Metadata } from "next";
import { PaginaInicial } from "@/components/PaginaInicial";

export const dynamic = "force-dynamic"; // sempre busca o status mais recente

// A página em si está em components/PaginaInicial.tsx, compartilhada com a
// versão em inglês (app/en/page.tsx). Aqui fica só o que é desta rota:
// o idioma e as tags de idioma alternativo.
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
      en: "/en",
      "x-default": "/",
    },
  },
};

export default function Home() {
  return <PaginaInicial idioma="pt" />;
}
