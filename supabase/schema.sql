create table if not exists public.album_descriptions (
  item_id text primary key check (char_length(item_id) between 1 and 512),
  title text not null default '' check (char_length(title) <= 240),
  description text not null default '' check (char_length(description) <= 1000)
);

alter table public.album_descriptions
  add column if not exists title text not null default '' check (char_length(title) <= 240);
alter table public.album_descriptions
  add column if not exists description text not null default '' check (char_length(description) <= 1000);

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'album_descriptions'
      and column_name = 'text'
  ) then
    execute $migration$
      update public.album_descriptions
      set title = text
      where title = '' and text <> ''
    $migration$;
  end if;
end;
$$;

alter table public.album_descriptions enable row level security;

grant select, insert, update on table public.album_descriptions to anon, authenticated;

drop policy if exists "Anyone can read album descriptions" on public.album_descriptions;
create policy "Anyone can read album descriptions"
  on public.album_descriptions for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add album descriptions" on public.album_descriptions;
create policy "Anyone can add album descriptions"
  on public.album_descriptions for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Anyone can update album descriptions" on public.album_descriptions;
create policy "Anyone can update album descriptions"
  on public.album_descriptions for update
  to anon, authenticated
  using (true)
  with check (true);
