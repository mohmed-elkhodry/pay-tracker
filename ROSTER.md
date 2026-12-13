# Team Roster

One owner per recurring job. People keep the judgment calls.

| Role | Member | Owns | Checked by | Agent file |
|---|---|---|---|---|
| Product owner | **Human (you)** | North star, priorities, approving merges and releases | — | — |
| Planner | Agent | Turning ideas into stories on `BOARD.md` with acceptance criteria | Product owner approves stories | `.claude/agents/planner.md` |
| Builder | Agent | Implementing one approved story at a time, with tests | Reviewer agent, then product owner | `.claude/agents/builder.md` |
| Reviewer / QA | Agent | Checking every change against `RUBRIC.md` and running tests | Product owner spot-checks | `.claude/agents/reviewer.md` |
| Deployer | Agent | Shipping approved changes to GitHub Pages and verifying the live site | Product owner approves each release | `.claude/agents/deployer.md` |

## Rules
- The builder never reviews its own work.
- Only a human approves a merge to `main` and a release.
- Every decision goes in `DECISIONS.md` on the same day.

## Trust ladder (gradual release)
| Stage | Builder | Deployer |
|---|---|---|
| **Sprint 1 (now)** | Human approves every change | Human approves every release |
| Sprint 2 | Small fixes merge on their own when tests and the rubric pass | Auto-deploys fixes; human approves feature releases |
| Sprint 3 | Picks the next story from the board unprompted | Auto-deploys when the reviewer passes; human is notified |

Move up a stage only after **5 consecutive clean results** at the current one. Record each promotion in `DECISIONS.md`.

**Kept with a human for now:** anything that changes what data is stored or where it goes.
