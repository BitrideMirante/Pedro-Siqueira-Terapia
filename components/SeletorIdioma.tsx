import { NOME_IDIOMA, OUTRO, ROTAS, SIGLA_IDIOMA } from "@/lib/textos";
import type { Idioma } from "@/lib/whatsapp";

// O link de troca de idioma, no alto da página.
//
// Fica no topo, e não só no rodapé, por causa de um caso específico: o
// turista que acha o site pela busca ou pelo QR cai na versão em português,
// não entende nada e sai antes de rolar até o fim. Pra ele, link no rodapé
// não existe.
//
// Leva sempre para a página equivalente no outro idioma, nunca para a home
// do outro idioma. A origem da visita vive em sessionStorage e sobrevive à
// troca, então o carimbo do WhatsApp continua certo depois de trocar.
//
// O botão mostra a sigla do idioma de destino, "EN" na página em português
// e "PT" na em inglês. O nome por extenso vai no aria-label e no title.
export function SeletorIdioma({
  idioma,
  pagina,
  className,
}: {
  idioma: Idioma;
  pagina: "inicio" | "servicos";
  className?: string;
}) {
  const outro = OUTRO[idioma];
  const codigo = outro === "en" ? "en" : "pt-BR";

  return (
    <a
      className={`idioma${className ? ` ${className}` : ""}`}
      href={ROTAS[outro][pagina]}
      hrefLang={codigo}
      lang={codigo}
      aria-label={NOME_IDIOMA[outro]}
      title={NOME_IDIOMA[outro]}
    >
      {SIGLA_IDIOMA[outro]}
    </a>
  );
}
