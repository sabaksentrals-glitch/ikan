create table if not exists shop_backups (
  id bigserial primary key,
  shop_id text not null,
  backup_date date not null,
  payload text not null,
  photo_count integer not null default 0,
  saved_at timestamptz not null default now(),
  unique (shop_id, backup_date)
);

create index if not exists shop_backups_shop_date_idx
  on shop_backups (shop_id, backup_date desc);
