import type { Metadata } from "next";

// Páginas do cadastro e do cancelamento da carta do dia: não aparecem no Google.
export const metadata: Metadata = {
  title: "Carta do dia — O Caminho das Cartas",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
