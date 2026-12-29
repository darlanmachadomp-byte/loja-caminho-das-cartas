import { unstable_cache } from "next/cache";
import {
  AMAZON_PARTNER_TAG_PADRAO,
  BARALHOS_AMAZON,
  LIVROS_AMAZON,
  TODOS_AMAZON,
  type LivroAmazon,
  type LivrosAmazonResultado,
} from "@/data/livrosAmazon";

// Amazon Creators API (Brasil fica na região NA, credencial versão 3.1).
// As credenciais ficam só nas variáveis da Vercel e nunca vão para o navegador nem para os logs.
const MARKETPLACE = "www.amazon.com.br";
const API_URL = "https://creatorsapi.amazon/catalog/v1/getItems";
const TOKEN_URLS: Record<string, string> = {
  "3.1": "https://api.amazon.com/auth/o2/token",
  "3.2": "https://api.amazon.co.uk/auth/o2/token",
  "3.3": "https://api.amazon.co.jp/auth/o2/token",
};
const RECURSOS = [
  "images.primary.large",
  "itemInfo.title",
  "itemInfo.byLineInfo",
  "offersV2.listings.price",
  "offersV2.listings.availability",
];

function partnerTag() {
  return (process.env.AMAZON_PARTNER_TAG || AMAZON_PARTNER_TAG_PADRAO).trim();
}

function linkPadrao(asin: string) {
  return `https://www.amazon.com.br/dp/${asin}?tag=${encodeURIComponent(partnerTag())}`;
}

// Capa de reserva (catálogo da livraria pelo ISBN) quando a API da Amazon não manda imagem
function capaReserva(asin: string) {
  return { url: `/api/capa-livro/${asin}`, largura: 400, altura: 600 };
}

function fallback(): LivrosAmazonResultado {
  const montar = (l: (typeof TODOS_AMAZON)[number]) => ({ ...l, link: linkPadrao(l.asin), capa: capaReserva(l.asin) });
  return { livros: LIVROS_AMAZON.map(montar), baralhos: BARALHOS_AMAZON.map(montar) };
}

type Money = { amount?: number; currency?: string; displayAmount?: string };
type ItemApi = {
  asin?: string;
  detailPageURL?: string;
  images?: { primary?: { large?: { url?: string; width?: number; height?: number } } };
  itemInfo?: {
    title?: { displayValue?: string };
    byLineInfo?: { contributors?: { name?: string; role?: string; roleType?: string }[] };
  };
  offersV2?: {
    listings?: {
      price?: {
        money?: Money;
        savingBasis?: { money?: Money };
        savings?: { money?: Money; percentage?: number };
      };
    }[];
  };
};

const brl = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

function montarLivro(base: (typeof TODOS_AMAZON)[number], item?: ItemApi): LivroAmazon {
  const livro: LivroAmazon = { ...base, link: linkPadrao(base.asin), capa: capaReserva(base.asin) };
  if (!item) return livro;

  if (item.detailPageURL?.startsWith("https://www.amazon.com.br/")) livro.link = item.detailPageURL;
  const titulo = item.itemInfo?.title?.displayValue?.trim();
  if (titulo) livro.titulo = titulo;
  const autores = (item.itemInfo?.byLineInfo?.contributors || [])
    .filter((c) => (c.roleType || c.role || "").toLowerCase().startsWith("aut"))
    .map((c) => c.name?.trim())
    .filter((n): n is string => !!n);
  if (autores.length) livro.autor = autores.slice(0, 2).join(" e ");

  const img = item.images?.primary?.large;
  if (img?.url) livro.capa = { url: img.url, largura: img.width || 333, altura: img.height || 500 };

  const preco = item.offersV2?.listings?.[0]?.price;
  const valor = preco?.money?.amount;
  if (typeof valor === "number" && valor > 0) {
    livro.preco = preco?.money?.displayAmount || brl(valor);
    const base = preco?.savingBasis?.money?.amount;
    const economia = preco?.savings?.money?.amount;
    // Só marcamos desconto quando a própria Amazon informa economia sobre um preço de referência
    if (typeof base === "number" && base > valor && typeof economia === "number" && economia > 0) {
      livro.precoAntigo = preco?.savingBasis?.money?.displayAmount || brl(base);
      const pct = preco?.savings?.percentage ?? Math.round((economia / base) * 100);
      if (pct >= 1) livro.descontoPct = Math.round(pct);
    }
  }
  return livro;
}

async function lerDaApi(): Promise<LivrosAmazonResultado> {
  const id = process.env.AMAZON_CREDENTIAL_ID?.trim();
  const secret = process.env.AMAZON_CREDENTIAL_SECRET?.trim();
  const versao = (process.env.AMAZON_CREDENTIAL_VERSION || "3.1").trim();
  if (!id || !secret) {
    console.warn("[amazon] credenciais ausentes neste ambiente; mostrando livros sem preço");
    return fallback();
  }
  const tokenUrl = TOKEN_URLS[versao] || TOKEN_URLS["3.1"];

  try {
    const tokenRes = await fetch(tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "client_credentials",
        client_id: id,
        client_secret: secret,
        scope: "creatorsapi::default",
      }),
      cache: "no-store",
    });
    if (!tokenRes.ok) {
      const erro = (await tokenRes.json().catch(() => ({}))) as { error?: string; error_description?: string };
      console.error(`[amazon] token recusado (${tokenRes.status}): ${erro.error || "sem código"} ${erro.error_description || ""}`);
      return fallback();
    }
    const { access_token } = (await tokenRes.json()) as { access_token?: string };
    if (!access_token) return fallback();

    const asins = TODOS_AMAZON.map((l) => l.asin);
    const itens = new Map<string, ItemApi>();
    for (let i = 0; i < asins.length; i += 10) {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
          "x-marketplace": MARKETPLACE,
        },
        body: JSON.stringify({
          itemIds: asins.slice(i, i + 10),
          itemIdType: "ASIN",
          marketplace: MARKETPLACE,
          partnerTag: partnerTag(),
          resources: RECURSOS,
        }),
        cache: "no-store",
      });
      const texto = await res.text();
      if (!res.ok) {
        // A resposta de erro da Amazon não traz credenciais; registramos o começo dela para diagnóstico
        console.error(
          `[amazon] getItems recusado (${res.status}) tag=${partnerTag()} versao=${versao}: ${texto.replace(/\s+/g, " ").slice(0, 400)}`
        );
        return fallback();
      }
      let dados: { itemResults?: { items?: ItemApi[] }; errors?: { code?: string; message?: string }[] } = {};
      try {
        dados = JSON.parse(texto);
      } catch {}
      for (const e of dados.errors || []) console.warn(`[amazon] item com erro: ${e.code} ${e.message}`);
      for (const it of dados.itemResults?.items || []) if (it.asin) itens.set(it.asin, it);
    }

    return {
      livros: LIVROS_AMAZON.map((base) => montarLivro(base, itens.get(base.asin))),
      baralhos: BARALHOS_AMAZON.map((base) => montarLivro(base, itens.get(base.asin))),
      atualizadoEm: new Date().toISOString(),
    };
  } catch (err) {
    console.error(`[amazon] falha de rede: ${err instanceof Error ? err.message : "desconhecida"}`);
    return fallback();
  }
}

// Uma leitura por hora no máximo; a página reaproveita o resultado nesse intervalo.
export const livrosAmazon = unstable_cache(lerDaApi, ["livros-amazon-v3"], { revalidate: 3600 });
