import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { Medicao } from "@/components/Medicao";
import { Origem } from "@/components/Origem";

export const metadata: Metadata = {
  metadataBase: new URL("https://pedrosiqueiraterapeuta.com.br"),
  title: "Pedro Siqueira — Terapeuta Manual · Quick Massagem & Recovery · Jeri, CE",
  description:
    "Está por Jeri? Recupere o corpo depois da praia, do esporte ou da estrada. Atendimento na hora ou combinado antes.",
  // Comprova pro Google que o site é nosso, pra poder pedir reindexação
  // no Search Console. Não remover: a verificação cai junto.
  verification: {
    google: "216ImHWX-k5X0DgqJ2Zf3cCXQczaICM54TMLhfcyCuY",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#161513",
};

// O idioma do <html> acompanha a rota. O caminho chega aqui pelo cabeçalho
// x-rota, posto pelo middleware.ts, porque o layout raiz não recebe a rota
// por conta própria. Regra: caminho que começa com /en é inglês.
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const rota = (await headers()).get("x-rota") || "/";
  const lang = rota === "/en" || rota.startsWith("/en/") ? "en" : "pt-BR";

  return (
    <html lang={lang}>
      <body>
        {children}
        <Origem />
        <Medicao />
      </body>
    </html>
  );
}
