create table if not exists public.forum_topics (
  id bigint generated always as identity primary key,
  title text not null check (char_length(title) between 3 and 120),
  tag text not null check (char_length(tag) between 2 and 40),
  author text not null default 'Miembro de la comunidad',
  message text not null check (char_length(message) between 3 and 700),
  created_at timestamptz not null default now()
);

create table if not exists public.forum_replies (
  id bigint generated always as identity primary key,
  topic_id text not null,
  author text not null default 'Miembro de la comunidad',
  message text not null check (char_length(message) between 3 and 700),
  created_at timestamptz not null default now()
);

-- Migración de privacidad para instalaciones existentes: elimina los correos
-- que la versión anterior almacenaba y exponía públicamente.
alter table public.forum_topics drop column if exists email;
alter table public.forum_replies drop column if exists email;

create index if not exists forum_replies_topic_id_idx on public.forum_replies (topic_id);

alter table public.forum_topics enable row level security;
alter table public.forum_replies enable row level security;

grant select, insert on public.forum_topics to anon;
grant select, insert on public.forum_replies to anon;
grant usage, select on all sequences in schema public to anon;

drop policy if exists "Public can read forum topics" on public.forum_topics;
drop policy if exists "Public can create forum topics" on public.forum_topics;
drop policy if exists "Public can read forum replies" on public.forum_replies;
drop policy if exists "Public can create forum replies" on public.forum_replies;

create policy "Public can read forum topics" on public.forum_topics
  for select to anon using (true);

create policy "Public can create forum topics" on public.forum_topics
  for insert to anon with check (
    char_length(title) between 3 and 120
    and char_length(tag) between 2 and 40
    and char_length(message) between 3 and 700
  );

create policy "Public can read forum replies" on public.forum_replies
  for select to anon using (true);

create policy "Public can create forum replies" on public.forum_replies
  for insert to anon with check (
    char_length(topic_id) > 0
    and char_length(message) between 3 and 700
  );
