import pg from "pg";

export const pool = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:54331/onpanel",
});

/**
 * Runs `work` as the signed-in user with this email, the way Supabase does:
 * role "authenticated", and auth.uid() returning the user's id.
 * Everything inside runs in one transaction.
 */
export async function asUser<T>(
  email: string,
  work: (db: pg.PoolClient) => Promise<T>,
): Promise<T> {
  const db = await pool.connect();
  try {
    const user = await db.query<{ id: string }>(
      "SELECT id FROM public.app_users WHERE email = $1",
      [email],
    );
    if (user.rowCount === 0) throw new Error(`No user with email ${email}`);

    await db.query("BEGIN");
    await db.query(
      "SELECT set_config('request.jwt.claim.sub', $1, true), set_config('role', 'authenticated', true)",
      [user.rows[0].id],
    );
    const result = await work(db);
    await db.query("COMMIT");
    return result;
  } catch (error) {
    await db.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    db.release();
  }
}
