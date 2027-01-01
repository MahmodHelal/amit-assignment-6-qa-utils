# qa-utils-broken

A small TypeScript utility library used by the checkout team of an online electronics store.
The rules it must follow are in [REQUIREMENTS.md](REQUIREMENTS.md).

```bash
npm install     # Node.js 20 or newer
npm test        # runs the tests once (Vitest)
npm run demo    # runs src/demo.ts with tsx
```

- `src/coupons.ts`: `applyCoupon` (R1)
- `src/bulk.ts`: `bulkDiscountPercent` (R2)
- `src/prices.ts`: `fetchPrice` and `getPriceLabel` (R3)
- `tests/`: the existing smoke tests

## Fix branch and evidence

The `fix/coupon-bulk-label` branch normalizes coupon input and reports unknown codes, includes quantity 10 in the five-percent bulk discount, and awaits the numeric price before formatting its label. The original requirements and starter tests are unchanged.

Validation on Node 24.22.3: 21 tests pass, including 13 new regression cases. Five separately seeded faults were detected and reverted with `git restore`; the restored full suite passed. The saved predictions and raw results are in `evidence/mutation-predictions.json` and `evidence/mutation-rerun.json`.

The VS Code screenshots show the fixed demo paused at `src/coupons.ts:16`, the lowercase input and normalized key, the resolved coupon fields, and the completed demo output. This debugger check was performed after the fixes; the earlier starter diagnosis used its real failing output and regression tests. See `DEBUG-NOTES.md`.

## AI use and review status

Codex authored the fixes, new tests and notes and operated the debugger under the user's direction. Verification used the supplied requirements, actual test runs, fault seeding and saved debugger evidence. This is AI-assisted self-review, not an independent human review. The PR still needs another person's real line comment and submitted review before it can be merged and handed in as complete.
