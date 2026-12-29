import { listDeals, forecast, staleDeals, AS_AT } from "./deals.js";
import { money, statusLabel } from "./format.js";
import { pool } from "./db.js";

const [command, email] = process.argv.slice(2);

async function main() {
  if (command === "deals" && email) {
    const rows = await listDeals(email);
    console.log(`Deals for ${email}\n`);
    for (const d of rows) {
      console.log(
        `${d.borrower_name.padEnd(24)} ${money(d.amount).padStart(12)}  ${statusLabel(d.status).padEnd(10)} ${d.broker_name}`,
      );
    }
    const total = rows.reduce((sum, d) => sum + d.amount, 0);
    console.log(`\n${rows.length} deals, total ${money(total)}`);
  } else if (command === "forecast" && email) {
    const rows = await forecast(email);
    console.log(`Forecast for ${email}\n`);
    console.log("Status     Deals         Total  Open conditions");
    for (const r of rows) {
      console.log(
        `${statusLabel(r.status).padEnd(10)} ${String(r.deals).padStart(5)}  ${money(r.total).padStart(12)}  ${String(r.open_conditions).padStart(15)}`,
      );
    }
    const deals = rows.reduce((sum, r) => sum + r.deals, 0);
    const total = rows.reduce((sum, r) => sum + r.total, 0);
    console.log(`\nAll        ${String(deals).padStart(5)}  ${money(total).padStart(12)}`);
  } else if (command === "stale" && email) {
    const rows = await staleDeals(email);
    console.log(`Stale deals for ${email}, as at ${AS_AT}\n`);
    for (const r of rows) {
      console.log(`${r.borrower_name.padEnd(24)} ${statusLabel(r.status).padEnd(10)} last activity ${r.last_activity ?? "none"}`);
    }
    console.log(`\n${rows.length} stale deals`);
  } else {
    console.log("Usage:\n  npm run deals -- <email>\n  npm run forecast -- <email>\n  npm run stale -- <email>");
    process.exitCode = 1;
  }
}

main()
  .catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
