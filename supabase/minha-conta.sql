-- Minha conta completa: perfil, foto, avaliações dos e-books e troca de e-mail.
-- Já aplicado no projeto "O Caminho das Cartas" como migração (minha_conta_perfil_avaliacoes).
-- Fica aqui de registro. Pode rodar mais de uma vez sem problema.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 1. Perfil: nome, foto e idioma preferido de cada pessoa com conta
-- ---------------------------------------------------------------------------
create table if not exists public.perfis (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nome text check (char_length(nome) <= 80),
  foto_path text check (char_length(foto_path) <= 200),
  idioma text check (idioma in ('pt', 'es')),
  atualizado_em timestamptz not null default now()
);

alter table public.perfis enable row level security;

drop policy if exists "Perfil: ler o proprio" on public.perfis;
create policy "Perfil: ler o proprio" on public.perfis
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Perfil: criar o proprio" on public.perfis;
create policy "Perfil: criar o proprio" on public.perfis
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Perfil: editar o proprio" on public.perfis;
create policy "Perfil: editar o proprio" on public.perfis
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------------
-- 2. Avaliações: só de quem tem o e-book na biblioteca (user_library)
--    "visivel" é só para a loja: desmarque no Table Editor para esconder uma avaliação.
-- ---------------------------------------------------------------------------
create table if not exists public.avaliacoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  ebook_id text not null check (char_length(ebook_id) between 1 and 80),
  nota smallint not null check (nota between 1 and 5),
  comentario text check (char_length(comentario) <= 1000),
  visivel boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  unique (user_id, ebook_id)
);

create index if not exists avaliacoes_produto_idx
  on public.avaliacoes (ebook_id, criado_em desc) where visivel;

alter table public.avaliacoes enable row level security;

-- A pessoa não mexe na coluna "visivel": só cria e edita nota e comentário.
revoke insert, update on public.avaliacoes from anon, authenticated;
grant insert (user_id, ebook_id, nota, comentario) on public.avaliacoes to authenticated;
grant update (nota, comentario, atualizado_em) on public.avaliacoes to authenticated;

drop policy if exists "Avaliacao: ler a propria" on public.avaliacoes;
create policy "Avaliacao: ler a propria" on public.avaliacoes
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Avaliacao: criar se comprou" on public.avaliacoes;
create policy "Avaliacao: criar se comprou" on public.avaliacoes
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.user_library b
      where b.ebook_id = avaliacoes.ebook_id
        and lower(b.customer_email) = lower((select auth.jwt()) ->> 'email')
    )
  );

drop policy if exists "Avaliacao: editar a propria se comprou" on public.avaliacoes;
create policy "Avaliacao: editar a propria se comprou" on public.avaliacoes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.user_library b
      where b.ebook_id = avaliacoes.ebook_id
        and lower(b.customer_email) = lower((select auth.jwt()) ->> 'email')
    )
  );

drop policy if exists "Avaliacao: apagar a propria" on public.avaliacoes;
create policy "Avaliacao: apagar a propria" on public.avaliacoes
  for delete to authenticated using ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------------
-- 3. Fotos de perfil: bucket público "avatares", cada pessoa só grava na própria pasta
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatares', 'avatares', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Avatar: ver a propria pasta" on storage.objects;
create policy "Avatar: ver a propria pasta" on storage.objects
  for select to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Avatar: enviar na propria pasta" on storage.objects;
create policy "Avatar: enviar na propria pasta" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Avatar: trocar na propria pasta" on storage.objects;
create policy "Avatar: trocar na propria pasta" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Avatar: apagar na propria pasta" on storage.objects;
create policy "Avatar: apagar na propria pasta" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatares' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- ---------------------------------------------------------------------------
-- 4. Troca de e-mail: quando a pessoa confirma o e-mail novo, os e-books e a
--    carta do dia vão junto para o e-mail novo. Os pedidos (orders) ficam como foram pagos.
-- ---------------------------------------------------------------------------
create or replace function private.levar_conta_para_email_novo()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  antigo text := lower(old.email);
  novo text := lower(new.email);
begin
  if antigo is null or novo is null or antigo = novo then
    return new;
  end if;

  -- E-books: passa para o e-mail novo (o que já existir lá não duplica)
  update public.user_library b
     set customer_email = novo
   where lower(b.customer_email) = antigo
     and not exists (
       select 1 from public.user_library n
        where lower(n.customer_email) = novo and n.ebook_id = b.ebook_id
     );
  delete from public.user_library where lower(customer_email) = antigo;

  -- Carta do dia: passa para o e-mail novo, se ele ainda não tiver assinatura própria
  update public.carta_do_dia_assinantes a
     set email = novo, atualizado_em = now()
   where a.email = antigo
     and not exists (select 1 from public.carta_do_dia_assinantes x where x.email = novo);

  return new;
end;
$$;

revoke all on function private.levar_conta_para_email_novo() from public, anon, authenticated;

drop trigger if exists levar_conta_para_email_novo on auth.users;
create trigger levar_conta_para_email_novo
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function private.levar_conta_para_email_novo();
