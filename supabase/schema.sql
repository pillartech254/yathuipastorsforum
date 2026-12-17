-- Yathui Pastors' Forum: full schema (run once in Supabase SQL editor).
-- Phase 1 uses only `admins`; the rest are ready for phases 2-4.

create table if not exists admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('super_admin','editor')),
  created_at timestamptz default now()
);

create or replace function is_admin() returns boolean
language sql security definer set search_path = public stable as $$
  select exists (select 1 from admins where user_id = auth.uid());
$$;

-- Editable page text (phase 2)
create table if not exists site_content (
  key text primary key,            -- e.g. 'home.hero_title'
  value text not null default '',
  updated_at timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  title text not null, slug text unique not null, body text default '',
  cover_url text, published boolean default false,
  published_at timestamptz default now(), created_at timestamptz default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  title text not null, details text default '', location text,
  starts_at timestamptz not null, published boolean default true,
  created_at timestamptz default now()
);

create table if not exists gallery_albums (
  id uuid primary key default gen_random_uuid(),
  title text not null, description text default '', cover_url text,
  published boolean default true, created_at timestamptz default now()
);

create table if not exists gallery_images (
  id uuid primary key default gen_random_uuid(),
  album_id uuid references gallery_albums(id) on delete cascade,
  url text not null, caption text default '', created_at timestamptz default now()
);

create table if not exists leaders (
  id uuid primary key default gen_random_uuid(),
  name text not null, role text not null, bio text default '', photo_url text,
  sort_order int default 0, published boolean default true
);

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, phone text not null, church_name text not null,
  denomination text, location text, status text default 'pending'
    check (status in ('pending','approved','rejected')),
  created_at timestamptz default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, phone text, email text, body text not null,
  read boolean default false, created_at timestamptz default now()
);

-- Row level security
alter table admins enable row level security;
alter table site_content enable row level security;
alter table posts enable row level security;
alter table events enable row level security;
alter table gallery_albums enable row level security;
alter table gallery_images enable row level security;
alter table leaders enable row level security;
alter table members enable row level security;
alter table messages enable row level security;

create policy "own admin row" on admins for select using (user_id = auth.uid());
create policy "admins manage admins" on admins for all using (is_admin()) with check (is_admin());

create policy "public read content" on site_content for select using (true);
create policy "admin write content" on site_content for all using (is_admin()) with check (is_admin());

create policy "public read posts" on posts for select using (published or is_admin());
create policy "admin write posts" on posts for all using (is_admin()) with check (is_admin());

create policy "public read events" on events for select using (published or is_admin());
create policy "admin write events" on events for all using (is_admin()) with check (is_admin());

create policy "public read albums" on gallery_albums for select using (published or is_admin());
create policy "admin write albums" on gallery_albums for all using (is_admin()) with check (is_admin());

create policy "public read images" on gallery_images for select using (true);
create policy "admin write images" on gallery_images for all using (is_admin()) with check (is_admin());

create policy "public read leaders" on leaders for select using (published or is_admin());
create policy "admin write leaders" on leaders for all using (is_admin()) with check (is_admin());

create policy "anyone can apply" on members for insert with check (status = 'pending');
create policy "admin manage members" on members for all using (is_admin()) with check (is_admin());

create policy "anyone can message" on messages for insert with check (true);
create policy "admin manage messages" on messages for all using (is_admin()) with check (is_admin());

-- Image storage (public read, admin write)
insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true)
on conflict (id) do nothing;

create policy "public read media" on storage.objects for select using (bucket_id = 'site-media');
create policy "admin upload media" on storage.objects for insert with check (bucket_id = 'site-media' and is_admin());
create policy "admin update media" on storage.objects for update using (bucket_id = 'site-media' and is_admin());
create policy "admin delete media" on storage.objects for delete using (bucket_id = 'site-media' and is_admin());

-- After creating your user in Authentication > Users, make yourself super admin:
-- insert into admins (user_id, role) select id, 'super_admin' from auth.users where email = 'YOUR-EMAIL';
