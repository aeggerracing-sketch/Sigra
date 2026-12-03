-- Phase 0 baseline. Builds no feature tables; those start in phase 2.
--
-- 1. A `private` schema for server-only helpers (canAccess() and the functions that
--    policies call). PostgREST exposes only the schemas listed in config.jsonc, and
--    this one is not among them; the API roles get no usage on it either.
-- 2. A check every later migration is held to: nothing in `public` can be read around
--    row level security. supabase/tests/rls_enabled.test.sql runs it.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- Lists relations in `public` that the Data API could read without row level security:
--   tables and partitioned tables with row level security off;
--   views without security_invoker (a view otherwise runs as its owner and skips the
--   policies of the tables under it);
--   materialized views and foreign tables (they cannot have policies) that anon or
--   authenticated can select from.
-- Security definer so the policy test can call it as any role; it reads catalog data only.
create or replace function private.unprotected_relations()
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
    and (
      (c.relkind in ('r', 'p') and not c.relrowsecurity)
      or (
        c.relkind = 'v'
        and not exists (
          select 1
          from pg_catalog.unnest(c.reloptions) as opt
          where pg_catalog.lower(opt) in ('security_invoker=true', 'security_invoker=on', 'security_invoker=1', 'security_invoker=yes')
        )
      )
      or (
        c.relkind in ('m', 'f')
        and (
          pg_catalog.has_table_privilege('anon', c.oid, 'select')
          or pg_catalog.has_table_privilege('authenticated', c.oid, 'select')
        )
      )
    )
  order by 1;
$$;

revoke all on function private.unprotected_relations() from public, anon, authenticated;
