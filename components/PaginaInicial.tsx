import { lerStatus } from "@/lib/kv";
import { Video } from "@/components/Galeria";
import { BarraAcao } from "@/components/BarraAcao";
import { SeletorIdioma } from "@/components/SeletorIdioma";
import { whatsDe, type Idioma } from "@/lib/whatsapp";
import { ROTAS, textosDe } from "@/lib/textos";

// A home, uma só, nos dois idiomas. As rotas app/page.tsx (português) e
// app/en/page.tsx (inglês) são só casquinhas em volta deste componente.
// Assim uma mudança de layout entra nas duas versões de uma vez, e o que
// muda entre elas são os textos de lib/textos.ts.

const INSTAGRAM_LINK = process.env.NEXT_PUBLIC_INSTAGRAM_LINK || "https://www.instagram.com/pedrosiqueiraterapeuta/";
const TIKTOK_ATIVO = process.env.NEXT_PUBLIC_TIKTOK_ATIVO === "true";
// Nosso ponto no Google Maps. Dá pra sobrescrever pela Vercel se um dia mudar.
// Todo clique aqui também conta como sinal de relevância pro perfil no Google.
const MAPS_LINK = process.env.NEXT_PUBLIC_MAPS_LINK || "https://maps.google.com/?cid=14033400141301208062";
const TIKTOK_LINK_2 = process.env.NEXT_PUBLIC_TIKTOK_LINK_2 || "https://www.tiktok.com/@quickmassage.viladejeri";

// Pra trocar a foto de quem atende, é só mudar o caminho aqui.
const FOTOS_EQUIPE = [
  { foto: "/quem-atende/pedro-braco.jpg", posicao: "57% 50%" },
  { foto: "/quem-atende/marcela-retrato.jpg", posicao: "50% 35%" },
];

export async function PaginaInicial({ idioma }: { idioma: Idioma }) {
  const t = textosDe(idioma);
  const rotas = ROTAS[idioma];
  const status = await lerStatus();
  const wa = whatsDe(idioma, "atendimento");
  const ativo = status.ativo;
  const local = status.local || "Local a confirmar";

  // Links com foto da seção final. Cada bloco inteiro é clicável.
  type LinkFoto = {
    href: string;
    anuncio?: string;
    busca?: string;
    qr?: string;
    externo: boolean;
    foto: string;
    video?: string;
    posicao?: string;
    rotulo: string;
    aoVivo?: boolean;
    paisagem?: boolean;
    titulo: string;
    desc: string;
  };
  const links: LinkFoto[] = [
    {
      href: wa.href,
      anuncio: wa["data-wa-anuncio"],
      busca: wa["data-wa-busca"],
      qr: wa["data-wa-qr"],
      externo: true,
      foto: "/quem-atende/pedro-braco.jpg",
      posicao: "50% 45%",
      paisagem: true,
      rotulo: t.linkAgendarRotulo,
      titulo: t.linkAgendarTitulo,
      desc: t.linkAgendarDesc,
    },
    {
      href: MAPS_LINK,
      externo: true,
      foto: "/fotos/pedro-jeri.jpg",
      posicao: "60% 40%",
      paisagem: true,
      rotulo: ativo ? t.linkHojeRotuloAtivo : t.linkHojeRotulo,
      aoVivo: ativo,
      titulo: t.linkHojeTitulo,
      desc: ativo ? `${local}${status.horario ? ` · ${status.horario}` : ""}` : t.linkHojeDescParado,
    },
    {
      href: rotas.servicos,
      externo: false,
      foto: "/galeria/poster-marcela-areia.jpg",
      video: "/galeria/marcela-areia-de-cima.mp4",
      rotulo: t.linkServicosRotulo,
      titulo: t.linkServicosTitulo,
      desc: t.linkServicosDesc,
    },
    {
      href: INSTAGRAM_LINK,
      externo: true,
      foto: "/fotos/marcela-atendendo.jpg",
      posicao: "50% 6%",
      rotulo: "Instagram",
      titulo: t.linkInstagramTitulo,
      desc: "@pedrosiqueiraterapeuta",
    },
    ...(TIKTOK_ATIVO
      ? [
          {
            href: TIKTOK_LINK_2,
            externo: true,
            foto: "/fotos/pedro-gesto.jpg",
            posicao: "50% 55%",
            rotulo: "TikTok",
            titulo: t.linkTiktokTitulo,
            desc: "@quickmassage.viladejeri",
          },
        ]
      : []),
  ];

  return (
    <>
      <main>
        {/* HERO */}
        <section className="hero" id="topo">
          <SeletorIdioma idioma={idioma} pagina="inicio" className="idioma-topo" />
          <div className="wrap">
            <div className="hero-cabeca">
              <h1 className="display">
                {t.heroTitulo1}
                <br />
                {" "}<span className="amp">&amp;</span> {t.heroTitulo2}
              </h1>
            </div>

            <div className="hero-corpo">
              <p className="lead">{t.heroLead}</p>
              <div className="hero-acoes">
                <a className="btn btn-escuro" {...wa} target="_blank" rel="noreferrer">
                  {t.btnWhats}
                </a>
              </div>

            </div>

            <div className="hero-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hero/atendimento-noite-jeri.jpg" alt={t.heroFotoAlt} />
            </div>
          </div>
        </section>

        {/* QUEM ATENDE */}
        <section className="secao">
          <div className="wrap casal">
            <div className="casal-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/quem-atende/pedro-e-marcela.jpg" alt={t.casalFotoAlt} loading="lazy" />
            </div>

            <div className="casal-texto">
              <p className="rotulo">{t.quemAtendeRotulo}</p>
              <h2 className="display">
                Pedro <span className="amp">&amp;</span> Marcela
              </h2>
              <p className="casal-intro">{t.casalIntro}</p>

              <div className="casal-pessoas">
                {t.equipe.map((p) => (
                  <div key={p.nome}>
                    <p className="rotulo">{p.funcao}</p>
                    <h3 className="pessoa-nome">{p.nome}</h3>
                    <p className="pessoa-texto">{p.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section className="contato" id="contato">
          <div className="wrap">
            <h2 className="display">{t.contatoTitulo}</h2>
            <p className="lead">{t.contatoLead}</p>

            <div className="links">
              {links.map((l) => {
                const conteudo = (
                  <>
                    <div className="link-foto">
                      {l.video ? (
                        <Video src={l.video} poster={l.foto} legenda={l.titulo} />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={l.foto} alt="" loading="lazy" style={{ objectPosition: l.posicao || "50% 50%" }} />
                      )}
                      {l.href && (
                        <span className="link-seta" aria-hidden>
                          {l.externo ? "↗" : "→"}
                        </span>
                      )}
                    </div>
                    <div className="link-texto">
                      <span className="link-rotulo">
                        {l.aoVivo && <span className="ponto ao-vivo" />}
                        {l.rotulo}
                      </span>
                      <span className="link-titulo">
                        {l.titulo.split("&").map((parte, i) => (
                          <span key={i}>
                            {i > 0 && <span className="amp">&amp;</span>}
                            {parte}
                          </span>
                        ))}
                      </span>
                      <span className="link-desc">{l.desc}</span>
                    </div>
                  </>
                );
                // sem link (ex.: Maps ainda não existe) vira só um bloco, sem seta
                return l.href ? (
                  <a
                    key={l.titulo}
                    className={`link${l.paisagem ? " link-paisagem" : ""}`}
                    href={l.href}
                    {...(l.anuncio ? { "data-wa-anuncio": l.anuncio } : {})}
                    {...(l.busca ? { "data-wa-busca": l.busca } : {})}
                    {...(l.qr ? { "data-wa-qr": l.qr } : {})}
                    {...(l.externo ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {conteudo}
                  </a>
                ) : (
                  <div key={l.titulo} className={`link link-sem-acao${l.paisagem ? " link-paisagem" : ""}`} id="onde-estamos">
                    {conteudo}
                  </div>
                );
              })}
            </div>

            <div className="assinatura">
              <span>Pedro Siqueira &amp; Marcela</span>
              <span>Quick Massagem &amp; Recovery</span>
              <a href="/privacidade">{t.privacidade}</a>
            </div>
          </div>
        </section>
      </main>

      <BarraAcao waUrl={wa.href} waAnuncio={wa["data-wa-anuncio"]} waBusca={wa["data-wa-busca"]} waQr={wa["data-wa-qr"]} rotulo={t.btnWhats} />
    </>
  );
}
