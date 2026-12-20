-- Execute este script no SQL Editor do Supabase (https://supabase.com/dashboard)

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique not null,
  customer_email text not null,
  amount_total integer not null,
  currency text not null default 'brl',
  status text not null default 'paid',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.user_library (
  id uuid primary key default gen_random_uuid(),
  customer_email text not null,
  ebook_id text not null,
  order_id uuid references public.orders(id) on delete set null,
  granted_at timestamptz not null default now(),
  unique(customer_email, ebook_id)
);

-- Ativar Row Level Security (RLS)
alter table public.orders enable row level security;
alter table public.user_library enable row level security;

-- Política: cada cliente autenticado só lê os próprios itens liberados pelo seu e-mail
drop policy if exists "Clientes veem sua propria biblioteca" on public.user_library;
create policy "Clientes veem sua propria biblioteca"
  on public.user_library
  for select
  to authenticated
  using (lower(customer_email) = lower(auth.jwt() ->> 'email'));

drop policy if exists "Clientes veem seus proprios pedidos" on public.orders;
create policy "Clientes veem seus proprios pedidos"
  on public.orders
  for select
  to authenticated
  using (lower(customer_email) = lower(auth.jwt() ->> 'email'));

-- Depois de rodar este SQL:
-- 1. Vá em Storage -> New Bucket -> crie um bucket PRIVADO chamado: ebooks
-- 2. Faça upload dos PDFs com os nomes definidos em src/data/catalog.ts (campo storagePath).
