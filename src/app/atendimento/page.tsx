import type { Metadata } from "next";
import Link from "next/link";
import PaginaInfo from "@/components/PaginaInfo";
import { EMAIL_ATENDIMENTO } from "@/lib/contato";

export const metadata: Metadata = {
  title: { absolute: "Atendimento | O Caminho das Cartas" },
  description: "Como acessar os seus e-books, pedir um novo link de acesso, usar a garantia de 7 dias e falar com a O Caminho das Cartas.",
  alternates: { canonical: "/atendimento" },
};

const email = (
  <a href={`mailto:${EMAIL_ATENDIMENTO}`} className="text-ink font-semibold underline hover:text-violet break-all">
    {EMAIL_ATENDIMENTO}
  </a>
);
const ul = "list-disc pl-5 flex flex-col gap-2";
const link = "text-ink font-semibold underline hover:text-violet";

export default function AtendimentoPage() {
  return (
    <PaginaInfo
      pt={{
        eyebrow: "Estamos aqui para ajudar",
        titulo: "Atendimento",
        atualizacao: "O Caminho das Cartas (ocaminhodascartas.com.br)",
        intro: (
          <div className="flex flex-col gap-4 rounded-2xl bg-violet-soft p-6">
            <p className="font-semibold text-ink">Fale com a gente pelo e-mail</p>
            <p className="text-lg">{email}</p>
            <p className="text-sm text-muted">Para agilizar, escreva do mesmo e-mail usado na compra e diga o nome do e-book.</p>
          </div>
        ),
        secoes: [
          { titulo: "Como acessar os seus e-books", corpo: <ul className={ul}><li>Depois do pagamento, os e-books ficam em <Link href="/minha-conta" className={link}>Minha Conta</Link>.</li><li>Digite o e-mail usado na compra e você recebe um link de acesso, sem senha.</li><li>Abra o link no mesmo aparelho e baixe o PDF. Ele abre no celular, no tablet, no computador e também pode ser impresso.</li></ul> },
          { titulo: "Não recebi o link de acesso", corpo: <ul className={ul}><li>Veja as pastas de spam, lixo eletrônico e promoções.</li><li>Confira se digitou o mesmo e-mail usado no pagamento.</li><li>Peça um novo link em Minha Conta. Se ainda assim não chegar, escreva para {email}.</li></ul> },
          { titulo: "Garantia de 7 dias e reembolso", corpo: <p>Se o e-book não for o que você esperava, você pode pedir o reembolso integral em até 7 dias depois da compra, sem precisar explicar o motivo. Escreva para {email} com o e-mail usado na compra e o nome do e-book. O valor volta pelo mesmo meio de pagamento, e o prazo para aparecer na fatura depende do seu banco ou cartão.</p> },
          { titulo: "Pagamento", corpo: <p>O pagamento é único e processado pela Stripe. Se a compra não for aprovada, nenhum valor é cobrado, e você pode tentar de novo com outro cartão. Se o valor foi cobrado e o e-book não apareceu em Minha Conta, escreva para nós com o e-mail da compra.</p> },
          { titulo: "Carta do dia por e-mail", corpo: <p>Para parar de receber a carta do dia, use o link de cancelamento que vem no fim de cada e-mail, ou escreva para {email}.</p> },
          { titulo: "Mais informações", corpo: <ul className={ul}><li><Link href="/#duvidas" className={link}>Dúvidas frequentes</Link></li><li><Link href="/termos" className={link}>Termos de uso</Link></li><li><Link href="/privacidade" className={link}>Política de Privacidade</Link></li></ul> },
        ],
      }}
      es={{
        eyebrow: "Estamos aquí para ayudarte",
        titulo: "Atención al cliente",
        atualizacao: "O Caminho das Cartas (ocaminhodascartas.com.br)",
        intro: (
          <div className="flex flex-col gap-4 rounded-2xl bg-violet-soft p-6">
            <p className="font-semibold text-ink">Escríbenos al correo</p>
            <p className="text-lg">{email}</p>
            <p className="text-sm text-muted">Para responderte más rápido, escribe desde el mismo correo usado en la compra e indica el nombre del e-book.</p>
          </div>
        ),
        secoes: [
          { titulo: "Cómo acceder a tus e-books", corpo: <ul className={ul}><li>Después del pago, los e-books quedan en <Link href="/minha-conta" className={link}>Mi Cuenta</Link>.</li><li>Escribe el correo usado en la compra y recibirás un enlace de acceso, sin contraseña.</li><li>Abre el enlace en el mismo dispositivo y descarga el PDF. Se abre en el celular, la tablet, la computadora y también se puede imprimir.</li></ul> },
          { titulo: "No recibí el enlace de acceso", corpo: <ul className={ul}><li>Revisa las carpetas de spam, correo no deseado y promociones.</li><li>Confirma que escribiste el mismo correo usado en el pago.</li><li>Pide un nuevo enlace en Mi Cuenta. Si aun así no llega, escribe a {email}.</li></ul> },
          { titulo: "Garantía de 7 días y reembolso", corpo: <p>Si el e-book no es lo que esperabas, puedes pedir el reembolso completo dentro de los 7 días posteriores a la compra, sin tener que explicar el motivo. Escribe a {email} desde el correo usado en la compra, con el nombre del e-book. El dinero vuelve por el mismo medio de pago, y el plazo para verlo en tu estado de cuenta depende de tu banco o tarjeta.</p> },
          { titulo: "Pago", corpo: <p>El pago es único y lo procesa Stripe. Si la compra no se aprueba, no se cobra nada y puedes intentarlo de nuevo con otra tarjeta. Si se cobró y el e-book no aparece en Mi Cuenta, escríbenos desde el correo de la compra.</p> },
          { titulo: "Carta del día por correo", corpo: <p>Para dejar de recibir la carta del día, usa el enlace de cancelación que viene al final de cada correo, o escribe a {email}.</p> },
          { titulo: "Más información", corpo: <ul className={ul}><li><Link href="/#duvidas" className={link}>Preguntas frecuentes</Link></li><li><Link href="/termos" className={link}>Términos de uso</Link></li><li><Link href="/privacidade" className={link}>Política de Privacidad</Link></li></ul> },
        ],
      }}
    />
  );
}
