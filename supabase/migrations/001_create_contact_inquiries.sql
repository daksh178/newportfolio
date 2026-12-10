-- Run this query in the Supabase SQL Editor to create the contact_inquiries table.

create extension if not exists pgcrypto;

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (
    char_length(trim(email)) <= 254
    and trim(email) ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
  ),
  subject text not null check (char_length(trim(subject)) between 3 and 200),
  message text not null check (char_length(trim(message)) between 20 and 5000),
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  source text not null default 'portfolio-contact',
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_created_at
  on public.contact_inquiries (created_at desc);

-- Lock down table access so anonymous users cannot read or alter submitted inquiries.
-- The contact-inquiry Edge Function writes rows using SUPABASE_SERVICE_ROLE_KEY.
alter table public.contact_inquiries enable row level security;

revoke all on table public.contact_inquiries from anon, authenticated;
grant insert, select, update, delete on table public.contact_inquiries to service_role;
