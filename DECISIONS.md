# Decision Log

Shared memory for people and agents. Add decisions the same day, newest first. If it isn't written here, agents don't know it.

| Date | Decision | Why | Decided by |
|---|---|---|---|
| 2026-12-15 | **Release PT-6** (Delete a paycheck) is live at https://mohmed-elkhodry.github.io/pay-tracker/. Commit bfc5b64; Actions run 49506863344 passed (test + deploy) | Reviewer PASS and product owner approval recorded above. Live check by curl: index, app.js, calc.js and styles.css match the commit byte for byte; Delete button code is served. Not yet checked in a browser (delete a row, confirm dialog, totals update) | Product owner approved; deployer shipped |
| 2026-12-15 | **PT-6 approved for release.** The two "Builder (proposed)" PT-6 rows below are not yet confirmed by this approval | Reviewer PASS; product owner approved in chat. No in-browser test yet; the reviewer's two low-severity accessibility notes are not fixed | Product owner |
| 2026-12-15 | **PT-6 review: PASS.** Story: PT-6 Delete a paycheck. Result: PASS. 1 ✅ 2 ✅ 3 ✅ 4 ✅ 5 ✅ 6 ✅ 7 ✅ 8 ✅. `npm test`: 11/11 pass. Issues (non-blocking, low): no visible focus on the Paychecks heading after delete (`site/styles.css:95`); no screen-reader announcement after delete (`site/app.js:42-48`) | Independent check against RUBRIC.md, from code only | Reviewer agent |
| 2026-12-15 | **PT-6 delete by record identity, no stored id.** Each Delete button holds a reference to its paycheck object; pure `removePaycheck(paychecks, target)` in `calc.js` removes that exact object (not a sorted display index, not a value match). Existing saved data needs no migration. A persistent `id` field was not added | Adding an `id` changes what data is stored, which ROSTER.md keeps with a human. Identity is stable within a page session because state is only replaced via re-render; look-alike paychecks are handled correctly. If the owner wants stored ids (e.g. for future edit/sync), that is a separate decision | Builder (proposed) |
| 2026-12-15 | **PT-6 delete UX.** `window.confirm` naming the date and net before deleting; button has an aria-label with date and net; after delete, focus moves to the Paychecks heading; table gains a visually hidden "Actions" column header | Confirmation is required by the AC; keyboard and screen-reader users keep their place after the row disappears | Builder (proposed) |
| 2026-12-14 | **Release v1** (PT-1 to PT-5) is live at https://mohmed-elkhodry.github.io/pay-tracker/. Tests and deploy passed; sample data checked on the live site | First release | Product owner approved; deployer shipped |
| 2026-12-14 | Deploy with a GitHub Actions workflow to GitHub Pages; a deployer agent owns releases | Repeatable, visible releases; the course's "check before a person sees it" runs as CI | Product owner |
| 2026-12-14 | Store data in the browser's localStorage only | North star says no data leaves the browser; no backend needed for GitHub Pages | Product owner |
| 2026-12-14 | Plain HTML, CSS and JavaScript with no build step | GitHub Pages serves static files; anyone on the team can read the code | Product owner |
| 2026-12-14 | Use Node's built-in test runner for money math | No dependencies to install; fast checks for the reviewer agent | Product owner |
| 2026-12-14 | Use sample data only in demos, never real payroll | Privacy | Product owner |
