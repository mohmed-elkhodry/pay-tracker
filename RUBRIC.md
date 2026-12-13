# Review Rubric

The reviewer agent checks every change against this list **before a person sees it**. A change passes only if every item is ✅.

| # | Check | How to verify |
|---|---|---|
| 1 | **Tests pass** | `npm test` exits 0 |
| 2 | **New logic has tests** | Every new function in `site/calc.js` has at least one test in `tests/` |
| 3 | **Matches the story** | Each acceptance criterion on the `BOARD.md` card is met |
| 4 | **Serves the north star** | Logging a paycheck still takes < 30 s; no new required fields without a reason |
| 5 | **No data leaves the browser** | No `fetch`, analytics or external scripts added to `site/` |
| 6 | **Money math is safe** | Amounts are rounded to cents; negative or empty input is rejected with a clear message |
| 7 | **Accessible** | Inputs have labels; it works with keyboard only |
| 8 | **Logged** | Any design choice is added to `DECISIONS.md` |

## Reviewer output format
```
Story: <id and title>
Result: PASS | FAIL
1 ✅  2 ✅  3 ❌ ...
Issues: <what failed and where (file:line)>
```

## Deployer release check
Before and after each deploy:
- [ ] Reviewer result is PASS for every change in the release
- [ ] A human approved the release
- [ ] The live URL loads, and adding a sample paycheck works
- [ ] Release noted in `DECISIONS.md`
