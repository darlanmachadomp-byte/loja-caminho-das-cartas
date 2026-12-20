-- Carta do dia por e-mail (loja v36)
-- Cole este script no SQL Editor do Supabase e clique em Run. Pode rodar mais de uma vez sem problema.

-- Quem assinou
create table if not exists public.carta_do_dia_assinantes (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  idioma text not null default 'pt' check (idioma in ('pt', 'es')),
  nome_completo text,
  primeiro_nome text,
  data_nascimento date,
  -- pendente = só deixou o e-mail; ativo = preencheu nome e nascimento; saiu = cancelou
  status text not null default 'pendente' check (status in ('pendente', 'ativo', 'saiu')),
  -- código secreto do link de cadastro e do link de cancelar
  token uuid not null unique default gen_random_uuid(),
  ultima_carta smallint check (ultima_carta between 0 and 77),
  ultimo_envio date,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  saiu_em timestamptz
);

create index if not exists carta_do_dia_assinantes_envio_idx
  on public.carta_do_dia_assinantes (status, ultimo_envio);

-- Cada carta enviada (uma por pessoa por dia)
create table if not exists public.carta_do_dia_envios (
  id bigint generated always as identity primary key,
  assinante_id uuid not null references public.carta_do_dia_assinantes(id) on delete cascade,
  data date not null,
  carta smallint not null check (carta between 0 and 77),
  tipo text not null default 'diario',
  criado_em timestamptz not null default now(),
  unique (assinante_id, data)
);

-- Só o servidor da loja (chave service_role) lê e grava essas tabelas.
-- Com RLS ligado e sem nenhuma política, ninguém consegue ler pelo navegador.
alter table public.carta_do_dia_assinantes enable row level security;
alter table public.carta_do_dia_envios enable row level security;
