create table if not exists shop_photos (
  id text primary key,
  data text not null,
  updated_at timestamptz not null default now()
);
