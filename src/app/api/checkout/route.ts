import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { findProductById, formatPrice } from "@/data/catalog";
import { ofertaPara, precoOferta } from "@/lib/ofertaPedido";

// Campos que a Stripe já recusou nesta instância do servidor (por exemplo, o imposto
// automático numa conta sem Stripe Tax). Ficam guardados para não repetir a recusa
// em toda compra e deixar o checkout mais rápido.
const RECUSADOS = new Set<string>();

const TEXTO_BOTAO = {
  pt: "PDF liberado na hora, depois do pagamento. Garantia de 7 dias: se não gostar, devolvemos o valor.",
  es: "PDF disponible al instante, tras el pago. Garantía de 7 días: si no te gusta, te devolvemos el dinero.",
};

// Dados para a API de conversões do Pinterest, só quando a pessoa aceitou os cookies de anúncios.
// Ficam nos metadados da sessão e o webhook usa ao confirmar o pagamento.
function dadosPinterest(req: Request, anuncios: unknown): Record<string, string> {
  const a = anuncios as { ok?: unknown; epik?: unknown } | undefined;
  if (!a || a.ok !== true) return {};
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  const ua = req.headers.get("user-agent") || "";
  return {
    pin_ok: "1",
    ...(ip ? { pin_ip: ip.slice(0, 100) } : {}),
    ...(ua ? { pin_ua: ua.slice(0, 500) } : {}),
    ...(typeof a.epik === "string" && a.epik ? { pin_epik: a.epik.slice(0, 500) } : {}),
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawIds: string[] = Array.isArray(body?.itemIds) ? body.itemIds : [];
    const lang: "pt" | "es" = body?.lang === "es" ? "es" : "pt";
    // "embutido" = formulário da Stripe dentro da página /finalizar da loja (v42).
    // Sem isso, segue o checkout na página da própria Stripe, como antes.
    const embutido = body?.modo === "embutido";
    const uniqueIds = Array.from(new Set(rawIds)).filter(
      (id) => typeof id === "string"
    );

    if (uniqueIds.length === 0) {
      return NextResponse.json(
        {
          error:
            lang === "es" ? "Tu bolsa está vacía." : "Seu carrinho está vazio.",
        },
        { status: 400 }
      );
    }

    const products = uniqueIds
      .map((id) => findProductById(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

    if (products.length === 0) {
      return NextResponse.json(
        {
          error:
            lang === "es"
              ? "No se encontró ningún producto válido."
              : "Nenhum produto válido encontrado.",
        },
        { status: 400 }
      );
    }

    const siteUrl = (
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
    ).replace(/\/$/, "");
    const checkoutCurrency = products[0].currency;
    const sameCurrencyProducts = products.filter(
      (p) => p.currency === checkoutCurrency
    );
    // Oferta "Leve também" com desconto: só vale para o e-book que a loja oferece para este pedido
    const ofertaDoPedido = ofertaPara(sameCurrencyProducts);
    const oferta =
      ofertaDoPedido && typeof body?.oferta === "string" && body.oferta === ofertaDoPedido.id ? ofertaDoPedido : undefined;
    const paymentMethods: ("card" | "pix")[] =
      process.env.STRIPE_ENABLE_PIX === "true" && checkoutCurrency === "brl"
        ? ["card", "pix"]
        : ["card"];

    // Configuração do Checkout Studio da Stripe (v39), aplicada sobre a chamada que já existia.
    // Os campos de Studio ficam em "studio"; os dados da loja (produtos, endereços, metadados) seguem iguais.
    const base = {
      mode: "payment",
      payment_method_types: paymentMethods,
      customer_creation: "always",
      line_items: [
        ...sameCurrencyProducts.map((p) => ({
          quantity: 1,
          price_data: {
            currency: p.currency,
            unit_amount: p.precoCents,
            product_data: {
              name: p.titulo,
              description: p.subtitulo,
              images: [`${siteUrl}${p.capa}`],
            },
          },
        })),
        ...(oferta
          ? [
              {
                quantity: 1,
                price_data: {
                  currency: oferta.currency,
                  unit_amount: precoOferta(oferta),
                  product_data: {
                    name: oferta.titulo,
                    // A frase serve para os dois idiomas
                    description: `Oferta especial: de ${formatPrice(oferta.precoCents, oferta.currency)} por ${formatPrice(precoOferta(oferta), oferta.currency)}`,
                    images: [`${siteUrl}${oferta.capa}`],
                  },
                },
              },
            ]
          : []),
      ],
      metadata: {
        product_ids: [...sameCurrencyProducts.map((p) => p.id), ...(oferta ? [oferta.id] : [])].join(","),
        ...(oferta ? { oferta: oferta.id } : {}),
        lang,
        ...dadosPinterest(req, body?.anuncios),
      },
      ...(embutido
        ? {
            return_url: `${siteUrl}/sucesso?session_id={CHECKOUT_SESSION_ID}`,
          }
        : {
            ui_mode: "hosted",
            success_url: `${siteUrl}/sucesso?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${siteUrl}/#catalogo`,
          }),
    };
    // Configuração do Checkout Studio. Fora daqui:
    // - automatic_tax e consent_collection: a Stripe recusa sempre na sua conta (Stripe Tax e
    //   consentimento de marketing não existem no seu país);
    // - integration_identifier e origin_context: só na página da Stripe.
    const studio: Record<string, unknown> = {
      billing_address_collection: "auto",
      phone_number_collection: { enabled: false },
      allow_promotion_codes: true,
      submit_type: "auto",
      // CPF/CNPJ opcional (v46): o campo aparece, mas a pessoa pode pagar sem preencher
      tax_id_collection: { enabled: true, required: "never" },
      name_collection: { individual: { enabled: true, optional: true } },
      saved_payment_method_options: { payment_method_save: "enabled" },
      ...(embutido ? {} : { integration_identifier: "hosted_web_0001", origin_context: "web" }),
      // Visual da marca no formulário da Stripe. O ícone só vale na página da Stripe:
      // no embutido a Stripe não aceita ícone nem logo (a página em volta é da loja).
      branding_settings: {
        display_name: "O Caminho das Cartas",
        background_color: "#FBF8F2",
        button_color: "#17122B",
        border_style: "rounded",
        font_family: "inter",
        ...(embutido ? {} : { icon: { type: "url", url: `${siteUrl}/icon.png` } }),
      },
      // Frase ao lado do botão de pagar
      custom_text: { submit: { message: TEXTO_BOTAO[lang] } },
    };
    const modo = embutido ? "embutido" : "pagina";

    // Tira um campo pelo caminho, inclusive dentro de outro (ex.: branding_settings.icon)
    const tirar = (caminho: string[]): boolean => {
      let alvo: Record<string, unknown> | undefined = studio;
      for (let i = 0; i < caminho.length - 1; i++) {
        const prox: unknown = alvo?.[caminho[i]];
        if (!prox || typeof prox !== "object") return false;
        alvo = prox as Record<string, unknown>;
      }
      const ultimo = caminho[caminho.length - 1];
      if (!alvo || !(ultimo in alvo)) return false;
      delete alvo[ultimo];
      if (caminho.length > 1 && Object.keys(alvo).length === 0) delete studio[caminho[0]];
      return true;
    };
    // Procura o campo recusado: primeiro pelo "param" do erro, depois por nomes citados na mensagem
    const acharCaminho = (param: string | undefined, mensagem: string): string[] | undefined => {
      if (param) {
        const partes = param.split(/[[\].]+/).filter(Boolean);
        if (partes[0] in studio) return partes;
      }
      const citados = Array.from(mensagem.matchAll(/`([a-z_]+)`/g)).map((m) => m[1]);
      for (const nome of [...citados, ...Object.keys(studio)]) {
        if (nome in studio && mensagem.includes(nome)) return [nome];
        for (const k of Object.keys(studio)) {
          const v = studio[k];
          if (v && typeof v === "object" && nome in (v as object) && citados.includes(nome)) return [k, nome];
        }
      }
      return undefined;
    };
    for (const chave of RECUSADOS) {
      if (chave.startsWith(`${modo}:`)) tirar(chave.slice(modo.length + 1).split("."));
    }

    // Proteção para a venda nunca parar: se a Stripe recusar um campo do Studio, a loja tira
    // só esse campo e tenta de novo. O motivo fica no log da Vercel como "[checkout] Erro da Stripe".
    let session: Stripe.Checkout.Session | null = null;
    for (let tentativa = 0; tentativa < 12; tentativa++) {
      try {
        session = await stripe.checkout.sessions.create({
          ...base,
          // Na versão da API da sua conta, o modo embutido se chama "embedded"
          // ("embedded_page" só existe a partir da 2026-03-25.dahlia)
          ...(embutido ? { ui_mode: "embedded" } : {}),
          ...studio,
        } as unknown as Stripe.Checkout.SessionCreateParams);
        break;
      } catch (err) {
        const e = err as { type?: string; param?: string; message?: string };
        console.error(`[checkout] Erro da Stripe (${modo}): ${e.param || "-"} | ${e.message}`);
        if (e.type !== "StripeInvalidRequestError") throw err;
        const caminho = acharCaminho(e.param, e.message || "");
        if (!caminho || !tirar(caminho)) throw err;
        console.warn(`[checkout] Tentando sem "${caminho.join(".")}".`);
        RECUSADOS.add(`${modo}:${caminho.join(".")}`);
      }
    }
    if (!session) throw new Error("Erro ao iniciar checkout.");

    if (embutido) {
      return NextResponse.json({ clientSecret: session.client_secret });
    }
    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao iniciar checkout.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
