import type { Metadata } from "next";
import { PaginaServicos } from "@/components/PaginaServicos";
import { textosDe } from "@/lib/textos";

const t = textosDe("en");

export const metadata: Metadata = {
  title: t.servicosMetaTitulo,
  description: t.servicosMetaDesc,
  alternates: {
    canonical: "/en/services",
    languages: {
      "pt-BR": "/servicos",
      en: "/en/services",
      "x-default": "/servicos",
    },
  },
};

export default function ServicesEn() {
  return <PaginaServicos idioma="en" />;
}
