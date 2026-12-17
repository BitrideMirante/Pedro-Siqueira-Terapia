import type { Metadata } from "next";
import { PaginaServicos } from "@/components/PaginaServicos";
import { textosDe } from "@/lib/textos";

const t = textosDe("pt");

export const metadata: Metadata = {
  title: t.servicosMetaTitulo,
  description: t.servicosMetaDesc,
  alternates: {
    canonical: "/servicos",
    languages: {
      "pt-BR": "/servicos",
      en: "/en/services",
      "x-default": "/servicos",
    },
  },
};

export default function Servicos() {
  return <PaginaServicos idioma="pt" />;
}
