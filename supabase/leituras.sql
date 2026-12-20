-- Mesa de Tarô (MVP): leituras salvas no perfil de cada pessoa.
-- Rode uma vez no SQL Editor do Supabase (https://supabase.com/dashboard).

create table if not exists public.leituras (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  titulo text not null,
  pergunta text,
  tiragem text not null,
  desenho text not null default 'linha',
  -- Lista de posições: [{ "rotulo": "Passado", "area": "amor", "carta": 12 }, ...]
  posicoes jsonb not null default '[]'::jsonb,
  notas text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists leituras_user_created_idx on public.leituras (user_id, created_at desc);

alter table public.leituras enable row level security;

-- Cada pessoa só vê, cria, altera e apaga as próprias leituras
drop policy if exists "Leituras: ver as proprias" on public.leituras;
create policy "Leituras: ver as proprias" on public.leituras
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "Leituras: criar as proprias" on public.leituras;
create policy "Leituras: criar as proprias" on public.leituras
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "Leituras: alterar as proprias" on public.leituras;
create policy "Leituras: alterar as proprias" on public.leituras
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Leituras: apagar as proprias" on public.leituras;
create policy "Leituras: apagar as proprias" on public.leituras
  for delete to authenticated using (user_id = auth.uid());
