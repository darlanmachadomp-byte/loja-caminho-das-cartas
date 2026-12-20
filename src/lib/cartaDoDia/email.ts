import { findProductById } from "@/data/catalog";
import { RESUMOS_EMAIL } from "@/data/arcanos/email-resumos";
import { getTexto, nomeDe, produtosDe, urlDe, type ArcanoMeta } from "@/data/arcanos";
import { dataPorExtenso, siteUrl, type Idioma } from "./config";

// Modelo do e-mail da carta do dia (v36).
// HTML em tabelas e estilos inline, porque é o que funciona no Gmail, Outlook e Apple Mail.
// Espaços em múltiplos de 4. Largura máxima 560 px, e no celular ocupa a tela toda.

export type TipoEmail = "boas-vindas" | "diario";

const COR = {
  fundo: "#F4EFE6",
  cartao: "#FFFFFF",
  borda: "#E2D9C8",
  faixa: "#63356B",
  tinta: "#17122B",
  suave: "#5E5872",
  violeta: "#4A33B8",
  dourado: "#8A5A0B",
  botao: "#EDB240",
  botaoTexto: "#583C05",
  areaLoja: "#F7F3FC",
};

const FONTE = "'Plus Jakarta Sans', 'Segoe UI', Helvetica, Arial, sans-serif";

const TEXTO = {
  pt: {
    assuntoDiario: (nome: string, data: string) => (nome ? `${nome}, sua carta de ${data} chegou` : `Sua carta de ${data} chegou`),
    assuntoBoasVindas: (nome: string) => (nome ? `${nome}, sua primeira carta chegou` : "Sua primeira carta chegou"),
    preheader: "Veja qual carta saiu para você e o que ela diz sobre o seu dia.",
    saudacaoDiario: (nome: string) => (nome ? `Bom dia, ${nome}!` : "Bom dia!"),
    saudacaoBoasVindas: (nome: string) => (nome ? `Olá, ${nome}!` : "Olá!"),
    boasVindas: "Que bom ter você por aqui. Esta é a sua primeira carta. A partir de amanhã, uma carta nova chega toda manhã no seu e-mail.",
    rotuloDiario: (data: string) => `Sua carta de ${data}`,
    rotuloBoasVindas: "Sua primeira carta",
    botao: "Ler o significado completo",
    depoisBotao: "No site: amor, trabalho, conselho e a carta invertida.",
    rotuloLoja: "Para ir além",
    linkLoja: "Conhecer o e-book",
    rodape: "Você recebe este e-mail porque assinou a carta do dia em ocaminhodascartas.com.br.",
    sair: "Cancelar a assinatura",
    naoQuer: "Não quer mais receber?",
    altCarta: (nome: string) => `Carta ${nome} do tarô Rider-Waite`,
  },
  es: {
    assuntoDiario: (nome: string, data: string) => (nome ? `${nome}, llegó tu carta del ${data}` : `Llegó tu carta del ${data}`),
    assuntoBoasVindas: (nome: string) => (nome ? `${nome}, llegó tu primera carta` : "Llegó tu primera carta"),
    preheader: "Mira qué carta salió para ti y qué dice sobre tu día.",
    saudacaoDiario: (nome: string) => (nome ? `¡Buenos días, ${nome}!` : "¡Buenos días!"),
    saudacaoBoasVindas: (nome: string) => (nome ? `¡Hola, ${nome}!` : "¡Hola!"),
    boasVindas: "Qué bueno tenerte aquí. Esta es tu primera carta. A partir de mañana, todos los días temprano llegará una carta nueva a tu correo.",
    rotuloDiario: (data: string) => `Tu carta del ${data}`,
    rotuloBoasVindas: "Tu primera carta",
    botao: "Leer el significado completo",
    depoisBotao: "En el sitio: amor, trabajo, consejo y la carta invertida.",
    rotuloLoja: "Para ir más allá",
    linkLoja: "Conocer el e-book",
    rodape: "Recibes este correo porque te suscribiste a la carta del día en ocaminhodascartas.com.br.",
    sair: "Cancelar la suscripción",
    naoQuer: "¿Ya no quieres recibirla?",
    altCarta: (nome: string) => `Carta ${nome} del tarot Rider-Waite`,
  },
} as const;

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function comUtm(url: string, lang: Idioma, conteudo: string): string {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}lang=${lang}&utm_source=carta-do-dia&utm_medium=email&utm_campaign=carta-do-dia&utm_content=${conteudo}`;
}

/** Endereço da imagem da carta em JPG (o WebP do site não abre no Outlook) */
export function imagemEmailCarta(m: ArcanoMeta): string {
  return `${siteUrl()}/images/email/cartas/${m.slugPt}.jpg`;
}

export function linkSaida(token: string): string {
  return `${siteUrl()}/carta-do-dia/sair?t=${encodeURIComponent(token)}`;
}

export function montarEmail(opts: {
  lang: Idioma;
  tipo: TipoEmail;
  primeiroNome: string;
  carta: ArcanoMeta;
  dataIso: string;
  token: string;
}) {
  const { lang, tipo, carta, dataIso, token } = opts;
  const t = TEXTO[lang];
  const site = siteUrl();
  const nomeLimpo = opts.primeiroNome.trim().slice(0, 40);
  const nome = escapeHtml(nomeLimpo);
  const data = dataPorExtenso(dataIso, lang);
  const nomeCarta = nomeDe(carta, lang);
  const palavras = getTexto(lang, carta.n).palavrasChave.slice(0, 3);
  const resumo = RESUMOS_EMAIL[lang][carta.n];
  const urlCarta = comUtm(`${site}${urlDe(carta, lang)}`, lang, "carta");
  const urlSaida = linkSaida(token);

  const produtoId = (lang === "es" ? carta.produtoEs : carta.produtoPt) || produtosDe(carta, lang).principal;
  const produto = findProductById(produtoId) || findProductById(produtosDe(null, lang).principal);
  const urlProduto = produto ? comUtm(`${site}/produto/${produto.id}`, lang, "ebook") : "";

  const assunto = tipo === "boas-vindas" ? t.assuntoBoasVindas(nomeLimpo) : t.assuntoDiario(nomeLimpo, data);
  const saudacao = tipo === "boas-vindas" ? t.saudacaoBoasVindas(nome) : t.saudacaoDiario(nome);
  const rotulo = tipo === "boas-vindas" ? t.rotuloBoasVindas : t.rotuloDiario(data);

  const blocoBoasVindas =
    tipo === "boas-vindas"
      ? `<tr><td align="center" style="padding:12px 0 0 0;font-family:${FONTE};font-size:16px;line-height:24px;color:${COR.suave};">${escapeHtml(t.boasVindas)}</td></tr>`
      : "";

  const blocoLoja = produto
    ? `
        <tr>
          <td class="px" style="padding:0 40px 40px 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COR.areaLoja};border-radius:16px;">
              <tr>
                <td width="64" valign="top" style="width:64px;padding:24px 0 24px 24px;">
                  <a href="${urlProduto}" target="_blank"><img src="${site}${produto.capa}" width="64" alt="${escapeHtml(produto.titulo)}" style="display:block;width:64px;height:auto;border:0;border-radius:4px;"></a>
                </td>
                <td valign="top" style="padding:24px 24px 24px 16px;font-family:${FONTE};">
                  <div style="font-size:12px;line-height:16px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:${COR.dourado};">${escapeHtml(t.rotuloLoja)}</div>
                  <div style="padding-top:8px;font-size:16px;line-height:24px;font-weight:700;color:${COR.tinta};">${escapeHtml(produto.titulo)}</div>
                  <div style="padding-top:4px;font-size:14px;line-height:20px;color:${COR.suave};">${escapeHtml(produto.resumo)}</div>
                  <div style="padding-top:12px;font-size:14px;line-height:20px;"><a href="${urlProduto}" target="_blank" style="color:${COR.violeta};font-weight:700;text-decoration:underline;">${escapeHtml(t.linkLoja)}</a></div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="${lang === "es" ? "es" : "pt-BR"}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(assunto)}</title>
<style>
  body { margin:0; padding:0; }
  a { color:${COR.violeta}; }
  @media only screen and (max-width:600px) {
    .wrap { padding:16px 8px !important; }
    .px { padding-left:24px !important; padding-right:24px !important; }
    .nome-carta { font-size:28px !important; line-height:36px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:${COR.fundo};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${COR.fundo};font-size:1px;line-height:1px;">${escapeHtml(t.preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${COR.fundo};">
  <tr>
    <td class="wrap" align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:${COR.cartao};border:1px solid ${COR.borda};border-radius:16px;overflow:hidden;">
        <tr>
          <td align="center" style="background:${COR.faixa};padding:24px 40px;">
            <a href="${comUtm(site + "/", lang, "logo")}" target="_blank"><img src="${site}/images/logo_white.png" width="200" alt="O Caminho das Cartas" style="display:block;width:200px;height:auto;border:0;"></a>
          </td>
        </tr>
        <tr>
          <td class="px" style="padding:40px 40px 0 40px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr><td align="center" style="font-family:${FONTE};font-size:18px;line-height:28px;font-weight:700;color:${COR.tinta};">${saudacao}</td></tr>
              ${blocoBoasVindas}
            </table>
          </td>
        </tr>
        <tr>
          <td class="px" align="center" style="padding:32px 40px 0 40px;font-family:${FONTE};">
            <div style="font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;font-weight:700;color:${COR.dourado};">${escapeHtml(rotulo)}</div>
            <div class="nome-carta" style="padding-top:8px;font-size:32px;line-height:40px;font-weight:800;color:${COR.tinta};">${escapeHtml(nomeCarta)}</div>
            <div style="padding-top:8px;font-size:14px;line-height:20px;font-weight:600;color:${COR.violeta};">${palavras.map(escapeHtml).join(" &nbsp;·&nbsp; ")}</div>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:32px 40px 0 40px;">
            <a href="${urlCarta}" target="_blank"><img src="${imagemEmailCarta(carta)}" width="200" alt="${escapeHtml(t.altCarta(nomeCarta))}" style="display:block;width:200px;max-width:100%;height:auto;border:0;border-radius:12px;"></a>
          </td>
        </tr>
        <tr>
          <td class="px" style="padding:32px 40px 0 40px;font-family:${FONTE};font-size:17px;line-height:28px;color:${COR.tinta};">${escapeHtml(resumo)}</td>
        </tr>
        <tr>
          <td class="px" align="center" style="padding:32px 40px 0 40px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" style="background:${COR.botao};border-radius:999px;">
                  <a href="${urlCarta}" target="_blank" style="display:inline-block;padding:16px 32px;font-family:${FONTE};font-size:16px;line-height:24px;font-weight:700;color:${COR.botaoTexto};text-decoration:none;border-radius:999px;">${escapeHtml(t.botao)}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="px" align="center" style="padding:12px 40px 40px 40px;font-family:${FONTE};font-size:13px;line-height:20px;color:${COR.suave};">${escapeHtml(t.depoisBotao)}</td>
        </tr>
        ${blocoLoja}
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
        <tr>
          <td class="px" align="center" style="padding:24px 40px 8px 40px;font-family:${FONTE};font-size:12px;line-height:20px;color:${COR.suave};">
            ${escapeHtml(t.rodape)}<br>
            ${escapeHtml(t.naoQuer)} <a href="${urlSaida}" target="_blank" style="color:${COR.suave};text-decoration:underline;">${escapeHtml(t.sair)}</a>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:0 40px 16px 40px;font-family:${FONTE};font-size:12px;line-height:20px;color:${COR.suave};">O Caminho das Cartas</td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const texto = [
    tipo === "boas-vindas" ? t.saudacaoBoasVindas(nomeLimpo) : t.saudacaoDiario(nomeLimpo),
    tipo === "boas-vindas" ? t.boasVindas : "",
    "",
    `${rotulo}: ${nomeCarta}`,
    palavras.join(" · "),
    "",
    resumo,
    "",
    `${t.botao}: ${urlCarta}`,
    produto ? `\n${t.rotuloLoja}: ${produto.titulo}\n${urlProduto}` : "",
    "",
    "--",
    t.rodape,
    `${t.naoQuer} ${t.sair}: ${urlSaida}`,
  ]
    .filter((linha, i, arr) => !(linha === "" && arr[i - 1] === ""))
    .join("\n");

  return { assunto, html, texto };
}
