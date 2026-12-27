import { classeAviso, type Aviso } from "./estilos";

/** Mensagem de retorno de um formulário (lida pelo leitor de tela quando aparece).
 *  Vazia, não ocupa espaço, para não dobrar o respiro entre os blocos. */
export default function MensagemAviso({ aviso }: { aviso: Aviso }) {
  return (
    <div role="status" aria-live="polite" className={aviso ? undefined : "sr-only"}>
      {aviso && <p className={classeAviso(aviso)}>{aviso.texto}</p>}
    </div>
  );
}
