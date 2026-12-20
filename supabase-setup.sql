-- Выполните этот SQL в Supabase -> SQL Editor, чтобы включить общую базу товаров
create table if not exists public.products (
  id bigint primary key,
  title text not null,
  cat text not null,
  volume text default '—',
  aroma text default '—',
  shelf text default '—',
  ing text default '',
  desc text default '',
  price numeric,
  images jsonb default '[]'::jsonb,
  has_real_photo boolean default false,
  updated_at timestamptz default now()
);

alter table public.products enable row level security;

-- Все посетители могут читать каталог
create policy "Public read products"
  on public.products for select
  using (true);

-- Запись разрешена (для старта с общим PIN; для продакшена лучше включить Supabase Auth)
create policy "Anon manage products"
  on public.products for all
  using (true)
  with check (true);
