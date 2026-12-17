import { NextResponse, type NextRequest } from "next/server";

// Este arquivo faz uma coisa só: passar o caminho da requisição adiante num
// cabeçalho, pra o layout raiz saber em que rota está e escolher o
// <html lang> certo. O layout raiz não recebe o caminho por conta própria.
//
// Regra do idioma, a mesma do resto do site: caminho que começa com /en é
// inglês, qualquer outro é português.
export default function proxy(req: NextRequest) {
  const cabecalhos = new Headers(req.headers);
  cabecalhos.set("x-rota", req.nextUrl.pathname);
  return NextResponse.next({ request: { headers: cabecalhos } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
