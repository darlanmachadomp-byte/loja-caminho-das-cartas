"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BotaoCookies from "@/components/BotaoCookies";
import { EMPRESA } from "@/lib/empresa";

export default function PrivacidadePage() {
  const [lang, setLang] = useLang();
  const isEs = lang === "es";

  return (
    <main className="min-h-screen flex flex-col bg-paper text-ink">
      <header className="bg-ink text-white py-4 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center shrink-0">
            <img
              src="/images/logo_white.png"
              alt="Caminho das Cartas"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs sm:text-sm text-amber hover:underline"
            >
              {isEs ? "← Volver a la tienda" : "← Voltar para a loja"}
            </Link>
            <LanguageSwitcher lang={lang} onChange={setLang} />
          </div>
        </div>
      </header>

      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 flex-1">
        <article className="bg-card rounded-2xl border border-line p-6 sm:p-10 shadow-sm">
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-violet">
            {isEs ? "Transparencia y Seguridad" : "Transparência e Segurança"}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ink mt-1">
            {isEs ? "Política de Privacidad" : "Política de Privacidade"}
          </h1>
          <p className="text-xs text-muted mt-2">
            {isEs
              ? "Última actualización: 19 de diciembre de 2026 · O Caminho das Cartas (ocaminhodascartas.com.br)"
              : "Última atualização: 19 de dezembro de 2026 · O Caminho das Cartas (ocaminhodascartas.com.br)"}
          </p>

          {isEs ? (
            <div className="mt-7 space-y-6 text-sm sm:text-[15px] text-ink/80 leading-relaxed">
              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  1. Qué datos recopilamos
                </h2>
                <p>
                  Cuando compras un e-book digital o accedes a{" "}
                  <strong>Mi Cuenta</strong> en{" "}
                  <strong>ocaminhodascartas.com.br</strong>, recopilamos
                  únicamente los datos necesarios para entregar tu pedido: tu
                  dirección de correo electrónico, los títulos adquiridos, el
                  importe y la moneda del pedido, además de tu preferencia de
                  idioma en el sitio.
                </p>
                <p className="mt-3">
                  Si te suscribes a la <strong>carta del día por correo</strong>,
                  guardamos también tu nombre completo, tu fecha de nacimiento,
                  el idioma elegido y el registro de las cartas ya enviadas.
                  Esos datos sirven solo para enviarte y personalizar la carta
                  del día.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  2. Seguridad en los pagos (Stripe)
                </h2>
                <p>
                  Todos los pagos se procesan directamente en el entorno seguro
                  de <strong>Stripe</strong>, con cifrado bancario (certificación
                  PCI-DSS). Nuestro sitio nunca solicita, procesa ni almacena
                  números de tarjeta de crédito, códigos de seguridad (CVV) ni
                  contraseñas bancarias.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  3. Cómo usamos tu información
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Desbloquear automáticamente tus e-books en PDF dentro de{" "}
                    <strong>Mi Cuenta</strong> mediante enlace mágico sin
                    contraseña.
                  </li>
                  <li>
                    Atender solicitudes de soporte, descargas o garantía de 7
                    días.
                  </li>
                  <li>
                    Enviar la carta del día por correo a quien se suscribió.
                    Cada correo trae un enlace para cancelar la suscripción, y
                    puedes pedir que borremos tus datos en cualquier momento.
                  </li>
                  <li>
                    Medir el rendimiento de nuestras campañas y mejorar la
                    experiencia de la tienda.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  4. Proveedores esenciales
                </h2>
                <p>
                  No vendemos ni alquilamos tus datos personales. Solo
                  compartimos información estrictamente necesaria con
                  proveedores de infraestructura confiables:{" "}
                  <strong>Stripe</strong> (pagos), <strong>Supabase</strong>{" "}
                  (autenticación, biblioteca privada de PDFs y datos de la
                  carta del día), <strong>Brevo</strong> (envío de correos,
                  como el enlace de acceso y la carta del día),{" "}
                  <strong>Vercel</strong> (alojamiento del sitio),{" "}
                  <strong>Meta</strong> y <strong>Pinterest</strong> (medición de
                  anuncios mediante Pixel y Tag, solo si aceptas las cookies; al
                  comprar, Pinterest recibe tu correo en formato codificado
                  irreversible para confirmar la venta).
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  5. Cookies y almacenamiento local
                </h2>
                <p>
                  Utilizamos la cookie <code>cdc_lang</code> para recordar tu
                  idioma (Portugués o Español), almacenamiento local del
                  navegador para mantener los e-books en tu bolsa de compras y
                  cookies de medición de anuncios. Puedes desactivar las cookies
                  en cualquier momento desde la configuración de tu navegador.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  6. Tus derechos y contacto
                </h2>
                <p>
                  Puedes solicitar acceso, corrección o eliminación de tus datos
                  personales — o ejercer nuestra garantía incondicional de 7
                  días — escribiendo a{" "}
                  <a
                    href="mailto:darlan.machado.mp@gmail.com"
                    className="text-ink font-semibold underline hover:text-violet"
                  >
                    darlan.machado.mp@gmail.com
                  </a>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-7 space-y-6 text-sm sm:text-[15px] text-ink/80 leading-relaxed">
              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  1. Quais dados coletamos
                </h2>
                <p>
                  Ao adquirir um e-book ou acessar <strong>Minha Conta</strong>{" "}
                  em <strong>ocaminhodascartas.com.br</strong>, coletamos apenas
                  as informações essenciais para entregar o seu pedido: seu
                  endereço de e-mail, os títulos comprados, o valor/moeda do
                  pedido e a sua preferência de idioma na loja.
                </p>
                <p className="mt-3">
                  Se você assinar a <strong>carta do dia por e-mail</strong>,
                  guardamos também o seu nome completo, a sua data de
                  nascimento, o idioma escolhido e o registro das cartas já
                  enviadas. Esses dados servem só para mandar e personalizar a
                  carta do dia.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  2. Segurança nos pagamentos (Stripe)
                </h2>
                <p>
                  Todos os pagamentos são processados diretamente no ambiente
                  criptografado da <strong>Stripe</strong> (padrão internacional
                  PCI-DSS). Nosso site nunca solicita, visualiza nem armazena
                  números de cartão de crédito, códigos de segurança (CVV) ou
                  senhas bancárias.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  3. Como usamos suas informações
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    Liberar automaticamente seus e-books em PDF em{" "}
                    <strong>Minha Conta</strong> com acesso por link mágico (sem
                    senha).
                  </li>
                  <li>
                    Prestar suporte sobre downloads, pedidos ou garantia
                    incondicional de 7 dias.
                  </li>
                  <li>
                    Enviar a carta do dia por e-mail para quem assinou. Todo
                    e-mail tem um link para cancelar a assinatura, e você pode
                    pedir a exclusão dos seus dados a qualquer momento.
                  </li>
                  <li>
                    Medir o desempenho das nossas campanhas e melhorar a
                    experiência da loja.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  4. Compartilhamento com provedores essenciais
                </h2>
                <p>
                  Não vendemos nem alugamos dados pessoais. Utilizamos apenas
                  provedores confiáveis estritamente necessários para a operação
                  da loja: <strong>Stripe</strong> (processamento de
                  pagamentos), <strong>Supabase</strong> (autenticação e
                  hospedagem privada dos PDFs, e também os dados da carta do
                  dia), <strong>Brevo</strong> (envio dos e-mails, como o link
                  de acesso e a carta do dia), <strong>Vercel</strong>{" "}
                  (hospedagem do site), <strong>Meta</strong> e{" "}
                  <strong>Pinterest</strong> (mensuração de anúncios via Pixel e
                  Tag, só se você aceitar os cookies; na compra, o Pinterest
                  recebe o seu e-mail em formato codificado irreversível para
                  confirmar a venda).
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  5. Cookies e preferências
                </h2>
                <p>
                  Usamos o cookie <code>cdc_lang</code> para lembrar o idioma
                  escolhido (Português ou Espanhol), o armazenamento local do
                  navegador para manter os itens da sua sacola e cookies de
                  mensuração de campanhas. Você pode gerenciar ou limpar cookies
                  a qualquer momento nas configurações do seu navegador.
                </p>
              </section>

              <section>
                <h2 className="font-display font-bold text-2xl text-ink mb-2">
                  6. Seus direitos (LGPD) e contato
                </h2>
                <p>
                  Em conformidade com a Lei Geral de Proteção de Dados (LGPD —
                  Lei nº 13.709/2018), você pode solicitar a confirmação,
                  correção ou exclusão dos seus dados pessoais — bem como
                  suporte ou reembolso dentro da garantia de 7 dias — enviando
                  um e-mail para{" "}
                  <a
                    href="mailto:darlan.machado.mp@gmail.com"
                    className="text-ink font-semibold underline hover:text-violet"
                  >
                    darlan.machado.mp@gmail.com
                  </a>
                  .
                </p>
              </section>
            </div>
          )}
        </article>
      </div>

      <footer className="bg-ink text-white/70 border-t border-white/10 py-8 mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left leading-relaxed">
            <span>© 2026 O Caminho das Cartas • ocaminhodascartas.com.br</span>
            <span>{EMPRESA.nome} · CNPJ {EMPRESA.cnpj} · {EMPRESA.email}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <BotaoCookies lang={lang} className="text-amber hover:underline" />
            <Link href="/" className="text-amber hover:underline">
              {isEs ? "Volver a la tienda" : "Voltar para a loja"}
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
