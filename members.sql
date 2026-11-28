-- Run once in Supabase > SQL Editor. Safe to run again.
-- Members are verified by the discord-member Edge Function (it writes with the service role). Visitors can only read their own row.

create table if not exists public.members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  discord_id text not null,
  discord_name text,
  tier text,
  is_member boolean not null default false,
  checked_at timestamptz not null default now()
);
alter table public.members enable row level security;
drop policy if exists "read own membership" on public.members;
create policy "read own membership" on public.members for select using (auth.uid() = user_id);

-- Order of tiers, lowest first. Change the names to match the role names in DISCORD_ROLE_MAP.
create or replace function public.tier_rank(t text) returns int language sql immutable as $$
  select case lower(coalesce(t,'')) when 'foundations' then 1 when 'live' then 2 when 'one-to-one' then 3 when 'member' then 1 else 0 end
$$;

-- Lessons, videos and links shown on the members page. Real protection: only verified members can read these rows.
create table if not exists public.member_content (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  url text not null,
  kind text not null default 'lesson',          -- lesson, video, notes, link
  tier text not null default 'foundations',     -- lowest tier that can see it
  sort int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.member_content enable row level security;
drop policy if exists "members read content" on public.member_content;
create policy "members read content" on public.member_content for select using (
  exists (select 1 from public.members m where m.user_id = auth.uid() and m.is_member and public.tier_rank(m.tier) >= public.tier_rank(member_content.tier))
);
-- Add content in Table Editor > member_content > Insert row.
