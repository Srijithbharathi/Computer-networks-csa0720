# AI Compute Cloud — Rebuild v2

This folder contains an isolated, static product preview for the AI Compute Cloud rebuild.

## Safety boundaries
- Demo-only UI. GPU sessions are local browser records, not real provider jobs.
- No API calls to RunPod or any GPU provider.
- No Razorpay checkout, payment verification, wallet top-ups, or live billing.
- No database connection, migrations, seeds, or data writes.
- Sample prices and wallet balance are illustrative and not offers or real account balances.

## Preview
Open `index.html` in a browser, or deploy only this `v2/` directory to a static hosting provider after reviewing its current pricing and deployment settings.

## Next engineering stages
1. Verify and back up the existing PostgreSQL data before any recovery or migration.
2. Define a versioned database migration plan without destructive schema changes.
3. Add authenticated API endpoints and server-side workload records.
4. Integrate a GPU provider behind explicit quotas, budget limits, and user confirmation.
5. Re-enable payment processing only after test-mode end-to-end verification and explicit approval.

Do not point this preview at the legacy production database.
