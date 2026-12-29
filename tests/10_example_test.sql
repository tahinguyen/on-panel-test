-- Example test. It FAILS until Task 1 is done, because today every user
-- can see both Tenants' deals.
BEGIN;
SELECT test.login('sofia@harbourview.example');
SELECT test.check(
  (SELECT count(*) FROM public.deals) = 12,
  'Sofia (Harbourview Capital) sees exactly her Tenant''s 12 deals'
);
ROLLBACK;
