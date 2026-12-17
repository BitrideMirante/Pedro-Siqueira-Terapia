// Textos das mensagens de WhatsApp e montagem dos links.
//
// Duas dimensões, independentes uma da outra:
//
//   ORIGEM  de onde a pessoa veio. Resolvida no navegador, pelo <Origem />.
//
//     Performance Max        ->  "Vi seu anúncio" / "I saw your ad"
//     campanha de pesquisa   ->  "Achei seu anúncio no Google" / "I found your ad on Google"
//     QR da tela de bloqueio ->  "Peguei seu QR code" / "I scanned your QR code"
//     Instagram              ->  "Vi vocês no Instagram" / "I saw you on Instagram"
//     Perfil da Empresa      ->  "Vi vocês no Google Maps" / "I saw you on Google Maps"
//     TikTok                 ->  "Vi vocês no TikTok" / "I saw you on TikTok"
//     todo o resto           ->  "Vi seu site" / "I saw your website"
//
// As duas campanhas de anúncio só se separam porque cada uma carrega o seu
// próprio sufixo de URL final lá no Google Ads: o=pmax e o=busca. Anúncio
// que chegar sem sufixo cai no texto genérico de anúncio, que é o da
// Performance Max.
//
//   IDIOMA  em que língua a página está. Resolvido no servidor, pela rota:
//           caminho que começa com /en é inglês, qualquer outro é português.
//
// Assim dá pra contar, no celular, quantas conversas cada caminho trouxe de
// verdade. A conversão que o Ads reporta é clique no botão, não conversa
// iniciada, e o QR nunca teve número nenhum.
//
// A primeira linha em inglês espelha a primeira linha em português de
// propósito: ela serve ao mesmo tempo como carimbo de origem e como carimbo
// de idioma, e dá pra identificar a procedência só de bater o olho.
//
// Anúncio ganha de qualquer outra marca: é o caminho que decide dinheiro.
//
// As marcas de canal (qr, ig, gbp, tiktok) vão na mão, no link que o Pedro
// controla em cada lugar: ?o=ig na bio do Instagram, ?o=gbp no campo site do
// Perfil da Empresa, ?o=tiktok na bio do TikTok. Quem chega sem marca
// nenhuma é boca a boca ou busca orgânica, e fica no texto padrão.

export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5551980602183").replace(/\D/g, "");

export type Idioma = "pt" | "en";

export const CANAIS = ["qr", "ig", "gbp", "tiktok"] as const;
export type Canal = (typeof CANAIS)[number];

type Textos = { padrao: string; anuncio: string; busca: string } & Record<Canal, string>;

// Atendimento é o texto dos botões gerais do site.
// Evento é o botão da página de serviços que fala de empresa, casamento, esportivo.
export const MENSAGENS: Record<Idioma, { atendimento: Textos; evento: Textos }> = {
  pt: {
    atendimento: {
      padrao: "Oi, Pedro! Vi seu site e queria saber sobre um atendimento.",
      anuncio: "Oi, Pedro! Vi seu anúncio e queria saber sobre um atendimento.",
      busca: "Oi, Pedro! Achei seu anúncio no Google e queria saber sobre um atendimento.",
      qr: "Oi, Pedro! Peguei seu QR code e queria saber sobre um atendimento.",
      ig: "Oi, Pedro! Vi vocês no Instagram e queria saber sobre um atendimento.",
      gbp: "Oi, Pedro! Vi vocês no Google Maps e queria saber sobre um atendimento.",
      tiktok: "Oi, Pedro! Vi vocês no TikTok e queria saber sobre um atendimento.",
    },
    evento: {
      padrao: "Oi, Pedro! Vi o site e quero conversar sobre massagem para um evento.",
      anuncio: "Oi, Pedro! Vi seu anúncio e quero conversar sobre massagem para um evento.",
      busca: "Oi, Pedro! Achei seu anúncio no Google e quero conversar sobre massagem para um evento.",
      qr: "Oi, Pedro! Peguei seu QR code e quero conversar sobre massagem para um evento.",
      ig: "Oi, Pedro! Vi vocês no Instagram e quero conversar sobre massagem para um evento.",
      gbp: "Oi, Pedro! Vi vocês no Google Maps e quero conversar sobre massagem para um evento.",
      tiktok: "Oi, Pedro! Vi vocês no TikTok e quero conversar sobre massagem para um evento.",
    },
  },
  en: {
    atendimento: {
      padrao: "Hi, Pedro! I saw your website and I'd like to know about a session.",
      anuncio: "Hi, Pedro! I saw your ad and I'd like to know about a session.",
      busca: "Hi, Pedro! I found your ad on Google and I'd like to know about a session.",
      qr: "Hi, Pedro! I scanned your QR code and I'd like to know about a session.",
      ig: "Hi, Pedro! I saw you on Instagram and I'd like to know about a session.",
      gbp: "Hi, Pedro! I saw you on Google Maps and I'd like to know about a session.",
      tiktok: "Hi, Pedro! I saw you on TikTok and I'd like to know about a session.",
    },
    evento: {
      padrao: "Hi, Pedro! I saw your website and I'd like to talk about massage for an event.",
      anuncio: "Hi, Pedro! I saw your ad and I'd like to talk about massage for an event.",
      busca: "Hi, Pedro! I found your ad on Google and I'd like to talk about massage for an event.",
      qr: "Hi, Pedro! I scanned your QR code and I'd like to talk about massage for an event.",
      ig: "Hi, Pedro! I saw you on Instagram and I'd like to talk about massage for an event.",
      gbp: "Hi, Pedro! I saw you on Google Maps and I'd like to talk about massage for an event.",
      tiktok: "Hi, Pedro! I saw you on TikTok and I'd like to talk about massage for an event.",
    },
  },
};

// Os nomes antigos continuam valendo: são o português, que não mudou.
export const MSG_ATENDIMENTO = MENSAGENS.pt.atendimento.padrao;
export const MSG_ATENDIMENTO_ANUNCIO = MENSAGENS.pt.atendimento.anuncio;
export const MSG_ATENDIMENTO_QR = MENSAGENS.pt.atendimento.qr;
export const MSG_EVENTO = MENSAGENS.pt.evento.padrao;
export const MSG_EVENTO_ANUNCIO = MENSAGENS.pt.evento.anuncio;
export const MSG_EVENTO_QR = MENSAGENS.pt.evento.qr;

export function linkWhats(msg: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// Props pra colar num <a>: o link já montado com o texto padrão, mais as
// outras versões guardadas em data-. O componente <Origem /> lê esses
// data- no navegador e troca o texto conforme a origem da visita.
// Nada de adivinhar por substituição de palavra: cada link diz quais são
// as suas próprias versões. Link sem uma das versões fica com o texto
// padrão naquele caso.
export function propsWhats(msg: string, msgAnuncio: string, msgQr?: string, msgBusca?: string) {
  return {
    href: linkWhats(msg),
    "data-wa-anuncio": msgAnuncio,
    ...(msgBusca ? { "data-wa-busca": msgBusca } : {}),
    ...(msgQr ? { "data-wa-qr": msgQr } : {}),
  };
}

// Atalho pros dois usos do site: já escolhe o trio do idioma da página.
// O <Origem /> continua lendo os mesmos data-, então ele não muda.
export type PropsWhats = { href: string } & Record<string, string>;

export function whatsDe(idioma: Idioma, qual: "atendimento" | "evento"): PropsWhats {
  const textos = MENSAGENS[idioma][qual];
  const props: PropsWhats = {
    href: linkWhats(textos.padrao),
    "data-wa-anuncio": textos.anuncio,
    "data-wa-busca": textos.busca,
  };
  // um data- por canal, montado da lista: canal novo entra só em CANAIS
  for (const canal of CANAIS) props[`data-wa-${canal}`] = textos[canal];
  return props;
}
