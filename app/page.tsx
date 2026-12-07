import { lerStatus } from "@/lib/kv";
import { Video } from "@/components/Galeria";
import { BarraAcao } from "@/components/BarraAcao";
import { MSG_ATENDIMENTO, MSG_ATENDIMENTO_ANUNCIO, MSG_ATENDIMENTO_QR, linkWhats } from "@/lib/whatsapp";

export const dynamic = "force-dynamic"; // sempre busca o status mais recente

const INSTAGRAM_LINK = process.env.NEXT_PUBLIC_INSTAGRAM_LINK || "https://www.instagram.com/pedrosiqueiraterapeuta/";
const TIKTOK_ATIVO = process.env.NEXT_PUBLIC_TIKTOK_ATIVO === "true";
// Nosso ponto no Google Maps. Dá pra sobrescrever pela Vercel se um dia mudar.
// Todo clique aqui também conta como sinal de relevância pro perfil no Google.
const MAPS_LINK = process.env.NEXT_PUBLIC_MAPS_LINK || "https://maps.google.com/?cid=14033400141301208062";
const TIKTOK_LINK_2 = process.env.NEXT_PUBLIC_TIKTOK_LINK_2 || "https://www.tiktok.com/@quickmassage.viladejeri";

// Quem atende. Pra trocar a foto, é só mudar o caminho em "foto".
const EQUIPE = [
  {
    nome: "Pedro Siqueira",
    funcao: "Terapeuta manual",
    foto: "/quem-atende/pedro-braco.jpg",
    posicao: "57% 50%",
    texto: "Quick massagem e recovery.",
  },
  {
    nome: "Marcela",
    funcao: "Fisioterapeuta",
    foto: "/quem-atende/marcela-retrato.jpg",
    posicao: "50% 35%",
    texto: "Quick massagem e massagem nas pernas, com drenagem e liberação.",
  },
];

export default async function Home() {
  const status = await lerStatus();
  const waUrl = linkWhats(MSG_ATENDIMENTO);
  const ativo = status.ativo;
  const local = status.local || "Local a confirmar";

  // Links com foto da seção final. Cada bloco inteiro é clicável.
  type LinkFoto = { href: string; anuncio?: string; qr?: string; externo: boolean; foto: string; video?: string; posicao?: string; rotulo: string; aoVivo?: boolean; paisagem?: boolean; titulo: string; desc: string };
  const links: LinkFoto[] = [
    {
      href: waUrl,
      anuncio: MSG_ATENDIMENTO_ANUNCIO,
      qr: MSG_ATENDIMENTO_QR,
      externo: true,
      foto: "/quem-atende/pedro-braco.jpg",
      posicao: "50% 45%",
      paisagem: true,
      rotulo: "WhatsApp",
      titulo: "Agendar atendimento",
      desc: "Combine o horário e o local que ficam bons pra você.",
    },
    {
      href: MAPS_LINK,
      externo: true,
      foto: "/fotos/pedro-jeri.jpg",
      posicao: "60% 40%",
      paisagem: true,
      rotulo: ativo ? "Atendendo hoje" : "Hoje",
      aoVivo: ativo,
      titulo: "Onde estamos hoje",
      desc: ativo ? `${local}${status.horario ? ` · ${status.horario}` : ""}` : "Sem ponto fixo. Combine pelo WhatsApp.",
    },
    {
      href: "/servicos",
      externo: false,
      foto: "/galeria/poster-marcela-areia.jpg",
      video: "/galeria/marcela-areia-de-cima.mp4",
      rotulo: "O que a gente faz",
      titulo: "Quick massagem & recovery",
      desc: "Durações, técnicas e como funciona.",
    },
    {
      href: INSTAGRAM_LINK,
      externo: true,
      foto: "/fotos/marcela-atendendo.jpg",
      posicao: "50% 6%",
      rotulo: "Instagram",
      titulo: "Bastidores",
      desc: "@pedrosiqueiraterapeuta",
    },
    ...(TIKTOK_ATIVO
      ? [
          { href: TIKTOK_LINK_2, externo: true, foto: "/fotos/pedro-gesto.jpg", posicao: "50% 55%", rotulo: "TikTok", titulo: "Quick massage Jeri", desc: "@quickmassage.viladejeri" },
        ]
      : []),
  ];

  return (
    <>
      <main>
        {/* HERO */}
        <section className="hero" id="topo">
          <div className="wrap">
            <div className="hero-cabeca">
              <h1 className="display">
                Massagem
                <br />
                {" "}<span className="amp">&amp;</span> recovery
              </h1>
            </div>

            <div className="hero-corpo">
              <p className="lead">
                Quick massagem na cadeira que levamos até você: na praia, na pousada ou no seu evento. Sessão objetiva,
                direto no que o corpo está pedindo.
              </p>
              <div className="hero-acoes">
                <a className="btn btn-escuro" href={waUrl} data-wa-anuncio={MSG_ATENDIMENTO_ANUNCIO} data-wa-qr={MSG_ATENDIMENTO_QR} target="_blank" rel="noreferrer">
                  Chamar no WhatsApp
                </a>
              </div>

            </div>

            <div className="hero-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/hero/atendimento-noite-jeri.jpg" alt="Pedro Siqueira fazendo massagem na cadeira, à noite em Jeri" />
            </div>
          </div>
        </section>

        {/* QUEM ATENDE */}
        <section className="secao">
          <div className="wrap casal">
            <div className="casal-foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/quem-atende/pedro-e-marcela.jpg" alt="Pedro e Marcela, sorrindo, à noite em Jeri" loading="lazy" />
            </div>

            <div className="casal-texto">
              <p className="rotulo">Quem atende</p>
              <h2 className="display">
                Pedro <span className="amp">&amp;</span> Marcela
              </h2>
              <p className="casal-intro">
                Construímos nossa prática juntos no consultório Alba, em Rolante (RS). Em Jeri, levamos esse cuidado até a
                praia: um atendimento completo, feito ao ar livre, com os pés na areia.
              </p>

              <div className="casal-pessoas">
                {EQUIPE.map((p) => (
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
            <h2 className="display">Fale com a gente</h2>
            <p className="lead">Chame no WhatsApp e combine seu atendimento.</p>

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
              <a href="/privacidade">Privacidade</a>
            </div>
          </div>
        </section>
      </main>

      <BarraAcao waUrl={waUrl} waAnuncio={MSG_ATENDIMENTO_ANUNCIO} waQr={MSG_ATENDIMENTO_QR} />
    </>
  );
}
