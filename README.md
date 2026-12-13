# Pay Tracker: built by a human-agent team

A small web app for logging paychecks and seeing monthly net pay. All data stays in your browser.

It's also a working demo of the four principles from Claude Academy's *Building effective human-agent teams*:

| Principle | Where it lives |
|---|---|
| A written north star | [`NORTH_STAR.md`](NORTH_STAR.md) |
| Clear roles | [`ROSTER.md`](ROSTER.md) and [`.claude/agents/`](.claude/agents/) (planner, builder, reviewer, deployer) |
| The right information access | [`CLAUDE.md`](CLAUDE.md), [`DECISIONS.md`](DECISIONS.md), [`BOARD.md`](BOARD.md): shared memory in the repo, not private chats |
| Gradual release | [`RUBRIC.md`](RUBRIC.md), automated tests, and the trust ladder in `ROSTER.md` |

## Run locally
```
npm test     # run the money-math tests
npm start    # open http://localhost:5173
```

## Deploy
Every push to `main` runs the tests and then publishes `site/` to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The **deployer** agent owns releases and asks the product owner before each push.

## The team loop
```
Idea → planner writes the story → owner approves → builder codes it
→ reviewer checks the rubric and tests → owner approves → deployer ships and verifies live
```

See [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md) to present it.
