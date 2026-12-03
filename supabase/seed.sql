-- Seed data for the local stack, applied by `npx supabase db reset` after migrations.
--
-- Phase 0 has no feature tables, so there is nothing to seed yet. Phase 2 adds two test
-- families (each a guardian with drivers) and one coach, which the policy tests and the
-- section 10 access review use. Seed data is fictional: never put real customer data here.

select 'seed: nothing to load in phase 0' as note;
