"use client";

import { findProductById } from "@/data/catalog";
import { trackInitiateCheckout } from "@/lib/metaPixel";

// Botão do order bump dos artigos: leva direto ao pagamento (/finalizar) com o e-book escolhido.
// É um link comum, então funciona mesmo antes do JavaScript carregar.
export default function BotaoComprarAgora({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`/finalizar?itens=${encodeURIComponent(id)}`}
      className={className}
      onClick={() => {
        const produto = findProductById(id);
        if (produto) trackInitiateCheckout([produto]);
      }}
    >
      {children}
    </a>
  );
}
