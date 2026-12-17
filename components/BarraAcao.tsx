"use client";

import { useEffect, useState } from "react";

// Botão de WhatsApp fixo no rodapé da tela.
//
// Ele vigia o BOTÃO do hero, não a seção inteira, e com threshold 1: aparece
// no instante em que o botão de cima deixa de estar inteiro na tela, e some
// quando o botão de cima está inteiro de novo. Nunca aparecem os dois ao
// mesmo tempo, e nunca sobra uma faixa de rolagem sem nenhum botão inteiro.
//
// Vigiar a seção inteira, como era antes, abria um buraco no celular: a foto
// do hero empurra o botão pra logo abaixo da dobra, e a barra só vinha depois
// que o hero todo saía de cena. No meio disso a pessoa via meio botão e mais
// nada.
//
// Some também na seção de contato, que já tem o botão dela.
export function BarraAcao({
  waUrl,
  waAnuncio,
  waBusca,
  waQr,
  rotulo = "Chamar no WhatsApp",
}: {
  waUrl: string;
  waAnuncio: string;
  waBusca: string;
  waQr: string;
  rotulo?: string;
}) {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const botaoTopo = document.querySelector<HTMLElement>(".hero-acoes .btn");
    const contato = document.getElementById("contato");
    if (!botaoTopo || !contato) return;

    // começa visível: se o botão de cima estiver inteiro na tela, o próprio
    // observador corrige na primeira leitura, que vem logo
    let botaoInteiro = false;
    let contatoVisivel = false;
    const atualizar = () => setVisivel(!botaoInteiro && !contatoVisivel);
    atualizar();

    const obsBotao = new IntersectionObserver(
      ([e]) => {
        botaoInteiro = e.intersectionRatio >= 0.99;
        atualizar();
      },
      { threshold: [0, 0.99, 1] }
    );

    const obsContato = new IntersectionObserver(
      ([e]) => {
        contatoVisivel = e.isIntersecting;
        atualizar();
      },
      { threshold: 0.05 }
    );

    obsBotao.observe(botaoTopo);
    obsContato.observe(contato);
    return () => {
      obsBotao.disconnect();
      obsContato.disconnect();
    };
  }, []);

  return (
    <div className={`flutuante ${visivel ? "visivel" : ""}`} aria-hidden={!visivel}>
      <a className="btn btn-escuro" href={waUrl} data-wa-anuncio={waAnuncio} data-wa-busca={waBusca} data-wa-qr={waQr} target="_blank" rel="noreferrer" tabIndex={visivel ? 0 : -1}>
        {rotulo}
      </a>
    </div>
  );
}
