create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.apps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  description text,
  icon_url text,
  app_url text,
  github_repo_url text,
  github_branch text,
  vercel_project_id text,
  source_type text not null default 'manual_url',
  deployment_status text not null default 'draft',
  privacy_status text not null default 'private',
  category text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.deployments (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  vercel_deployment_id text,
  status text not null,
  deployment_url text,
  commit_sha text,
  logs text,
  created_at timestamptz not null default now()
);

create table if not exists public.app_specs (
  id uuid primary key default gen_random_uuid(),
  app_id uuid references public.apps(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  prompt text not null,
  generated_requirements jsonb not null,
  generated_stack jsonb,
  generated_files jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.environment_variables (
  id uuid primary key default gen_random_uuid(),
  app_id uuid not null references public.apps(id) on delete cascade,
  key text not null,
  encrypted_value text not null,
  environment text not null default 'production',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.apps enable row level security;
alter table public.deployments enable row level security;
alter table public.app_specs enable row level security;
alter table public.environment_variables enable row level security;

create policy "profiles_owner" on public.profiles
for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "apps_owner" on public.apps
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "deployments_owner" on public.deployments
for all using (
  exists (
    select 1 from public.apps
    where apps.id = deployments.app_id and apps.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.apps
    where apps.id = deployments.app_id and apps.user_id = auth.uid()
  )
);

create policy "specs_owner" on public.app_specs
for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "env_owner" on public.environment_variables
for all using (
  exists (
    select 1 from public.apps
    where apps.id = environment_variables.app_id and apps.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.apps
    where apps.id = environment_variables.app_id and apps.user_id = auth.uid()
  )
);
