import { test } from "node:test";
import assert from "node:assert/strict";
import {
  round2,
  validatePaycheck,
  computePaycheck,
  monthlyTotals,
  lowPayFlags,
  sampleData,
  removePaycheck,
} from "../site/calc.js";

test("round2 rounds to cents", () => {
  assert.equal(round2(1.005), 1.01);
  assert.equal(round2(0.1 + 0.2), 0.3);
});

test("computePaycheck calculates gross and net", () => {
  const p = computePaycheck({ date: "2026-12-01", hours: "80", rate: "32.5", deductions: "520" });
  assert.equal(p.gross, 2600);
  assert.equal(p.net, 2080);
});

test("validatePaycheck accepts valid input", () => {
  assert.deepEqual(validatePaycheck({ date: "2026-12-01", hours: 80, rate: 30, deductions: 100 }), []);
});

test("validatePaycheck rejects empty, negative and impossible input", () => {
  assert.ok(validatePaycheck({ date: "", hours: 1, rate: 1, deductions: 0 }).length > 0);
  assert.ok(validatePaycheck({ date: "2026-12-01", hours: "", rate: 1, deductions: 0 }).length > 0);
  assert.ok(validatePaycheck({ date: "2026-12-01", hours: -1, rate: 1, deductions: 0 }).length > 0);
  assert.ok(validatePaycheck({ date: "2026-12-01", hours: 1, rate: 10, deductions: 50 }).length > 0);
});

test("monthlyTotals groups by month, newest first", () => {
  const totals = monthlyTotals([
    computePaycheck({ date: "2026-10-03", hours: 10, rate: 10, deductions: 10 }),
    computePaycheck({ date: "2026-11-03", hours: 10, rate: 10, deductions: 0 }),
    computePaycheck({ date: "2026-10-17", hours: 10, rate: 10, deductions: 20 }),
  ]);
  assert.equal(totals.length, 2);
  assert.equal(totals[0].month, "2026-11");
  assert.deepEqual(totals[1], { month: "2026-10", count: 2, gross: 200, deductions: 30, net: 170 });
});

test("lowPayFlags flags a paycheck more than 15% below the earlier average", () => {
  const data = sampleData();
  const flagged = lowPayFlags(data);
  const idx = data.findIndex((p) => p.date === "2026-10-31");
  assert.ok(flagged.has(idx));
  assert.equal(flagged.size, 1);
});

test("lowPayFlags never flags the first paycheck", () => {
  assert.equal(lowPayFlags([computePaycheck({ date: "2026-01-01", hours: 1, rate: 1, deductions: 0 })]).size, 0);
});

test("removePaycheck removes the exact record by identity and does not mutate input", () => {
  const data = sampleData();
  const target = data[4];
  const result = removePaycheck(data, target);
  assert.equal(result.length, data.length - 1);
  assert.ok(!result.includes(target));
  assert.equal(data.length, 7);
  assert.ok(data.includes(target));
});

test("removePaycheck removes only one of two identical-looking paychecks", () => {
  const a = computePaycheck({ date: "2026-12-01", hours: 80, rate: 30, deductions: 100 });
  const b = computePaycheck({ date: "2026-12-01", hours: 80, rate: 30, deductions: 100 });
  const result = removePaycheck([a, b], b);
  assert.equal(result.length, 1);
  assert.equal(result[0], a);
});

test("removePaycheck returns an unchanged copy when the target is missing", () => {
  const data = sampleData();
  const other = computePaycheck({ date: "2026-12-01", hours: 1, rate: 1, deductions: 0 });
  const result = removePaycheck(data, other);
  assert.deepEqual(result, data);
  assert.notEqual(result, data);
});

test("removing a paycheck updates monthly totals and low-pay flags", () => {
  const data = sampleData();
  const low = data.find((p) => p.date === "2026-10-31");
  const after = removePaycheck(data, low);
  const oct = monthlyTotals(after).find((m) => m.month === "2026-10");
  assert.equal(oct.count, 2);
  assert.equal(lowPayFlags(after).size, 0);
});
