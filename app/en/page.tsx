import type { Metadata } from "next";
import { PaginaInicial } from "@/components/PaginaInicial";

export const dynamic = "force-dynamic"; // sempre busca o status mais recente

// Espelho em inglês da home. A página é a mesma de app/page.tsx: o que muda
// são os textos, em lib/textos.ts.
export const metadata: Metadata = {
  title: "Pedro Siqueira — Manual Therapist · Quick Massage & Recovery · Jericoacoara, Brazil",
  description:
    "In Jeri? Recover your body after the beach, the sport or the road. Walk up to us, or arrange a time on WhatsApp.",
  alternates: {
    canonical: "/en",
    languages: {
      "pt-BR": "/",
      en: "/en",
      "x-default": "/",
    },
  },
};

export default function HomeEn() {
  return <PaginaInicial idioma="en" />;
}
