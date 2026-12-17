import { Video } from "@/components/Galeria";
import { whatsDe, type Idioma } from "@/lib/whatsapp";
import { ROTAS, textosDe } from "@/lib/textos";
import { SeletorIdioma } from "@/components/SeletorIdioma";

// A página de serviços, uma só, nos dois idiomas. As rotas
// app/servicos/page.tsx (português) e app/en/services/page.tsx (inglês)
// são casquinhas em volta deste componente.

export function PaginaServicos({ idioma }: { idioma: Idioma }) {
  const t = textosDe(idioma);
  const rotas = ROTAS[idioma];
  const wa = whatsDe(idioma, "atendimento");
  const waEventos = whatsDe(idioma, "evento");

  return (
    <main>
      <div className="wrap voltar">
        <a href={rotas.inicio}>{t.voltar}</a>
        <SeletorIdioma idioma={idioma} pagina="servicos" className="idioma-linha" />
      </div>

      <section className="secao secao-servicos">
        <div className="wrap">
          <div className="secao-topo">
            <div>
              <p className="rotulo">{t.servicosRotulo}</p>
              <h2 className="display">
                {t.servicosTitulo1}
                <br />
                <span className="amp">&amp;</span> {t.servicosTitulo2}
              </h2>
            </div>
          </div>

          <div className="duracoes">
            {t.duracoes.map((d) => (
              <div key={d.min}>
                <div className="num">
                  {d.min}
                  <small>{t.minuto}</small>
                </div>
                <div className="desc">{d.desc}</div>
              </div>
            ))}
          </div>

          <div className="servicos-bloco">
            {/* vídeos dos atendimentos: Marcela sempre primeiro */}
            <div className="servicos-videos">
              <div className="servicos-video">
                <Video
                  src="/galeria/marcela-areia-de-cima.mp4"
                  poster="/galeria/poster-marcela-areia.jpg"
                  legenda={t.videoMarcelaLegenda}
                />
              </div>
              <div className="servicos-video">
                <Video
                  src="/galeria/pedro-praca-noite.mp4"
                  poster="/galeria/poster-pedro-praca-noite.jpg"
                  legenda={t.videoPedroLegenda}
                />
              </div>
            </div>
            <div className="servicos">
              {t.blocos.map((b) => (
                <div key={b.rotulo}>
                  <p className="rotulo">{b.rotulo}</p>
                  <p>{b.texto}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="como">
            <div>
              <p className="rotulo">{t.comoEspontaneoRotulo}</p>
              <h4>{t.comoEspontaneoTitulo}</h4>
              <p>
                {t.comoEspontaneoAntes}
                <a href={`${rotas.inicio === "/" ? "/" : rotas.inicio}#contato`} className="link-sublinhado">
                  {t.comoEspontaneoLink}
                </a>
                {t.comoEspontaneoDepois}
              </p>
            </div>
            <div>
              <p className="rotulo">{t.comoCombinadoRotulo}</p>
              <h4>{t.comoCombinadoTitulo}</h4>
              <p>{t.comoCombinadoTexto}</p>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTOS */}
      <section className="secao eventos">
        <div className="wrap">
          <div className="eventos-grid">
            <div>
              <p className="rotulo">{t.eventosRotulo}</p>
              <h2 className="display">
                {t.eventosTitulo1}
                <br />
                {t.eventosTitulo2}
              </h2>
            </div>
            <div className="eventos-texto">
              <p>{t.eventosTexto}</p>
              <ul className="eventos-lista">
                {t.eventosLista.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn btn-escuro" {...waEventos} target="_blank" rel="noreferrer">
                {t.btnEvento}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="contato contato-curto">
        <div className="wrap">
          <h2 className="display">{t.fecharTitulo}</h2>
          <p className="lead">{t.contatoLead}</p>
          <a className="btn btn-claro" {...wa} target="_blank" rel="noreferrer">
            {t.btnWhats}
          </a>
          <div className="assinatura">
            <span>Pedro Siqueira &amp; Marcela</span>
            <span>Quick Massagem &amp; Recovery</span>
            <a href="/privacidade">{t.privacidade}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
