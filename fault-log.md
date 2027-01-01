# Seeded faults: predicted and observed

The five predictions were saved in evidence/mutation-predictions.json before this fresh set of runs. Each fault was applied alone, then reverted with git restore --source=HEAD on that source file. Byte comparisons confirmed restoration. The final full suite passed all 21 tests. AI proposed and ran these checks; no human review is claimed.

| ID | File and seeded change | Predicted failing test | Actual failing test(s) | Result |
| --- | --- | --- | --- | --- |
| MF-01 | `src/coupons.ts`: `code.trim().toUpperCase()` to `code.toUpperCase()` | Surrounding spaces are ignored | R1 coupon input regression > Surrounding spaces are ignored when looking up a coupon | Killed; exit 1 |
| MF-02 | `src/coupons.ts`: `code.trim().toUpperCase()` to `code.trim()` | A lowercase SAVE10 code | R1 coupon input regression > A lowercase SAVE10 code discounts the total by ten percent | Killed; exit 1 |
| MF-03 | `src/bulk.ts`: `quantity >= 10` to `quantity > 10` | A quantity of 10 receives | R2 bulk discount boundary regression > A quantity of 10 receives a bulk discount of 5 percent | Killed; exit 1 |
| MF-04 | `src/prices.ts`: `await fetchPrice(productId)` to `fetchPrice(productId)` | The P-100 label resolves | R3 asynchronous label regression > The P-100 label resolves to the numeric price instead of a Promise string<br>R3 asynchronous label regression > The P-200 label uses that product price rather than a hardcoded amount<br>R3 asynchronous label regression > An unknown product rejects the asynchronous label request | Killed; exit 1 |
| MF-05 | `src/coupons.ts`: `Math.max(0, total - coupon.value)` to `total - coupon.value` | WELCOME50 is clamped | R1 coupon input regression > WELCOME50 is clamped to zero when the total is below fifty | Killed; exit 1 |

Mutation score: **5/5 (100%)**. No seeded fault remains. Full commands, times, raw output and each restoration command are in evidence/mutation-rerun.json.
