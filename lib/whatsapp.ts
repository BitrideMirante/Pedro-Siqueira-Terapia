// Textos das mensagens de WhatsApp e montagem dos links.
//
// A ideia: a própria mensagem que o cliente manda diz de onde ele veio.
// Quem chega por anúncio do Google Ads manda "Vi seu anúncio", quem chega
// por qualquer outro caminho manda "Vi seu site". Assim dá pra contar, no
// celular, quantas conversas o anúncio trouxe de verdade — a conversão que
// o Ads reporta é clique no botão, não conversa iniciada.
//
// Quem escaneia o QR code da tela de bloqueio nem passa por aqui: aquele QR
// aponta direto pro WhatsApp, com texto próprio ("Peguei seu QR code").

export const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5551980602183").replace(/\D/g, "");

// Atendimento, o texto dos botões gerais do site.
export const MSG_ATENDIMENTO = "Oi, Pedro! Vi seu site e queria saber sobre um atendimento.";
export const MSG_ATENDIMENTO_ANUNCIO = "Oi, Pedro! Vi seu anúncio e queria saber sobre um atendimento.";

// Eventos, o botão da /servicos que fala de empresa, casamento, esportivo.
export const MSG_EVENTO = "Oi, Pedro! Vi o site e quero conversar sobre massagem para um evento.";
export const MSG_EVENTO_ANUNCIO = "Oi, Pedro! Vi seu anúncio e quero conversar sobre massagem para um evento.";

export function linkWhats(msg: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// Props pra colar num <a>: o link já montado com o texto padrão, mais a
// versão de anúncio guardada num data-. O componente <Origem /> lê esse
// data- no navegador e troca o texto quando a visita veio de anúncio.
// Nada de adivinhar por substituição de palavra: cada link diz qual é a
// sua própria versão de anúncio.
export function propsWhats(msg: string, msgAnuncio: string) {
  return {
    href: linkWhats(msg),
    "data-wa-anuncio": msgAnuncio,
  };
}
