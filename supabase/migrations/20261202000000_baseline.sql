-- Phase 0 baseline. Builds no feature tables; those start in phase 2.
--
-- 1. A `private` schema for server-only helpers (canAccess() and the functions that
--    policies call). PostgREST exposes only the schemas listed in config.jsonc, and
--    this one is not among them; the API roles get no usage on it either.
-- 2. A check every later migration is held to: each table in `public` has row level
--    security switched on. supabase/tests/rls_enabled.test.sql runs it.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- Lists tables in `public` that do not have row level security enabled.
-- Security definer so the policy test can call it as any role; it reads catalog data only.
create or replace function private.tables_without_rls()
returns setof text
language sql
stable
security definer
set search_path = ''
as $$
  select c.relname::text
  from pg_catalog.pg_class c
  join pg_catalog.pg_namespace n on n.oid = c.relnamespace
  where n.nspname = 'public'
    and c.relkind in ('r', 'p')
    and not c.relrowsecurity
  order by 1;
$$;

revoke all on function private.tables_without_rls() from public, anon, authenticated;
