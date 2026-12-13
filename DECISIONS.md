# Decision Log

Shared memory for people and agents. Add decisions the same day, newest first. If it isn't written here, agents don't know it.

| Date | Decision | Why | Decided by |
|---|---|---|---|
| 2026-12-14 | **Release v1** (PT-1 to PT-5) is live at https://mohmed-elkhodry.github.io/pay-tracker/. Tests and deploy passed; sample data checked on the live site | First release | Product owner approved; deployer shipped |
| 2026-12-14 | Deploy with a GitHub Actions workflow to GitHub Pages; a deployer agent owns releases | Repeatable, visible releases; the course's "check before a person sees it" runs as CI | Product owner |
| 2026-12-14 | Store data in the browser's localStorage only | North star says no data leaves the browser; no backend needed for GitHub Pages | Product owner |
| 2026-12-14 | Plain HTML, CSS and JavaScript with no build step | GitHub Pages serves static files; anyone on the team can read the code | Product owner |
| 2026-12-14 | Use Node's built-in test runner for money math | No dependencies to install; fast checks for the reviewer agent | Product owner |
| 2026-12-14 | Use sample data only in demos, never real payroll | Privacy | Product owner |
