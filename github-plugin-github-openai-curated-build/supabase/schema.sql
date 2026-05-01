create extension if not exists "pgcrypto";

create type app_role as enum ('super_admin', 'admin', 'customer');
create type pm_status as enum ('up_to_date', 'due_soon', 'overdue', 'initial_pm_needed');
create type request_status as enum ('new', 'scheduled', 'in_progress', 'completed', 'cancelled');
create type invoice_status as enum ('draft', 'open', 'paid', 'void');
create type service_status as enum ('completed', 'scheduled', 'cancelled');

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  service_area text default 'Northern Virginia',
  status text default 'active',
  created_at timestamptz not null default now()
);

create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  unit_number text not null,
  vin text not null unique,
  make text,
  model text,
  year integer,
  plate text,
  mileage integer default 0,
  pm_status pm_status not null default 'initial_pm_needed',
  next_pm_type text check (next_pm_type in ('A', 'B', 'C', 'D')),
  next_due_date date,
  internal_notes text,
  created_at timestamptz not null default now()
);

create table public.service_logs (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  title text not null,
  pm_type text check (pm_type in ('A', 'B', 'C', 'D')),
  status service_status not null default 'completed',
  mileage integer,
  completed_at date,
  internal_notes text,
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  number text not null unique,
  amount numeric(12, 2) not null default 0,
  status invoice_status not null default 'open',
  issued_at date not null default current_date,
  pdf_path text,
  internal_notes text,
  created_at timestamptz not null default now()
);

create table public.service_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  title text not null,
  description text,
  priority text not null default 'normal',
  status request_status not null default 'new',
  requested_at timestamptz not null default now(),
  internal_notes text
);

create table public.fleet_account_inquiries (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  message text,
  created_at timestamptz not null default now()
);

create table public.user_access (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete cascade,
  role app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, customer_id, role)
);

create index vehicles_customer_id_idx on public.vehicles(customer_id);
create index service_logs_customer_vehicle_idx on public.service_logs(customer_id, vehicle_id);
create index invoices_customer_id_idx on public.invoices(customer_id);
create index service_requests_customer_id_idx on public.service_requests(customer_id);
create index user_access_user_id_idx on public.user_access(user_id);

create or replace function public.has_admin_access()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_access
    where user_id = auth.uid()
      and role in ('super_admin', 'admin')
  );
$$;

create or replace function public.can_access_customer(target_customer_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select public.has_admin_access()
    or exists (
      select 1
      from public.user_access
      where user_id = auth.uid()
        and customer_id = target_customer_id
        and role = 'customer'
    );
$$;

alter table public.customers enable row level security;
alter table public.vehicles enable row level security;
alter table public.service_logs enable row level security;
alter table public.invoices enable row level security;
alter table public.service_requests enable row level security;
alter table public.fleet_account_inquiries enable row level security;
alter table public.user_access enable row level security;

create policy "admins manage customers" on public.customers
  for all using (public.has_admin_access()) with check (public.has_admin_access());
create policy "customers read own customer" on public.customers
  for select using (public.can_access_customer(id));

create policy "vehicles scoped by customer" on public.vehicles
  for select using (public.can_access_customer(customer_id));
create policy "admins manage vehicles" on public.vehicles
  for all using (public.has_admin_access()) with check (public.has_admin_access());

create policy "service logs scoped by customer" on public.service_logs
  for select using (public.can_access_customer(customer_id));
create policy "admins manage service logs" on public.service_logs
  for all using (public.has_admin_access()) with check (public.has_admin_access());

create policy "invoices scoped by customer" on public.invoices
  for select using (public.can_access_customer(customer_id));
create policy "admins manage invoices" on public.invoices
  for all using (public.has_admin_access()) with check (public.has_admin_access());

create policy "service requests scoped by customer" on public.service_requests
  for select using (public.can_access_customer(customer_id));
create policy "customers create own service requests" on public.service_requests
  for insert with check (public.can_access_customer(customer_id));
create policy "admins manage service requests" on public.service_requests
  for all using (public.has_admin_access()) with check (public.has_admin_access());

create policy "public can create inquiries" on public.fleet_account_inquiries
  for insert with check (true);
create policy "admins manage inquiries" on public.fleet_account_inquiries
  for all using (public.has_admin_access()) with check (public.has_admin_access());

create policy "admins manage access" on public.user_access
  for all using (public.has_admin_access()) with check (public.has_admin_access());
create policy "users read own access" on public.user_access
  for select using (user_id = auth.uid());

insert into storage.buckets (id, name, public)
values ('invoice-pdfs', 'invoice-pdfs', false)
on conflict (id) do nothing;

create policy "admins manage invoice pdfs" on storage.objects
  for all
  using (bucket_id = 'invoice-pdfs' and public.has_admin_access())
  with check (bucket_id = 'invoice-pdfs' and public.has_admin_access());

create policy "customers read scoped invoice pdfs" on storage.objects
  for select
  using (
    bucket_id = 'invoice-pdfs'
    and exists (
      select 1
      from public.invoices
      where invoices.pdf_path = storage.objects.name
        and public.can_access_customer(invoices.customer_id)
    )
  );
