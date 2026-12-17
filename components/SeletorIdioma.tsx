import { NOME_IDIOMA, OUTRO, ROTAS, SIGLA_IDIOMA } from "@/lib/textos";
import type { Idioma } from "@/lib/whatsapp";

function Globo() {
  return (
    <svg className="globo" viewBox="0 0 20 20" aria-hidden focusable="false">
      <circle cx="10" cy="10" r="7.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <ellipse cx="10" cy="10" rx="3.4" ry="7.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.7 7.4h14.6M2.7 12.6h14.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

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
    <span className={`idioma idioma-globo${className ? ` ${className}` : ""}`}>
      <Globo />
      <span className="idioma-atual" aria-current="true">
        {SIGLA_IDIOMA[idioma]}
      </span>
      <span className="idioma-sep" aria-hidden>
        /
      </span>
      <a href={ROTAS[outro][pagina]} hrefLang={codigo} title={NOME_IDIOMA[outro]} aria-label={NOME_IDIOMA[outro]}>
        {SIGLA_IDIOMA[outro]}
      </a>
    </span>
  );
}
