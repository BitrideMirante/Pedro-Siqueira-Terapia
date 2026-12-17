// Toda a copy do site nos dois idiomas, num lugar só.
//
// O idioma vem da rota, resolvido no servidor: caminho que começa com /en é
// inglês, qualquer outro é português. As páginas em si são as mesmas, em
// components/PaginaInicial.tsx e components/PaginaServicos.tsx, e recebem
// daqui o conjunto de textos do idioma que estão renderizando.
//
// Uma diferença é proposital e não é erro: a versão em português oferece ir
// até a pousada, a versão em inglês não. O motivo está no documento
// "Site em inglês: orientação de implementação", na seção sobre a
// divergência. Em inglês "we come to your room" atrai, sozinho, contato que
// não é de massagem. Quem for mexer aqui não deve "consertar" essa
// diferença igualando os dois textos.

import type { Idioma } from "@/lib/whatsapp";

export const ROTAS: Record<Idioma, { inicio: string; servicos: string }> = {
  pt: { inicio: "/", servicos: "/servicos" },
  en: { inicio: "/en", servicos: "/en/services" },
};

// O seletor de idioma leva sempre para a página equivalente, não para a
// home do outro idioma: de /servicos vai pra /en/services, e vice-versa.
export const OUTRO: Record<Idioma, Idioma> = { pt: "en", en: "pt" };
export const NOME_IDIOMA: Record<Idioma, string> = { pt: "Português", en: "English" };
// O botão mostra a sigla; o nome por extenso vai no aria-label, pra quem usa
// leitor de tela não ouvir duas letras soltas.
export const SIGLA_IDIOMA: Record<Idioma, string> = { pt: "PT", en: "EN" };

export type Textos = ReturnType<typeof textosDe>;

const PT = {
  heroTitulo1: "Massagem",
  heroTitulo2: "recovery",
  heroLead:
    "Quick massagem na cadeira que levamos até você: na praia, na pousada ou no seu evento. Sessão objetiva, direto no que o corpo está pedindo.",
  heroFotoAlt: "Pedro Siqueira fazendo massagem na cadeira, à noite em Jeri",
  btnWhats: "Chamar no WhatsApp",

  quemAtendeRotulo: "Quem atende",
  casalFotoAlt: "Pedro e Marcela, sorrindo, à noite em Jeri",
  casalIntro:
    "Construímos nossa prática juntos no consultório Alba, em Rolante (RS). Em Jeri, levamos esse cuidado até a praia: um atendimento completo, feito ao ar livre, com os pés na areia.",
  equipe: [
    { nome: "Pedro Siqueira", funcao: "Terapeuta manual", texto: "Quick massagem e recovery." },
    { nome: "Marcela", funcao: "Fisioterapeuta", texto: "Quick massagem e massagem nas pernas, com drenagem e liberação." },
  ],

  contatoTitulo: "Fale com a gente",
  contatoLead: "Chame no WhatsApp e combine seu atendimento.",

  linkAgendarRotulo: "WhatsApp",
  linkAgendarTitulo: "Agendar atendimento",
  linkAgendarDesc: "Combine o horário e o local que ficam bons pra você.",
  linkHojeRotuloAtivo: "Atendendo hoje",
  linkHojeRotulo: "Hoje",
  linkHojeTitulo: "Onde estamos hoje",
  linkHojeDescParado: "Sem ponto fixo. Combine pelo WhatsApp.",
  linkServicosRotulo: "O que a gente faz",
  linkServicosTitulo: "Quick massagem & recovery",
  linkServicosDesc: "Durações, técnicas e como funciona.",
  linkInstagramTitulo: "Bastidores",
  linkTiktokTitulo: "Quick massage Jeri",

  privacidade: "Privacidade",

  // ----- página de serviços -----
  servicosMetaTitulo: "Quick Massagem & Recovery · Pedro Siqueira & Marcela · Jeri, CE",
  servicosMetaDesc:
    "Quick massagem na cadeira, recovery e massagem nas pernas com drenagem e liberação. Sessões de 15, 20 ou 30 minutos. Também levamos a massagem pro seu evento.",
  voltar: "← Voltar ao início",
  servicosRotulo: "O que a gente faz",
  servicosTitulo1: "Quick massagem",
  servicosTitulo2: "recovery",
  minuto: "min",
  duracoes: [
    { min: "15", desc: "Pausa rápida" },
    { min: "20", desc: "Alívio rápido" },
    { min: "30", desc: "Completa" },
  ],
  videoMarcelaLegenda: "Marcela atendendo na areia, vista de cima",
  videoPedroLegenda: "Pedro atendendo na praça da vila, à noite",
  blocos: [
    {
      rotulo: "Quick Massagem · a cadeira",
      texto: "A cadeira de massagem que levamos até você: leve, prática e pronta pra atender ao ar livre.",
    },
    {
      rotulo: "Recovery · a técnica",
      texto:
        "Misturo várias terapias numa sessão só, de acordo com o que o seu corpo está pedindo naquele dia. Na Quick, a massagem é objetiva: vai direto no que precisa de alívio, pra recuperar o corpo de atletas e de quem está cansado.",
    },
    {
      rotulo: "Pernas e pés · com a Marcela",
      texto: "Massagem nas pernas e nos pés, com drenagem e liberação, pra quem passou o dia caminhando ou no esporte.",
    },
    {
      rotulo: "O mix de técnicas",
      texto: "Shiatsu, liberação miofascial, técnicas de quiropraxia, movimentos de Thai massagem e alinhamento Seitai.",
    },
  ],
  comoEspontaneoRotulo: "Espontâneo",
  comoEspontaneoTitulo: "Encontrou por aqui",
  comoEspontaneoAntes: "Veja na ",
  comoEspontaneoLink: "página inicial",
  comoEspontaneoDepois: " onde estamos atendendo hoje e apareça.",
  comoCombinadoRotulo: "Combinado",
  comoCombinadoTitulo: "Prefere garantir horário",
  comoCombinadoTexto: "Chame no WhatsApp e a gente combina.",

  eventosRotulo: "Para eventos",
  eventosTitulo1: "Massagem no",
  eventosTitulo2: "seu evento",
  eventosTexto:
    "Levamos a cadeira e montamos um espaço de quick massagem no seu evento. Além da quick, também fazemos massagem nas pernas, com drenagem e liberação. Um momento de cuidado pra equipe, convidados, atletas ou hóspedes.",
  eventosLista: ["Empresas e eventos corporativos", "Casamentos e festas", "Eventos esportivos", "Pousadas e hotéis"],
  btnEvento: "Falar sobre um evento",

  fecharTitulo: "Bora marcar?",
};

const EN: typeof PT = {
  heroTitulo1: "Massage",
  heroTitulo2: "recovery",
  // Sem a oferta de ir até a pousada, de propósito. Ver o comentário no topo.
  heroLead:
    "Chair massage we bring to you: on the beach, or at your event. A focused session, straight to what your body is asking for.",
  heroFotoAlt: "Pedro Siqueira giving a chair massage at night in Jeri",
  btnWhats: "Message us on WhatsApp",

  quemAtendeRotulo: "Who you'll meet",
  casalFotoAlt: "Pedro and Marcela smiling, at night in Jeri",
  casalIntro:
    "We built our practice together at the Alba clinic in Rolante, in southern Brazil. In Jeri we take that same care to the beach: a full session, outdoors, with your feet in the sand.",
  equipe: [
    { nome: "Pedro Siqueira", funcao: "Manual therapist", texto: "Quick massage and recovery." },
    { nome: "Marcela", funcao: "Physiotherapist", texto: "Quick massage and leg massage, with drainage and release." },
  ],

  contatoTitulo: "Talk to us",
  contatoLead: "Message us on WhatsApp and set up your session.",

  linkAgendarRotulo: "WhatsApp",
  linkAgendarTitulo: "Book a session",
  linkAgendarDesc: "Pick a time and a place that work for you.",
  linkHojeRotuloAtivo: "Here today",
  linkHojeRotulo: "Today",
  linkHojeTitulo: "Where we are today",
  linkHojeDescParado: "No fixed spot today. Arrange it on WhatsApp.",
  linkServicosRotulo: "What we do",
  linkServicosTitulo: "Quick massage & recovery",
  linkServicosDesc: "Durations, techniques and how it works.",
  linkInstagramTitulo: "Behind the scenes",
  linkTiktokTitulo: "Quick massage Jeri",

  privacidade: "Privacy",

  // ----- página de serviços -----
  servicosMetaTitulo: "Quick Massage & Recovery · Pedro Siqueira & Marcela · Jericoacoara, Brazil",
  servicosMetaDesc:
    "Chair massage, recovery work and leg massage with drainage and release. Sessions of 15, 20 or 30 minutes. We also bring the massage to your event.",
  voltar: "← Back to home",
  servicosRotulo: "What we do",
  servicosTitulo1: "Quick massage",
  servicosTitulo2: "recovery",
  minuto: "min",
  duracoes: [
    { min: "15", desc: "Quick break" },
    { min: "20", desc: "Fast relief" },
    { min: "30", desc: "Full session" },
  ],
  videoMarcelaLegenda: "Marcela working on the sand, seen from above",
  videoPedroLegenda: "Pedro working in the village square at night",
  blocos: [
    {
      rotulo: "Quick Massage · the chair",
      texto: "The massage chair we bring to you: light, practical and ready to work outdoors.",
    },
    {
      rotulo: "Recovery · the technique",
      texto:
        "I mix several therapies into a single session, according to what your body is asking for that day. The Quick session is to the point: it goes straight to what needs relief, to recover the bodies of athletes and of anyone worn out.",
    },
    {
      rotulo: "Legs and feet · with Marcela",
      texto: "Leg and foot massage, with drainage and release, for anyone who spent the day walking or on sport.",
    },
    {
      rotulo: "The mix of techniques",
      texto: "Shiatsu, myofascial release, chiropractic techniques, Thai massage movements and Seitai alignment.",
    },
  ],
  comoEspontaneoRotulo: "Spontaneous",
  comoEspontaneoTitulo: "Found us just now",
  comoEspontaneoAntes: "Check the ",
  comoEspontaneoLink: "home page",
  comoEspontaneoDepois: " to see where we are working today, and come over.",
  comoCombinadoRotulo: "Arranged",
  comoCombinadoTitulo: "Rather lock in a time",
  comoCombinadoTexto: "Message us on WhatsApp and we'll sort it out.",

  eventosRotulo: "For events",
  eventosTitulo1: "Massage at",
  eventosTitulo2: "your event",
  eventosTexto:
    "We bring the chair and set up a quick massage space at your event. Besides the quick session, we also do leg massage with drainage and release. A moment of care for your team, your guests, athletes or visitors.",
  // A lista em português tem um quarto item, "Pousadas e hotéis". Ele não
  // entra aqui: a regra do inglês é não citar pousada nem quarto em lugar
  // nenhum da página. Parceria com pousada continua existindo, combinada
  // direto com o estabelecimento.
  eventosLista: ["Companies and corporate events", "Weddings and parties", "Sporting events"],
  btnEvento: "Talk about an event",

  fecharTitulo: "Ready to book?",
};

export function textosDe(idioma: Idioma) {
  return idioma === "en" ? EN : PT;
}
