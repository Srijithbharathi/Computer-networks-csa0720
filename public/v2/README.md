# AI Compute Cloud — v2 preview

This is an isolated static dashboard preview served by the existing Express static-file middleware at:

- `/v2/` when the existing server is running
- `/v2/index.html` as the direct page path

## Safety
- The dashboard uses hard-coded sample metrics, GPU prices and jobs.
- The launch button only displays a local preview message.
- It does not call RunPod, create a provider pod, or use GPU credits.
- It does not load Razorpay or collect payments.
- It does not authenticate users or connect to PostgreSQL.
- It does not read, write, seed, migrate or delete database records.
- The original application files and `main` branch are unchanged.

## Files
- `index.html`: dashboard structure
- `styles.css`: responsive styling
- `app.js`: local-only demo interactions

## Before any production use
Review accessibility and browser behavior, then separately design API authentication, database migrations/backups, provider quotas and budget enforcement, and payment verification. Do not connect this preview to the legacy production database or enable paid services without explicit approval.
