// Textos das mensagens de WhatsApp e montagem dos links.
//
// A ideia: a própria mensagem que o cliente manda diz de onde ele veio.
// São três caminhos e três textos:
//
//   anúncio do Google Ads  ->  "Vi seu anúncio"
//   QR da tela de bloqueio ->  "Peguei seu QR code"
//   todo o resto           ->  "Vi seu site"
//
// Assim dá pra contar, no celular, quantas conversas cada caminho trouxe de
// verdade. A conversão que o Ads reporta é clique no botão, não conversa
// iniciada, e o QR nunca teve número nenhum.
//
// Se as duas marcas vierem juntas, ganha o anúncio: é o caminho que decide
// dinheiro.

export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5551980602183").replace(/\D/g, "");

// Atendimento, o texto dos botões gerais do site.
export const MSG_ATENDIMENTO = "Oi, Pedro! Vi seu site e queria saber sobre um atendimento.";
export const MSG_ATENDIMENTO_ANUNCIO = "Oi, Pedro! Vi seu anúncio e queria saber sobre um atendimento.";
export const MSG_ATENDIMENTO_QR = "Oi, Pedro! Peguei seu QR code e queria saber sobre um atendimento.";

// Eventos, o botão da /servicos que fala de empresa, casamento, esportivo.
export const MSG_EVENTO = "Oi, Pedro! Vi o site e quero conversar sobre massagem para um evento.";
export const MSG_EVENTO_ANUNCIO = "Oi, Pedro! Vi seu anúncio e quero conversar sobre massagem para um evento.";
export const MSG_EVENTO_QR = "Oi, Pedro! Peguei seu QR code e quero conversar sobre massagem para um evento.";

export function linkWhats(msg: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// Props pra colar num <a>: o link já montado com o texto padrão, mais as
// outras versões guardadas em data-. O componente <Origem /> lê esses
// data- no navegador e troca o texto conforme a origem da visita.
// Nada de adivinhar por substituição de palavra: cada link diz quais são
// as suas próprias versões. Link sem uma das versões fica com o texto
// padrão naquele caso.
export function propsWhats(msg: string, msgAnuncio: string, msgQr?: string) {
  return {
    href: linkWhats(msg),
    "data-wa-anuncio": msgAnuncio,
    ...(msgQr ? { "data-wa-qr": msgQr } : {}),
  };
}
