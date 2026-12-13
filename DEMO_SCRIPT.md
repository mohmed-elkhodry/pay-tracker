# Demo script (15 minutes)

**Goal:** show a product being built and shipped by one human plus four agents, using the course's four principles.

## Before the demo
- [ ] The live site is up on GitHub Pages; open it in a tab.
- [ ] Open Claude Code in this folder.
- [ ] `PT-6 Delete a paycheck` is in **Ready** on `BOARD.md`.
- [ ] Rehearse once and keep a screen recording as a backup.

## 1. The team (2 min)
Open `ROSTER.md`. "One human, four agents. Each has one job, and the builder never reviews its own work. Only I approve merges and releases."

## 2. The north star (1 min)
Open `NORTH_STAR.md`. "Every agent reads this before working. It's measurable: log a paycheck in under 30 seconds."

## 3. The live product (2 min)
Open the live site. Click **Load sample data** and point out the monthly totals and the **Lower than usual** flag on Oct 31.

## 4. Build a feature live (6 min)
In Claude Code, say in turn:
1. "Use the **builder** agent to build PT-6 from BOARD.md."
2. "Use the **reviewer** agent to check the change against RUBRIC.md."
   If the reviewer returns FAIL, that's a good moment: "this is the check before a person sees it."
3. You read the summary and approve.
4. "Use the **deployer** agent to release PT-6." The deployer shows a release summary and waits for your "yes", then pushes. Show the **Actions** tab running tests and then deploying.

## 5. Shared memory (2 min)
Open `DECISIONS.md`. "If it isn't written here, agents don't know it. A brand-new agent can pick this up tomorrow without being told."

## 6. The ask (2 min)
- What was built, how long it took, the reviewer pass rate.
- The trust ladder in `ROSTER.md`: what we'd automate next sprint.
- Proposal: a two-week pilot of this setup on a real team project, with 3–5 people and one agent.
