// Dados estruturados da loja (OnlineStore) com a política de devolução declarada uma vez,
// no nível da loja, como o Google documenta. As páginas de produto não repetem a política:
// o Google aplica esta a todas as ofertas.
// Garantia de 7 dias (ver /termos): reembolso integral, sem custo, pedido por e-mail.
// Não há "returnMethod": o produto é um PDF, não existe devolução por correio, loja ou quiosque.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ocaminhodascartas.com.br"
).replace(/\/$/, "");

export const LOJA_ID = `${SITE_URL}/#loja`;

// Países onde os livros são vendidos (PT: Brasil e Portugal; ES: países hispânicos e EUA)
export const PAISES_PT = ["BR", "PT"];
export const PAISES_ES = ["ES", "MX", "AR", "CO", "CL", "PE", "UY", "EC", "US"];

export const lojaJsonLd = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": LOJA_ID,
  name: "O Caminho das Cartas",
  url: SITE_URL,
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: [...PAISES_PT, ...PAISES_ES],
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 7,
    returnFees: "https://schema.org/FreeReturn",
    refundType: "https://schema.org/FullRefund",
    merchantReturnLink: `${SITE_URL}/termos`,
  },
};
