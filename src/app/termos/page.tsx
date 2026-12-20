import type { Metadata } from "next";
import Link from "next/link";
import PaginaInfo from "@/components/PaginaInfo";
import { EMAIL_ATENDIMENTO } from "@/lib/contato";

export const metadata: Metadata = {
  title: { absolute: "Termos de uso | O Caminho das Cartas" },
  description: "Termos de uso da loja O Caminho das Cartas: e-books digitais em PDF, pagamento pela Stripe e garantia de 7 dias.",
  alternates: { canonical: "/termos" },
};

const email = (
  <a href={`mailto:${EMAIL_ATENDIMENTO}`} className="text-ink font-semibold underline hover:text-violet break-all">
    {EMAIL_ATENDIMENTO}
  </a>
);
const ul = "list-disc pl-5 flex flex-col gap-2";
const link = "text-ink font-semibold underline hover:text-violet";

export default function TermosPage() {
  return (
    <PaginaInfo
      pt={{
        eyebrow: "Regras claras",
        titulo: "Termos de uso",
        atualizacao: "Última atualização: 19 de dezembro de 2026 · O Caminho das Cartas (ocaminhodascartas.com.br)",
        intro: <p>Estes termos explicam como funciona a compra e o uso dos e-books da loja O Caminho das Cartas. Ao fazer uma compra, você concorda com eles.</p>,
        secoes: [
          { titulo: "O que vendemos", corpo: <p>Vendemos e-books digitais em PDF sobre Tarot, numerologia, quiromancia, astrologia, cristais e espiritualidade. Nenhum produto físico é enviado: tudo é entregue em formato digital.</p> },
          { titulo: "Entrega", corpo: <p>Assim que o pagamento é confirmado, o e-book fica disponível em <strong>Minha Conta</strong>, com acesso pelo mesmo e-mail usado na compra. O acesso é feito por um link enviado para esse e-mail, sem senha, e não expira: você pode baixar o arquivo de novo quando quiser.</p> },
          { titulo: "Preços e pagamento", corpo: <p>Os preços aparecem em reais na loja em português e em dólares na loja em espanhol. O pagamento é único e processado pela <strong>Stripe</strong>, em ambiente seguro. Os e-books não têm assinatura nem cobrança recorrente. A carta do dia por e-mail é gratuita.</p> },
          { titulo: "Garantia de 7 dias", corpo: <p>Se o e-book não for o que você esperava, você pode pedir o reembolso integral em até 7 dias depois da compra, sem precisar explicar o motivo. Basta escrever para {email} com o e-mail usado na compra. O valor volta pelo mesmo meio de pagamento, e o prazo para aparecer na fatura depende do seu banco ou cartão. Depois do reembolso, o acesso ao e-book é encerrado.</p> },
          { titulo: "Uso pessoal e direitos autorais", corpo: <ul className={ul}><li>Cada compra dá direito ao uso pessoal do e-book. Não é permitido revender, compartilhar, publicar ou distribuir os arquivos, no todo ou em parte.</li><li>Os textos, a diagramação, as capas e as ilustrações próprias pertencem à O Caminho das Cartas.</li><li>Em A Chave Pictórica do Tarot, o texto original de Arthur Edward Waite (1910) e as ilustrações de Pamela Colman Smith são de domínio público. A tradução, a diagramação e a edição são da O Caminho das Cartas.</li></ul> },
          { titulo: "Sobre o conteúdo", corpo: <p>Tarot, numerologia, quiromancia, astrologia e as demais práticas dos nossos e-books são ferramentas de reflexão e autoconhecimento. Elas não substituem orientação médica, psicológica, jurídica ou financeira, e as decisões tomadas a partir das leituras são de responsabilidade de quem as faz.</p> },
          { titulo: "Privacidade", corpo: <p>O uso dos seus dados está descrito na <Link href="/privacidade" className={link}>Política de Privacidade</Link>.</p> },
          { titulo: "Mudanças e contato", corpo: <p>Estes termos podem ser atualizados, e a data no topo mostra a versão em vigor. As compras feitas antes de uma mudança seguem os termos da data da compra. Dúvidas? Veja a página de <Link href="/atendimento" className={link}>Atendimento</Link> ou escreva para {email}.</p> },
        ],
      }}
      es={{
        eyebrow: "Reglas claras",
        titulo: "Términos de uso",
        atualizacao: "Última actualización: 19 de diciembre de 2026 · O Caminho das Cartas (ocaminhodascartas.com.br)",
        intro: <p>Estos términos explican cómo funciona la compra y el uso de los e-books de la tienda O Caminho das Cartas. Al hacer una compra, aceptas estos términos.</p>,
        secoes: [
          { titulo: "Qué vendemos", corpo: <p>Vendemos e-books digitales en PDF sobre Tarot, numerología, quiromancia, astrología, cristales y espiritualidad. No se envía ningún producto físico: todo se entrega en formato digital.</p> },
          { titulo: "Entrega", corpo: <p>En cuanto se confirma el pago, el e-book queda disponible en <strong>Mi Cuenta</strong>, con acceso mediante el mismo correo usado en la compra. El acceso se hace con un enlace enviado a ese correo, sin contraseña, y no vence: puedes descargar el archivo otra vez cuando quieras.</p> },
          { titulo: "Precios y pago", corpo: <p>Los precios se muestran en reales en la tienda en portugués y en dólares en la tienda en español. El pago es único y lo procesa <strong>Stripe</strong>, en un entorno seguro. Los e-books no tienen suscripción ni cobros recurrentes. La carta del día por correo es gratuita.</p> },
          { titulo: "Garantía de 7 días", corpo: <p>Si el e-book no es lo que esperabas, puedes pedir el reembolso completo dentro de los 7 días posteriores a la compra, sin tener que explicar el motivo. Solo escribe a {email} desde el correo usado en la compra. El dinero vuelve por el mismo medio de pago, y el plazo para verlo en tu estado de cuenta depende de tu banco o tarjeta. Después del reembolso, se cierra el acceso al e-book.</p> },
          { titulo: "Uso personal y derechos de autor", corpo: <ul className={ul}><li>Cada compra da derecho al uso personal del e-book. No está permitido revender, compartir, publicar ni distribuir los archivos, en todo o en parte.</li><li>Los textos, el diseño, las portadas y las ilustraciones propias pertenecen a O Caminho das Cartas.</li><li>En La Clave Pictórica del Tarot, el texto original de Arthur Edward Waite (1910) y las ilustraciones de Pamela Colman Smith son de dominio público. La traducción, el diseño y la edición son de O Caminho das Cartas.</li></ul> },
          { titulo: "Sobre el contenido", corpo: <p>El Tarot, la numerología, la quiromancia, la astrología y las demás prácticas de nuestros e-books son herramientas de reflexión y autoconocimiento. No reemplazan la orientación médica, psicológica, legal o financiera, y las decisiones tomadas a partir de las lecturas son responsabilidad de quien las toma.</p> },
          { titulo: "Privacidad", corpo: <p>El uso de tus datos se describe en la <Link href="/privacidade" className={link}>Política de Privacidad</Link>.</p> },
          { titulo: "Cambios y contacto", corpo: <p>Estos términos pueden actualizarse, y la fecha de arriba muestra la versión vigente. Las compras hechas antes de un cambio siguen los términos de la fecha de compra. ¿Dudas? Mira la página de <Link href="/atendimento" className={link}>Atención</Link> o escribe a {email}.</p> },
        ],
      }}
    />
  );
}
