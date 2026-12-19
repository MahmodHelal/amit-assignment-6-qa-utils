# Actual seeded-fault log

All five mutations were applied separately, tested, and restored. Final full suite: 21 passing tests. No mutation remains in the source.

| ID | File | Mutation | Failing test | Result |
| --- | --- | --- | --- | --- |
| MF-01 | src/coupons.ts | code.trim().toUpperCase() → code.toUpperCase() | Surrounding spaces are ignored | Detected; exit 1 |
| MF-02 | src/coupons.ts | code.trim().toUpperCase() → code.trim() | A lowercase SAVE10 code | Detected; exit 1 |
| MF-03 | src/bulk.ts | quantity >= 10 → quantity > 10 | A quantity of 10 receives | Detected; exit 1 |
| MF-04 | src/prices.ts | await fetchPrice(productId) → fetchPrice(productId) | The P-100 label resolves | Detected; exit 1 |
| MF-05 | src/coupons.ts | Math.max(0, total - coupon.value) → total - coupon.value | WELCOME50 is clamped | Detected; exit 1 |
