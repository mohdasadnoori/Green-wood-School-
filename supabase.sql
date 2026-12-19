-- Phase 1 minimum profiles table & RLS for Green Wood School, Budaun
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('director', 'principal', 'teacher', 'student')),
  phone text,
  email text,
  avatar_url text,
  account_status text not null default 'pending_approval'
    check (account_status in ('active', 'pending_approval', 'inactive', 'suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);
