-- Holds every migration to CLAUDE.md's rule: each table gets row level security
-- before any page reads it, and nothing in `public` reads around it.
-- Run with `npx supabase test db`.
begin;
select plan(7);

select is_empty(
  'select * from private.unprotected_relations()',
  'nothing in public can be read around row level security'
);

-- The check itself works, for tables ...
create table public.rls_probe (id int primary key);
select results_eq(
  'select * from private.unprotected_relations()',
  array['rls_probe'],
  'a public table without row level security is reported'
);
alter table public.rls_probe enable row level security;
select is_empty(
  'select * from private.unprotected_relations()',
  'the table passes once row level security is on'
);

-- ... for views, which run as their owner unless security_invoker is set ...
create view public.rls_probe_view as select id from public.rls_probe;
select results_eq(
  'select * from private.unprotected_relations()',
  array['rls_probe_view'],
  'a view without security_invoker is reported'
);
alter view public.rls_probe_view set (security_invoker = true);
select is_empty(
  'select * from private.unprotected_relations()',
  'the view passes once it runs as the caller'
);

-- ... and for materialized views the API roles can read.
create materialized view public.rls_probe_mv as select id from public.rls_probe;
grant select on public.rls_probe_mv to anon;
select results_eq(
  'select * from private.unprotected_relations()',
  array['rls_probe_mv'],
  'a materialized view readable by anon is reported'
);

-- The private schema is not reachable by the API roles.
select ok(
  not has_schema_privilege('anon', 'private', 'usage')
    and not has_schema_privilege('authenticated', 'private', 'usage'),
  'anon and authenticated cannot use the private schema'
);

select * from finish();
rollback;
