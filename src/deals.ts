import { asUser } from "./db.js";

export interface DealRow {
  borrower_name: string;
  broker_name: string;
  amount: number;
  status: string;
}

/** The deals list: every deal the user can see. */
export async function listDeals(email: string): Promise<DealRow[]> {
  return asUser(email, async (db) => {
    const result = await db.query(
      `SELECT d.borrower_name, d.broker_name, d.amount, d.status
         FROM public.deals d
        ORDER BY d.created_at DESC`,
    );
    return result.rows.map((r) => ({ ...r, amount: Number(r.amount) }));
  });
}

export interface ForecastRow {
  status: string;
  deals: number;
  total: number;
  open_conditions: number;
}

/** The forecast dashboard: number and value of deals by status, and how
 *  many conditions are still open. */
export async function forecast(email: string): Promise<ForecastRow[]> {
  return asUser(email, async (db) => {
    // Totals can differ slightly from the deals list: the list rounds each
    // amount to the nearest dollar in format.ts and the forecast doesn't.
    const result = await db.query(
      `SELECT d.status,
              count(*) AS deals,
              sum(d.amount) AS total,
              count(c.id) FILTER (WHERE NOT c.is_met) AS open_conditions
         FROM public.deals d
         LEFT JOIN public.deal_conditions c ON c.deal_id = d.id
        GROUP BY d.status
        ORDER BY d.status`,
    );
    return result.rows.map((r) => ({
      status: r.status,
      deals: Number(r.deals),
      total: Number(r.total),
      open_conditions: Number(r.open_conditions),
    }));
  });
}

export interface StaleRow {
  borrower_name: string;
  status: string;
  last_activity: string;
}

/** The report date. Fixed so everyone gets the same result. */
export const AS_AT = "2026-12-15";

/** Stale deals: open deals with no activity in the 14 days before AS_AT. */
export async function staleDeals(email: string): Promise<StaleRow[]> {
  return asUser(email, async (db) => {
    // updated_at is set by a trigger on every change, so it is always filled in.
    const result = await db.query(
      `SELECT d.borrower_name, d.status, to_char(d.updated_at, 'YYYY-MM-DD') AS last_activity
         FROM public.deals d
        WHERE d.status IN ('new', 'assessing', 'approved')
          AND d.updated_at < $1::date - interval '14 days'
        ORDER BY d.updated_at`,
      [AS_AT],
    );
    return result.rows;
  });
}
