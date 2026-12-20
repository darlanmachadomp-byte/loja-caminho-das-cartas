"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { EbookItem, findProductById } from "@/data/catalog";
import { Lang, setSiteLang, UI_TEXT } from "@/lib/i18n";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartDrawer from "@/components/CartDrawer";

// Moldura das páginas de significado: cabeçalho com sacola, troca de idioma e rodapé.
// O idioma da página vem da URL. Trocar de idioma leva para a mesma carta no outro idioma.
export default function ArcanosShell({
  lang,
  altHref,
  children,
}: {
  lang: Lang;
  altHref: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const t = UI_TEXT[lang];

  const [cartIds, setCartIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loadingCheckout, setLoadingCheckout] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Mantém o resto do site no mesmo idioma desta página
  useEffect(() => {
    setSiteLang(lang);
  }, [lang]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cdc_stripe_cart");
      if (saved) setCartIds(JSON.parse(saved));
    } catch {}
  }, []);

  function saveCart(next: string[]) {
    setCartIds(next);
    try {
      localStorage.setItem("cdc_stripe_cart", JSON.stringify(next));
    } catch {}
  }

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  function handleLanguageSwitch(next: Lang) {
    if (next === lang) return;
    setSiteLang(next);
    router.push(altHref);
  }

  const cartItems = cartIds
    .map((id) => findProductById(id))
    .filter((x): x is EbookItem => x !== undefined && x.lang === lang);

  async function startStripeCheckout(itemIds: string[], oferta?: string) {
    if (!itemIds.length || loadingCheckout) return;
    const products = itemIds
      .map((id) => findProductById(id))
      .filter((p): p is EbookItem => p !== undefined);
    trackInitiateCheckout(products);
    setLoadingCheckout(true);
    // Se a pessoa voltar pelo navegador, o botão volta a funcionar
    window.addEventListener("pageshow", () => setLoadingCheckout(false), { once: true });
    // v42: o pagamento abre na página /finalizar da loja, com o formulário da Stripe dentro dela
    window.location.href = `/finalizar?itens=${encodeURIComponent(itemIds.join(","))}${oferta ? `&oferta=${encodeURIComponent(oferta)}` : ""}`;
  }

  return (
    <div className="min-h-screen flex flex-col bg-paper">
      <SiteHeader
        lang={lang}
        onLangChange={handleLanguageSwitch}
        cartCount={cartItems.length}
        onCartOpen={() => setCartOpen(true)}
        nav={[
          { href: "/#colecao", label: t.navColecao },
          { href: "/#combo", label: t.navCombo },
          { href: "/#duvidas", label: t.navDuvidas },
        ]}
      />

      {children}

      <SiteFooter lang={lang} homeHref="/" />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onAdd={(id) => {
          if (!cartIds.includes(id)) saveCart([...cartIds, id]);
        }}
        onRemove={(id) => {
          saveCart(cartIds.filter((x) => x !== id));
          notify(t.removidoSacola);
        }}
        onCheckout={(oferta) => startStripeCheckout(cartItems.map((x) => x.id), oferta)}
        loadingCheckout={loadingCheckout}
        lang={lang}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-ink text-white text-sm px-6 py-3 shadow-soft"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
