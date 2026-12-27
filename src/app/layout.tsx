import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import PinterestTag from "@/components/PinterestTag";
import AvisoCookies from "@/components/AvisoCookies";
import BotaoInstagram from "@/components/BotaoInstagram";
import AdSenseConsentimento from "@/components/AdSenseConsentimento";
import { ADSENSE_CONSENTIMENTO_INICIAL, ADSENSE_SRC } from "@/lib/adsense";
import { Analytics } from "@vercel/analytics/next";
import { lojaJsonLd } from "@/lib/lojaJsonLd";
import "./globals.css";

// Fonte principal sem serifa (pedido do Darlan): uma família só, em vários pesos
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ocaminhodascartas.com.br"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "O Caminho das Cartas — E-books de Tarot, Astrologia, Quiromancia, Numerologia e Espiritualidade em PDF",
  description:
    "Loja oficial O Caminho das Cartas: e-books esotéricos ilustrados de Tarot, Astrologia, Quiromancia, Numerologia e Espiritualidade em PDF, com acesso imediato.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "O Caminho das Cartas",
    title: "O Caminho das Cartas — E-books de Tarot e Quiromancia em PDF",
    description:
      "Explore a coleção oficial de e-books ilustrados de Tarot, Astrologia, Quiromancia, Numerologia e Espiritualidade do selo O Caminho das Cartas. Acesso imediato em PDF.",
    images: [{ url: "/images/cover_100_tiragens.jpg", alt: "O Caminho das Cartas" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <head>
        {/* Google AdSense: anúncios não personalizados até a pessoa aceitar os cookies */}
        <script dangerouslySetInnerHTML={{ __html: ADSENSE_CONSENTIMENTO_INICIAL }} />
        <script async src={ADSENSE_SRC} crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(lojaJsonLd) }}
        />
        {children}
        <BotaoInstagram />
        <AvisoCookies />
        <MetaPixel />
        <PinterestTag />
        <AdSenseConsentimento />
        <Analytics />
      </body>
    </html>
  );
}
