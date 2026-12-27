// Foto no meio do texto de um artigo (WebP com JPG de reserva), com legenda opcional.
export default function FotoArtigo({
  nome,
  alt,
  legenda,
  largura = 1200,
  altura = 800,
}: {
  // Nome do arquivo em /public/images/articulos, sem extensão
  nome: string;
  alt: string;
  legenda?: string;
  largura?: number;
  altura?: number;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <picture>
        <source srcSet={`/images/articulos/${nome}.webp`} type="image/webp" />
        <img
          src={`/images/articulos/${nome}.jpg`}
          alt={alt}
          width={largura}
          height={altura}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-3xl"
        />
      </picture>
      {legenda && <figcaption className="text-sm leading-relaxed text-muted">{legenda}</figcaption>}
    </figure>
  );
}
