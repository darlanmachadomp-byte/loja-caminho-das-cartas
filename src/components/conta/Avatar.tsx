import { UserIcon } from "@/components/Icons";

/** Foto de perfil redonda; sem foto, mostra a inicial do nome (ou um ícone) */
export default function Avatar({
  url,
  nome,
  alt,
  tamanho = "h-16 w-16",
  texto = "text-2xl",
}: {
  url: string | null;
  nome: string;
  alt: string;
  tamanho?: string;
  texto?: string;
}) {
  if (url) {
    return <img src={url} alt={alt} className={`${tamanho} shrink-0 rounded-full object-cover bg-parch`} />;
  }
  const inicial = nome.trim().charAt(0).toUpperCase();
  return (
    <span
      role="img"
      aria-label={alt}
      className={`${tamanho} ${texto} inline-flex shrink-0 items-center justify-center rounded-full bg-violet-soft font-display font-bold text-violet`}
    >
      {inicial || <UserIcon className="h-1/2 w-1/2" />}
    </span>
  );
}
