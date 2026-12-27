import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const SPANISH_COUNTRIES = new Set([
  "ES",
  "MX",
  "AR",
  "CO",
  "CL",
  "PE",
  "VE",
  "EC",
  "GT",
  "CU",
  "BO",
  "DO",
  "HN",
  "PY",
  "SV",
  "NI",
  "CR",
  "PA",
  "UY",
  "PR",
  "GQ",
]);

const PORTUGUESE_COUNTRIES = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);

export function middleware(req: NextRequest) {
  const res = NextResponse.next();

  // 1. Prioridade máxima: parâmetro explícito na URL (?lang=es ou ?lang=pt) — ideal para links de e-mail
  const queryLang = req.nextUrl.searchParams.get("lang")?.toLowerCase();
  if (queryLang === "es" || queryLang === "pt") {
    res.cookies.set("cdc_lang", queryLang, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      httpOnly: false,
    });
    return res;
  }

  // 2. Respeita escolha manual anterior do visitante
  const existing = req.cookies.get("cdc_lang")?.value;
  if (existing === "pt" || existing === "es") {
    return res;
  }

  // 3. Detecta país pelo IP na Vercel + idioma do navegador para hispânicos fora de países lusófonos (ex: EUA/Europa)
  const country = (req.headers.get("x-vercel-ip-country") || "").toUpperCase();
  const acceptLang = (req.headers.get("accept-language") || "").toLowerCase();

  let detected: "pt" | "es" = "pt";
  if (country && SPANISH_COUNTRIES.has(country)) {
    detected = "es";
  } else if (!PORTUGUESE_COUNTRIES.has(country) && acceptLang.startsWith("es")) {
    detected = "es";
  }

  res.cookies.set("cdc_lang", detected, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    httpOnly: false,
  });

  return res;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon.ico|sitemap.xml|robots.txt|ads.txt).*)",
  ],
};
