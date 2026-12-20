create table if not exists shop_state_revisions (
  id bigserial primary key,
  shop_id text not null,
  payload text not null,
  saved_at timestamptz not null default now()
);

create index if not exists shop_state_revisions_shop_saved_idx
  on shop_state_revisions (shop_id, saved_at desc);
