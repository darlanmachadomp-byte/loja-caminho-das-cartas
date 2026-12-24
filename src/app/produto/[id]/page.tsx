import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PRODUCTS, EbookItem, findProductById } from "@/data/catalog";
import ProductPageClient from "@/components/ProductPageClient";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ocaminhodascartas.com.br"
).replace(/\/$/, "");

export function generateStaticParams() {
  return ALL_PRODUCTS.map((book) => ({ id: book.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const book = findProductById(id);
  if (!book) {
    return { title: "Produto não encontrado — O Caminho das Cartas" };
  }
  const isEs = book.lang === "es";
  const seoTitle = isEs
    ? `${book.titulo} en PDF — ${book.subtitulo} | El Camino de las Cartas`
    : `${book.titulo} em PDF — ${book.subtitulo} | O Caminho das Cartas`;
  const priceStr = isEs
    ? `US$ ${(book.precoCents / 100).toFixed(2)}`
    : `R$ ${(book.precoCents / 100).toFixed(2).replace(".", ",")}`;
  const seoDesc = isEs
    ? `${book.resumo} Acceso inmediato en PDF por ${priceStr}.`
    : `${book.resumo} Acesso imediato em PDF por ${priceStr}.`;

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `/produto/${book.id}`,
    },
    openGraph: {
      type: "website",
      locale: isEs ? "es_ES" : "pt_BR",
      url: `${SITE_URL}/produto/${book.id}`,
      title: seoTitle,
      description: book.resumo,
      images: [{ url: book.capa, alt: book.titulo }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = findProductById(id);
  if (!book) notFound();

  const relatedBooks = book.relatedIds
    .map((relId) => findProductById(relId))
    .filter((b): b is EbookItem => Boolean(b));

  const avgRating =
    book.avaliacoes.length > 0
      ? Number(
          (
            book.avaliacoes.reduce((sum, r) => sum + r.nota, 0) /
            book.avaliacoes.length
          ).toFixed(1)
        )
      : 5.0;

  // Países onde cada versão é vendida (dados estruturados de envio e devolução)
  const moeda = book.currency === "usd" ? "USD" : "BRL";
  const paises =
    book.lang === "es" ? ["ES", "MX", "AR", "CO", "CL", "PE", "UY", "EC", "US"] : ["BR", "PT"];

  const productUrl = `${SITE_URL}/produto/${book.id}`;
  // Capa + até 3 páginas de prévia do próprio livro (imagens do produto, rastreáveis)
  const imagens = [
    book.capa,
    ...book.previewPages.map((pg) => pg.image).filter((img): img is string => Boolean(img)).slice(0, 3),
  ].map((img) => `${SITE_URL}${img}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#produto`,
    name: `${book.titulo} — ${book.subtitulo}`,
    description: book.resumo,
    url: productUrl,
    sku: book.id,
    category: book.categoria,
    image: imagens,
    brand: {
      "@type": "Brand",
      name: "O Caminho das Cartas",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: moeda,
      price: (book.precoCents / 100).toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "O Caminho das Cartas",
        url: SITE_URL,
      },
      // E-book em PDF: entrega digital imediata, sem frete.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: moeda,
        },
        shippingDestination: paises.map((pais) => ({
          "@type": "DefinedRegion",
          addressCountry: pais,
        })),
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" },
        },
      },
      // Garantia incondicional de 7 dias: reembolso integral, sem custo.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: paises,
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnFees: "https://schema.org/FreeReturn",
        refundType: "https://schema.org/FullRefund",
      },
    },
    ...(book.avaliacoes.length > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount: book.avaliacoes.length,
          },
          review: book.avaliacoes.map((rev) => ({
            "@type": "Review",
            author: { "@type": "Person", name: rev.autor },
            reviewRating: {
              "@type": "Rating",
              ratingValue: rev.nota,
              bestRating: 5,
            },
            reviewBody: rev.texto,
          })),
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductPageClient book={book} relatedBooks={relatedBooks} />
    </>
  );
}
