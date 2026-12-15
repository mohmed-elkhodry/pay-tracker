// Pure money math for the pay tracker. No DOM, no storage: easy to test.

export function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Returns a list of error messages; an empty list means the input is valid. */
export function validatePaycheck({ date, hours, rate, deductions }) {
  const errors = [];
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push("Enter a pay date.");
  const nums = { Hours: hours, "Hourly rate": rate, Deductions: deductions };
  for (const [label, value] of Object.entries(nums)) {
    if (value === "" || value === null || value === undefined || Number.isNaN(Number(value))) {
      errors.push(`${label} must be a number.`);
    } else if (Number(value) < 0) {
      errors.push(`${label} cannot be negative.`);
    }
  }
  if (errors.length === 0) {
    const gross = round2(Number(hours) * Number(rate));
    if (Number(deductions) > gross) errors.push("Deductions cannot be more than gross pay.");
  }
  return errors;
}

/** Builds a paycheck record with gross and net pay rounded to cents. */
export function computePaycheck({ date, hours, rate, deductions }) {
  const h = Number(hours);
  const r = Number(rate);
  const d = round2(Number(deductions));
  const gross = round2(h * r);
  return { date, hours: h, rate: r, deductions: d, gross, net: round2(gross - d) };
}

/** Totals per month (YYYY-MM), newest month first. */
export function monthlyTotals(paychecks) {
  const byMonth = new Map();
  for (const p of paychecks) {
    const month = p.date.slice(0, 7);
    const t = byMonth.get(month) ?? { month, count: 0, gross: 0, deductions: 0, net: 0 };
    t.count += 1;
    t.gross = round2(t.gross + p.gross);
    t.deductions = round2(t.deductions + p.deductions);
    t.net = round2(t.net + p.net);
    byMonth.set(month, t);
  }
  return [...byMonth.values()].sort((a, b) => b.month.localeCompare(a.month));
}

/**
 * Indexes (into the given array) of paychecks whose net pay is more than
 * `threshold` below the average net of all earlier paychecks.
 */
export function lowPayFlags(paychecks, threshold = 0.15) {
  const order = paychecks
    .map((p, i) => ({ p, i }))
    .sort((a, b) => a.p.date.localeCompare(b.p.date));
  const flagged = new Set();
  let sum = 0;
  order.forEach(({ p, i }, n) => {
    if (n > 0) {
      const avg = sum / n;
      if (p.net < avg * (1 - threshold)) flagged.add(i);
    }
    sum += p.net;
  });
  return flagged;
}

/** Made-up paychecks for demos. Never use real payroll data. */
export function sampleData() {
  return [
    { date: "2026-09-05", hours: 80, rate: 32.5, deductions: 520 },
    { date: "2026-09-19", hours: 80, rate: 32.5, deductions: 520 },
    { date: "2026-10-03", hours: 82, rate: 32.5, deductions: 535 },
    { date: "2026-10-17", hours: 80, rate: 32.5, deductions: 520 },
    { date: "2026-10-31", hours: 56, rate: 32.5, deductions: 410 },
    { date: "2026-11-14", hours: 80, rate: 34, deductions: 545 },
    { date: "2026-11-28", hours: 84, rate: 34, deductions: 570 },
  ].map(computePaycheck);
}

/**
 * Returns a new array without `target`, matched by object identity (not by
 * value or display position), so the exact record the user picked is removed
 * even when the list is shown sorted or holds look-alike paychecks.
 * The input array is not changed. If `target` is not found, a copy is returned.
 */
export function removePaycheck(paychecks, target) {
  const i = paychecks.indexOf(target);
  if (i === -1) return [...paychecks];
  return [...paychecks.slice(0, i), ...paychecks.slice(i + 1)];
}
