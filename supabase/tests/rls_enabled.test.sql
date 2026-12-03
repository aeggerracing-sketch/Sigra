-- Holds every migration to CLAUDE.md's rule: each table gets row level security
-- before any page reads it. Run with `npx supabase test db`.
begin;
select plan(4);

select is_empty(
  'select * from private.tables_without_rls()',
  'every table in public has row level security enabled'
);

-- The check itself works: a table created without RLS is caught, then passes once enabled.
create table public.rls_probe (id int primary key);
select results_eq(
  'select * from private.tables_without_rls()',
  array['rls_probe'],
  'a public table without row level security is reported'
);
alter table public.rls_probe enable row level security;
select is_empty(
  'select * from private.tables_without_rls()',
  'the probe passes once row level security is on'
);

-- The private schema is not reachable by the API roles.
select ok(
  not has_schema_privilege('anon', 'private', 'usage')
    and not has_schema_privilege('authenticated', 'private', 'usage'),
  'anon and authenticated cannot use the private schema'
);

select * from finish();
rollback;
