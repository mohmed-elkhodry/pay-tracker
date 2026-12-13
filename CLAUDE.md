# Pay Tracker: project rules for every agent

This project is built by a human-agent team. Read these before every task:
1. `NORTH_STAR.md`: what we are aiming for
2. `ROSTER.md`: who owns what, and your current trust level
3. `BOARD.md`: the only task list
4. `DECISIONS.md`: what has already been decided
5. `RUBRIC.md`: what "done" means

## Layout
- `site/`: the app that gets published (`index.html`, `styles.css`, `app.js` for the UI, `calc.js` for the pure money math)
- `tests/`: tests for `calc.js`, run with `npm test`
- `.github/workflows/deploy.yml`: runs tests, then publishes `site/` to GitHub Pages
- `.claude/agents/`: planner, builder, reviewer, deployer

## Working rules
- Work in public: write decisions to `DECISIONS.md` and status to `BOARD.md`, not just in chat.
- Keep money math in `site/calc.js` as pure functions with tests. Keep the UI in `app.js`.
- No backend, no external scripts, no analytics. Data stays in localStorage.
- Stay in your role. If a task belongs to another role, say so and stop.
- When in doubt about a judgment call, ask the product owner.
