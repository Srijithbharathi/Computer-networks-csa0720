# AI Compute Cloud

AI Compute Cloud is a GPU-compute marketplace project. The repository currently contains a legacy Express/Prisma application and an isolated v2 dashboard preview.

## Current safe state

- The new dashboard preview is available under `public/v2/` and is served at `/v2/` by the existing Express static-file middleware.
- The preview uses sample metrics and GPU prices. Its launch action is local-only.
- It does not call RunPod, create GPU resources, invoke Razorpay, or connect to the database.
- The original `main` branch is unchanged; rebuild work is isolated on `rebuild-v2`.

## Cost and data protection

Real GPU provisioning and Razorpay order/verification endpoints are **disabled by default**. They require explicit environment opt-ins:

```env
ENABLE_REAL_GPU_PROVISIONING=false
ENABLE_RAZORPAY_PAYMENTS=false
```

Set either value to the exact string `true` only after reviewing provider billing, limits, payment onboarding and end-to-end tests. A configured API key alone does not enable those actions.

The application no longer runs the GPU catalogue seed script automatically at startup. This avoids silently overwriting existing catalogue prices on every restart. For a new database, catalogue seeding is a separate, deliberate operation:

```bash
npm run seed
```

Do not run `prisma db push`, migrations, seeds or destructive SQL against the existing production database until a verified backup exists and schema compatibility has been reviewed.

## Run locally

1. Install dependencies with `npm install`.
2. Configure a safe local `.env` using `.env.example`.
3. Generate the Prisma client with `npx prisma generate`.
4. Start the server with `npm start`.

The server's health endpoint is `/api/health`. The v2 static preview is `/v2/`. The API health check currently requires a reachable PostgreSQL database; the static preview itself does not need database access.

## Automated checks

Run `npm test` for the built-in Node.js test suite, or `npm run check` for JavaScript syntax checks plus the test suite. The current tests cover feature-flag defaults, constant-time signature comparison behavior, and job-refund arithmetic. They do **not** yet replace database-backed integration tests for payment webhooks, concurrent wallet updates, provider provisioning, or job-stop recovery.

## Next stages

1. Verify the state of the existing PostgreSQL service and volume without modifying either.
2. Obtain and verify a database backup before any recovery or migration.
3. Add automated tests for auth, wallet ledger idempotency, payment verification, GPU provisioning gates and stop/refund behavior.
4. Improve transactional correctness and security controls in the legacy API.
5. Integrate real GPU and payment providers only after budget guards, test coverage and explicit opt-in are in place.
6. Deploy only when hosting costs and database safety are understood.
