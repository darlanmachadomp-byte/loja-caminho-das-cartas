import type { Metadata } from "next";
import { Suspense } from "react";
import FinalizarCompra from "@/components/FinalizarCompra";

export const metadata: Metadata = {
  title: { absolute: "Finalizar compra | O Caminho das Cartas" },
  robots: { index: false, follow: false },
};

export default function FinalizarPage() {
  return (
    <Suspense>
      <FinalizarCompra />
    </Suspense>
  );
}
