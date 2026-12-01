import type { Metadata } from "next";
import { Redirecionar } from "./Redirecionar";

// Link curto pra pedir avaliação. Mandamos pedrosiqueiraterapeuta.com.br/avaliar
// no WhatsApp e a pessoa cai no formulário do Google.
//
// A vantagem de passar por aqui em vez de mandar o g.page direto: a prévia do
// WhatsApp fica nossa (foto, título e texto em português, no nosso domínio),
// e se um dia o link do Google mudar é só trocar esta linha.
const AVALIACAO = "https://g.page/r/Cf7TLI0Tp8DCEBM/review";

const TITULO = "Avalie a Quick Massagem em Jeri";
const DESCRICAO = "Foi bom o atendimento? Deixa uma avaliação rápida, leva um minuto.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  // Sem noindex de propósito: o robô do WhatsApp respeita essa marcação e
  // se recusa a montar a prévia. Como a página redireciona na hora, ela não
  // compete com o site na busca de qualquer jeito.
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: "/avaliar",
    siteName: "Quick Massagem & Recovery",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og/avaliar.jpg", width: 1200, height: 628, alt: "Atendimento na praça da vila, em Jeri" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: ["/og/avaliar.jpg"],
  },
};

export default function Avaliar() {
  return (
    <main>
      <Redirecionar destino={AVALIACAO} />

      <section className="secao">
        <div className="wrap">
          <p className="rotulo">Avaliação</p>
          <h2 className="display">Abrindo o Google…</h2>
          <p className="lead">
            Se não abrir sozinho em alguns segundos, toque no botão abaixo.
          </p>
          <div className="hero-acoes">
            <a className="btn btn-escuro" href={AVALIACAO} rel="noreferrer">
              Deixar avaliação
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
