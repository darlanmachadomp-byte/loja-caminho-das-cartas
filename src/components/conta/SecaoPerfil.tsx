"use client";

import { useRef, useState } from "react";
import Avatar from "./Avatar";
import MensagemAviso from "./MensagemAviso";
import {
  blocoTitulo,
  botaoPrimario,
  botaoSecundario,
  botaoTexto,
  campo,
  divisor,
  painel,
  rotulo,
  subtitulo,
  titulo,
  type Aviso,
} from "./estilos";
import type { ContextoConta, Perfil } from "./tipos";

const BUCKET = "avatares";

/** Corta a imagem no centro e reduz para 320x320, para a foto ficar leve e quadrada */
async function fotoQuadrada(arquivo: File): Promise<Blob> {
  const bitmap = await createImageBitmap(arquivo);
  const lado = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 320;
  const c = canvas.getContext("2d");
  if (!c) throw new Error("canvas");
  c.drawImage(bitmap, (bitmap.width - lado) / 2, (bitmap.height - lado) / 2, lado, lado, 0, 0, 320, 320);
  bitmap.close?.();
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.86));
  if (!blob) throw new Error("blob");
  return blob;
}

export function urlDaFoto(ctx: ContextoConta, path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("blob:")) return path; // prévia
  if (!ctx.supabase) return null;
  return ctx.supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export default function SecaoPerfil({
  ctx,
  perfil,
  onPerfil,
}: {
  ctx: ContextoConta;
  perfil: Perfil;
  onPerfil: (p: Perfil) => void;
}) {
  const { t } = ctx;
  const [nome, setNome] = useState(perfil.nome);
  const [avisoFoto, setAvisoFoto] = useState<Aviso>(null);
  const [avisoNome, setAvisoNome] = useState<Aviso>(null);
  const [enviandoFoto, setEnviandoFoto] = useState(false);
  const [salvandoNome, setSalvandoNome] = useState(false);
  const entrada = useRef<HTMLInputElement>(null);

  async function gravarPerfil(campos: Partial<{ nome: string | null; foto_path: string | null }>) {
    if (!ctx.supabase || !ctx.user) return { error: new Error("sessao") };
    return ctx.supabase
      .from("perfis")
      .upsert({ user_id: ctx.user.id, ...campos, atualizado_em: new Date().toISOString() }, { onConflict: "user_id" });
  }

  async function escolherFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = "";
    if (!arquivo) return;
    setAvisoFoto(null);
    if (!/^image\/(jpeg|png|webp)$/.test(arquivo.type)) {
      setAvisoFoto({ tipo: "erro", texto: t.erroFoto });
      return;
    }
    if (ctx.demo) {
      onPerfil({ ...perfil, fotoPath: URL.createObjectURL(arquivo) });
      setAvisoFoto({ tipo: "ok", texto: t.fotoSalva });
      return;
    }
    if (!ctx.supabase || !ctx.user) return;
    setEnviandoFoto(true);
    try {
      const blob = await fotoQuadrada(arquivo);
      const caminho = `${ctx.user.id}/foto-${Date.now()}.jpg`;
      const up = await ctx.supabase.storage.from(BUCKET).upload(caminho, blob, {
        contentType: "image/jpeg",
        cacheControl: "31536000",
        upsert: false,
      });
      if (up.error) throw up.error;
      const r = await gravarPerfil({ foto_path: caminho });
      if (r.error) throw r.error;
      if (perfil.fotoPath && !perfil.fotoPath.startsWith("blob:")) {
        await ctx.supabase.storage.from(BUCKET).remove([perfil.fotoPath]);
      }
      onPerfil({ ...perfil, fotoPath: caminho });
      setAvisoFoto({ tipo: "ok", texto: t.fotoSalva });
    } catch {
      setAvisoFoto({ tipo: "erro", texto: t.erroFoto });
    } finally {
      setEnviandoFoto(false);
    }
  }

  async function removerFoto() {
    setAvisoFoto(null);
    if (ctx.demo) {
      onPerfil({ ...perfil, fotoPath: null });
      setAvisoFoto({ tipo: "ok", texto: t.fotoRemovida });
      return;
    }
    if (!ctx.supabase || !perfil.fotoPath) return;
    setEnviandoFoto(true);
    const r = await gravarPerfil({ foto_path: null });
    if (!r.error) await ctx.supabase.storage.from(BUCKET).remove([perfil.fotoPath]);
    setEnviandoFoto(false);
    if (r.error) {
      setAvisoFoto({ tipo: "erro", texto: t.erroPerfil });
      return;
    }
    onPerfil({ ...perfil, fotoPath: null });
    setAvisoFoto({ tipo: "ok", texto: t.fotoRemovida });
  }

  async function salvarNome(e: React.FormEvent) {
    e.preventDefault();
    const limpo = nome.replace(/\s+/g, " ").trim().slice(0, 80);
    setAvisoNome(null);
    if (ctx.demo) {
      onPerfil({ ...perfil, nome: limpo });
      setAvisoNome({ tipo: "ok", texto: t.perfilSalvo });
      return;
    }
    setSalvandoNome(true);
    const r = await gravarPerfil({ nome: limpo || null });
    setSalvandoNome(false);
    if (r.error) {
      setAvisoNome({ tipo: "erro", texto: t.erroPerfil });
      return;
    }
    setNome(limpo);
    onPerfil({ ...perfil, nome: limpo });
    setAvisoNome({ tipo: "ok", texto: t.perfilSalvo });
  }

  const foto = urlDaFoto(ctx, perfil.fotoPath);

  return (
    <section aria-labelledby="secao-perfil" className={painel}>
      <div className={blocoTitulo}>
        <h2 id="secao-perfil" className={titulo}>
          {t.perfilTitulo}
        </h2>
        <p className={subtitulo}>{t.perfilSub}</p>
      </div>

      {/* Foto */}
      <div className="flex flex-col gap-4">
        <span className={rotulo}>{t.foto}</span>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar url={foto} nome={perfil.nome} alt={t.fotoDe(perfil.nome)} tamanho="h-24 w-24" texto="text-4xl" />
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => entrada.current?.click()}
                disabled={enviandoFoto}
                className={botaoSecundario}
              >
                {enviandoFoto ? t.salvando : foto ? t.trocarFoto : t.enviarFoto}
              </button>
              {foto && (
                <button type="button" onClick={removerFoto} disabled={enviandoFoto} className={botaoTexto}>
                  {t.removerFoto}
                </button>
              )}
            </div>
            <p className="text-xs text-muted">{t.dicaFoto}</p>
          </div>
          <input
            ref={entrada}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={escolherFoto}
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
        <MensagemAviso aviso={avisoFoto} />
      </div>

      <hr className={divisor} />

      {/* Nome */}
      <form onSubmit={salvarNome} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="perfil-nome" className={rotulo}>
            {t.nome}
          </label>
          <input
            id="perfil-nome"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder={t.nomePlaceholder}
            className={`${campo} sm:max-w-md`}
          />
        </div>
        <MensagemAviso aviso={avisoNome} />
        <div>
          <button type="submit" disabled={salvandoNome || nome.trim() === perfil.nome} className={botaoPrimario}>
            {salvandoNome ? t.salvando : t.salvar}
          </button>
        </div>
      </form>
    </section>
  );
}
