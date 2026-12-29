-- Test helpers. Each test file runs inside its own transaction and rolls back.
CREATE SCHEMA IF NOT EXISTS test;

-- Sign in as a user for the rest of the current transaction.
CREATE OR REPLACE FUNCTION test.login(p_email text) RETURNS void
LANGUAGE plpgsql AS $$
DECLARE v_id uuid;
BEGIN
  SELECT id INTO v_id FROM public.app_users WHERE email = p_email;
  IF v_id IS NULL THEN RAISE EXCEPTION 'No such user: %', p_email; END IF;
  PERFORM set_config('request.jwt.claim.sub', v_id::text, true);
  PERFORM set_config('role', 'authenticated', true);
END $$;

-- Fail the test run with a message when a condition is not true.
CREATE OR REPLACE FUNCTION test.check(p_ok boolean, p_message text) RETURNS void
LANGUAGE plpgsql AS $$
BEGIN
  IF p_ok IS DISTINCT FROM true THEN RAISE EXCEPTION 'FAIL: %', p_message; END IF;
  RAISE NOTICE 'PASS: %', p_message;
END $$;

GRANT USAGE ON SCHEMA test TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA test TO authenticated;
