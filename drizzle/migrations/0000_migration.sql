create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create policy "Users can read their own roles"
on public.user_roles
for select
to authenticated
using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

create table public.plae_submissions (
  id uuid primary key default gen_random_uuid(),
  answers jsonb not null default '{}'::jsonb,
  letter text not null default '',
  created_at timestamptz not null default now()
);

grant insert on public.plae_submissions to anon, authenticated;
grant select on public.plae_submissions to authenticated;
grant all on public.plae_submissions to service_role;

alter table public.plae_submissions enable row level security;

create policy "Anyone can share their plae"
on public.plae_submissions
for insert
to anon, authenticated
with check (true);

create policy "Only admins can read submissions"
on public.plae_submissions
for select
to authenticated
using (public.has_role(auth.uid(), 'admin'));