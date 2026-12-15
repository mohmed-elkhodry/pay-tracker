import { validatePaycheck, computePaycheck, monthlyTotals, lowPayFlags, sampleData, removePaycheck } from "./calc.js";

const STORAGE_KEY = "pay-tracker.paychecks.v1";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const monthName = (ym) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString("en-US", { month: "long", year: "numeric" });

const $ = (id) => document.getElementById(id);
const form = $("pay-form");

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save(paychecks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(paychecks));
}

let paychecks = load();

function cell(text, cls) {
  const td = document.createElement("td");
  td.textContent = text;
  if (cls) td.className = cls;
  return td;
}

// The button holds a reference to the record object itself (not a row index),
// so the right paycheck is removed even though the table is shown sorted.
function deleteCell(p) {
  const td = document.createElement("td");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "row-delete";
  btn.textContent = "Delete";
  btn.setAttribute("aria-label", `Delete paycheck from ${p.date}, net ${money.format(p.net)}`);
  btn.addEventListener("click", () => {
    if (!confirm(`Delete the paycheck from ${p.date} (net ${money.format(p.net)})? This cannot be undone.`)) return;
    paychecks = removePaycheck(paychecks, p);
    save(paychecks);
    render();
    // The clicked button is gone; keep keyboard focus in the list.
    $("list-title").focus();
  });
  td.append(btn);
  return td;
}

function render() {
  const sorted = [...paychecks].sort((a, b) => b.date.localeCompare(a.date));
  const flags = lowPayFlags(sorted);

  const totalNet = paychecks.reduce((s, p) => s + p.net, 0);
  $("stat-count").textContent = paychecks.length;
  $("stat-net").textContent = money.format(totalNet);
  $("stat-avg").textContent = money.format(paychecks.length ? totalNet / paychecks.length : 0);

  const payBody = $("pay-body");
  payBody.replaceChildren();
  if (sorted.length === 0) {
    const tr = document.createElement("tr");
    const td = cell("No paychecks yet. Add one above, or load sample data.", "empty");
    td.colSpan = 8;
    tr.append(td);
    payBody.append(tr);
  }
  sorted.forEach((p, i) => {
    const tr = document.createElement("tr");
    const status = document.createElement("td");
    if (flags.has(i)) {
      tr.className = "flagged";
      status.innerHTML = '<span class="badge warn">Lower than usual</span>';
    } else {
      status.innerHTML = '<span class="badge ok">OK</span>';
    }
    tr.append(
      cell(p.date),
      cell(p.hours, "num"),
      cell(money.format(p.rate), "num"),
      cell(money.format(p.gross), "num"),
      cell(money.format(p.deductions), "num"),
      cell(money.format(p.net), "num strong"),
      status,
      deleteCell(p),
    );
    payBody.append(tr);
  });

  const monthBody = $("month-body");
  monthBody.replaceChildren();
  const months = monthlyTotals(paychecks);
  if (months.length === 0) {
    const tr = document.createElement("tr");
    const td = cell("Monthly totals appear after your first paycheck.", "empty");
    td.colSpan = 5;
    tr.append(td);
    monthBody.append(tr);
  }
  for (const m of months) {
    const tr = document.createElement("tr");
    tr.append(
      cell(monthName(m.month)),
      cell(m.count, "num"),
      cell(money.format(m.gross), "num"),
      cell(money.format(m.deductions), "num"),
      cell(money.format(m.net), "num strong"),
    );
    monthBody.append(tr);
  }
}

function readForm() {
  const fd = new FormData(form);
  return {
    date: fd.get("date"),
    hours: fd.get("hours"),
    rate: fd.get("rate"),
    deductions: fd.get("deductions"),
  };
}

function updatePreview() {
  const input = readForm();
  const preview = $("preview");
  if (validatePaycheck(input).length === 0) {
    const p = computePaycheck(input);
    preview.textContent = `Gross ${money.format(p.gross)} − deductions ${money.format(p.deductions)} = net ${money.format(p.net)}`;
  } else {
    preview.textContent = "";
  }
}

form.addEventListener("input", updatePreview);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = readForm();
  const errors = validatePaycheck(input);
  const list = $("errors");
  list.replaceChildren(...errors.map((msg) => Object.assign(document.createElement("li"), { textContent: msg })));
  if (errors.length) return;
  paychecks.push(computePaycheck(input));
  save(paychecks);
  form.reset();
  form.elements.deductions.value = "0";
  updatePreview();
  render();
  form.elements.date.focus();
});

$("load-sample").addEventListener("click", () => {
  paychecks = sampleData();
  save(paychecks);
  render();
});

$("clear-all").addEventListener("click", () => {
  if (paychecks.length && confirm("Delete all paychecks from this browser?")) {
    paychecks = [];
    save(paychecks);
    render();
  }
});

render();
