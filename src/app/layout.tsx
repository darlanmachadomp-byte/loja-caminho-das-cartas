import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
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
      <body className="font-sans antialiased bg-paper text-ink">
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1640139674253603'); fbq('track', 'PageView');`}
        </Script>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
