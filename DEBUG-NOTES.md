# DEBUG-NOTES — Assignment 6

Status: verified local code/test work; **not a completed Assignment 6 submission**. AI authored the fixes and regression tests. The original REQUIREMENTS.md and starter tests were not edited. Node 24.22.3 was used.

## R1 — Coupon crash

- Symptom: the demo crashes for lowercase save10.
- Expected: applyCoupon(1000, 'save10') = 900; surrounding spaces also ignored. Unknown codes throw an Error explaining the expected codes and received input.
- Actual starter error: `TypeError: Cannot read properties of undefined (reading 'kind')`.
- First source frame: `src/coupons.ts:15:14` in applyCoupon, as recorded by the demo stack.
- Confirmation: new lowercase and surrounding-space tests fail at the coupon.kind access; the diagnostic-error assertion also fails because the TypeError lacks the expected context.
- Root cause: raw code is used as a case-sensitive lookup key; a missing result is dereferenced without a guard.
- Fix: trim and uppercase the lookup key; explicitly throw a contextual Error for an unknown key before reading kind. Preserve the received raw code in the error message.

## R2 — Exactly ten items receive no discount

- Expected: quantity 10 gives 5 percent under the inclusive 10–49 band.
- Actual: demo prints `Bulk discount for 10 items: 0 %`; no exception.
- Source: the starter second threshold in src/bulk.ts uses `quantity > 10`.
- Confirmation: the test.each row 10→5 fails with received 0; neighbouring 9 and 49 cases are separately checked.
- Root cause: exclusive lower comparison omits exactly 10.
- Fix: `quantity >= 10`, retaining the >=50 branch first and the below-one RangeError.

## R3 — Label prints a Promise

- Expected: await getPriceLabel('P-100') resolves to `EGP 1299`.
- Actual: demo prints `Price label for P-100: EGP [object Promise]`; no exception for this valid product.
- Source: src/prices.ts assigns fetchPrice(productId) without awaiting it.
- Confirmation: full-value asynchronous tests fail for both P-100 and P-200, while the starter prefix-only assertion misses the bug.
- Root cause: the Promise object is interpolated instead of its resolved numeric value.
- Fix: await fetchPrice before formatting. A rejection now propagates to the caller; a negative async test checks this too.

## Verification and remaining required evidence

- Untouched starter suite: 8 passing tests. Untouched demo: exit 1, exposing the three reports.
- Added regression file: 13 tests, seven initially failing against the starter. After the minimal fixes the full suite has **21 passing tests**.
- Five independent seeded faults are detected; all restored; final suite passes.
- Git baseline is on main. Tests/fixes are on fix/coupon-bulk-label; commit authorship identifies the AI assistant.
- **VS Code debugger observed:** the fixed demo was launched with Node 24.22.3 and tsx in the built-in JavaScript debugger. A breakpoint at `src/coupons.ts:16` paused after normalization and lookup. On the lowercase call the Variables panel showed `code = 'save10'`, `normalizedCode = 'SAVE10'`, `total = 1000`, and `coupon = {kind: 'percent', value: 10}`. The expanded object showed both fields. Continuing the same session printed `applyCoupon(1000, 'save10'): 900` and the demo ended. This is a real debugger check of the fixed code, not a claim that the earlier starter diagnosis used VS Code. See evidence/vscode-coupon-expanded.png, vscode-demo-completed.png and the timestamped accessibility excerpt.
- The original baseline has been pushed to the public repository https://github.com/MahmodHelal/amit-assignment-6-qa-utils. Git Credential Manager authenticated this push successfully. The fix branch is also pushed, and PR #1 is open: https://github.com/MahmodHelal/amit-assignment-6-qa-utils/pull/1. Review by another person and merge are still pending. No reviewer, approval or merged PR is invented.
- Another person's actual review and the subsequent merge remain prerequisites before this assignment can be submitted as complete.
