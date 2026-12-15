# Board

One shared task list. The planner adds cards, the product owner approves them, the builder takes one at a time.

## Done
- **PT-1 Log a paycheck.** Pay date, hours, hourly rate, deductions; gross and net are calculated.
  - AC: gross = hours × rate, net = gross − deductions, both rounded to cents; invalid input shows an error.
- **PT-2 See monthly totals.** A table of gross, deductions and net pay per month.
- **PT-3 Low-pay alert.** Flag a paycheck whose net pay is more than 15% below the average of earlier ones.
- **PT-4 Sample data.** A button loads made-up paychecks for demos.
- **PT-5 Deploy to GitHub Pages.** Tests run on every push; `main` deploys automatically.

## In review
- **PT-6 Delete a paycheck.** (built, awaiting reviewer)
  - AC: each row has a Delete button with a confirmation; totals update right away.

## Ready (approved, for live demo)
- **PT-7 Export to CSV.**
  - AC: a button downloads all paychecks as `paychecks.csv` with a header row.

## Ideas (need planner and owner review)
- Monthly bar chart of net pay
- Overtime rate (1.5× after 40 hours a week)
- Year-to-date summary card
- add multi currency features
