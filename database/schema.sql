-- TOONORA initial database schema
-- Run this file in Supabase SQL Editor after reviewing it.
-- Safe to run once on a new Supabase project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  approval_status text not null default 'pending'
    check (approval_status in ('pending', 'approved', 'rejected', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 120),
  cartoon_type text not null default 'general'
    check (cartoon_type in ('general', 'islamic')),
  description text not null default '',
  status text not null default 'draft'
    check (status in ('draft', 'planning', 'generating', 'completed', 'failed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_user_id_created_at_idx
  on public.projects (user_id, created_at desc);

-- Create a pending profile automatically for every new signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.projects enable row level security;

-- Users can view only their own profile. Admins can view all profiles.
drop policy if exists "Profiles: user or admin can read" on public.profiles;
create policy "Profiles: user or admin can read"
  on public.profiles for select to authenticated
  using (
    id = (select auth.uid())
    or exists (
      select 1 from public.profiles me
      where me.id = (select auth.uid()) and me.role = 'admin'
    )
  );

-- Only admins can change approval and role fields.
drop policy if exists "Profiles: admin can update" on public.profiles;
create policy "Profiles: admin can update"
  on public.profiles for update to authenticated
  using (
    exists (
      select 1 from public.profiles me
      where me.id = (select auth.uid()) and me.role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.profiles me
      where me.id = (select auth.uid()) and me.role = 'admin'
    )
  );

-- Approved users can manage only their own cartoon projects.
drop policy if exists "Projects: approved users can read own" on public.projects;
create policy "Projects: approved users can read own"
  on public.projects for select to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.approval_status = 'approved'
    )
  );

drop policy if exists "Projects: approved users can create own" on public.projects;
create policy "Projects: approved users can create own"
  on public.projects for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.approval_status = 'approved'
    )
  );

drop policy if exists "Projects: approved users can update own" on public.projects;
create policy "Projects: approved users can update own"
  on public.projects for update to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.approval_status = 'approved'
    )
  )
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.approval_status = 'approved'
    )
  );

drop policy if exists "Projects: approved users can delete own" on public.projects;
create policy "Projects: approved users can delete own"
  on public.projects for delete to authenticated
  using (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid())
        and p.approval_status = 'approved'
    )
  );

-- Important: after creating your own account, promote that account to admin
-- manually from Supabase SQL Editor using your exact account email:
-- update public.profiles
-- set role = 'admin', approval_status = 'approved'
-- where email = 'YOUR_LOGIN_EMAIL';
