"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabaseBrowser } from "@/lib/supabase";
import { findProductById, EbookItem } from "@/data/catalog";
import { localizeBook, UI_TEXT, useLang } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function MinhaContaPage() {
  const [lang, setLang] = useLang();
  const t = UI_TEXT[lang];

  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [books, setBooks] = useState<EbookItem[]>([]);
  const [status, setStatus] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    supabase.auth.getSession().then(async ({ data }) => {
      const session = data.session;
      if (session?.user?.email) {
        setUserEmail(session.user.email);
        setAccessToken(session.access_token);
        const { data: rows } = await supabase.from("user_library").select("ebook_id");
        const owned = (rows || [])
          .map((r: { ebook_id: string }) => findProductById(r.ebook_id))
          .filter((x): x is EbookItem => Boolean(x));
        setBooks(owned);
      }
      setLoading(false);
    });
  }, []);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    setStatus(t.enviandoLink);
    const supabase = getSupabaseBrowser();
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        // O idioma vai no link de volta: o modelo de e-mail do Supabase lê {{ .RedirectTo }}
        // e mostra o texto em espanhol quando termina em ?lang=es (vale para contas novas e antigas).
        emailRedirectTo:
          lang === "es"
            ? `${window.location.origin}/minha-conta?lang=es`
            : `${window.location.origin}/minha-conta`,
        // Guardado só quando a conta é criada; fica registrado para uso futuro.
        data: { lang },
      },
    });
    setStatus(error ? error.message : t.linkEnviado);
  }

  async function handleDownload(ebookId: string) {
    if (!accessToken) return;
    setStatus(t.gerandoDownload);
    const res = await fetch(`/api/download/${ebookId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      setStatus(data.error || t.erroDownload);
      return;
    }
    setStatus("");
    window.open(data.url, "_blank", "noopener");
  }

  async function handleSignOut() {
    const supabase = getSupabaseBrowser();
    await supabase.auth.signOut();
    setUserEmail(null);
    setAccessToken(null);
    setBooks([]);
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="bg-ink text-white py-4 px-6 flex items-center justify-between gap-3">
        <Link href="/">
          <img src="/images/logo_white.png" alt="Caminho das Cartas" className="h-8 w-auto" />
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xs text-amber hover:underline">
            {t.voltarLoja}
          </Link>
          <LanguageSwitcher lang={lang} onChange={setLang} />
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {loading ? (
          <p className="text-center text-sm text-muted">{t.carregandoBiblioteca}</p>
        ) : !userEmail ? (
          <div className="max-w-md mx-auto bg-card rounded-2xl border border-line p-7">
            <h1 className="font-display font-bold text-3xl text-ink">{t.acessarMeusEbooks}</h1>
            <p className="text-sm text-muted mt-2">{t.digiteEmailCompra}</p>
            <form onSubmit={handleMagicLink} className="mt-5 space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-xl border border-line text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-ink hover:bg-ink-soft text-white font-bold text-sm"
              >
                {t.enviarLinkAcesso}
              </button>
            </form>
            {status && (
              <p className="text-xs text-ink mt-4 bg-paper p-3 rounded-lg">{status}</p>
            )}
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="font-display font-bold text-4xl text-ink">{t.minhaBiblioteca}</h1>
                <p className="text-sm text-muted">
                  {t.conectadoComo} {userEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="px-4 py-2 rounded-full border border-line bg-card text-xs font-semibold"
              >
                {t.sair}
              </button>
            </div>

            {status && (
              <p className="text-xs text-ink mb-4 bg-card border border-line p-3 rounded-lg">
                {status}
              </p>
            )}

            {books.length === 0 ? (
              <div className="bg-card rounded-2xl border border-line p-8 text-center">
                <p className="font-display font-bold text-2xl text-ink">{t.nenhumEbook}</p>
                <p className="text-sm text-muted mt-1">{t.nenhumEbookSub}</p>
                <Link
                  href="/#catalogo"
                  className="inline-block mt-5 px-5 py-2.5 rounded-full bg-ink text-amber text-xs font-semibold"
                >
                  {t.explorarCatalogo}
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.map((raw) => {
                  const book = localizeBook(raw, lang);
                  return (
                    <div
                      key={book.id}
                      className="bg-card rounded-2xl border border-line p-4 flex flex-col"
                    >
                      <img
                        src={book.capa}
                        alt={book.titulo}
                        className="w-36 mx-auto aspect-[1/1.414] rounded-lg object-cover shadow"
                      />
                      <h2 className="font-display font-bold text-xl text-ink mt-4">
                        {book.titulo}
                      </h2>
                      <p className="text-xs text-muted mb-4">{book.paginas}</p>
                      <button
                        type="button"
                        onClick={() => handleDownload(book.id)}
                        className="mt-auto w-full py-2.5 rounded-full bg-ink hover:bg-ink-soft text-white font-bold text-xs"
                      >
                        {t.baixarPdf}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
