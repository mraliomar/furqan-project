create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text not null default '',
  role text not null default 'student'
    check (role in ('admin', 'staff', 'student')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_furqan_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function public.is_furqan_admin() from public;
grant execute on function public.is_furqan_admin() to authenticated;

drop policy if exists "Users can read their own profile or admins can read all"
  on public.profiles;
create policy "Users can read their own profile or admins can read all"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id or (select public.is_furqan_admin()));

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, phone) on public.profiles to authenticated;

drop policy if exists "Users can update their own basic profile"
  on public.profiles;
create policy "Users can update their own basic profile"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.create_furqan_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

revoke all on function public.create_furqan_profile() from public, anon, authenticated;

drop trigger if exists on_furqan_auth_user_created on auth.users;
create trigger on_furqan_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_furqan_profile();
