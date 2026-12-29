export function money(amount: number, symbol = "$"): string {
  return `${symbol}${amount.toLocaleString("en-AU", { maximumFractionDigits: 0 })}`;
}

export function statusLabel(status: string): string {
  switch (status) {
    case "new": return "New";
    case "assessing": return "Assessing";
    case "approved": return "Approved";
    case "settled": return "Settled";
    case "declined": return "Declined";
    default: return status;
  }
}
