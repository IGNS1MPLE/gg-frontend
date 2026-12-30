export const methods = { cash: 'Cash', online: 'UPI / Online', bank: 'Bank Transfer', uber: 'Uber Payout' };

const paise = amount => Math.round(Number(amount || 0) * 100);

export function summarize(group, newBill, payments) {
  // The hawker balance already includes the full liability for pending dispatches.
  const pending = (group?.logs || []).reduce((sum, log) => sum + paise(log.outstanding_amount), 0);
  const previous = paise(group?.balance) - pending;
  const split = Object.fromEntries(Object.keys(methods).map(key => [key, paise(payments[key])]));
  const paid = Object.values(split).reduce((sum, value) => sum + value, 0);
  const bill = previous + paise(newBill);
  return { split, previous: previous / 100, bill: bill / 100, paid: paid / 100, due: (bill - paid) / 100 };
}
