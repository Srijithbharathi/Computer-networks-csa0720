const test = require("node:test");
const assert = require("node:assert/strict");
const { featureEnabled, safeEqual, calculateRefund, paymentMatches } = require("../src/safety");

test("feature flags are opt-in and case-insensitive only for true", () => {
  assert.equal(featureEnabled("PAYMENTS", { PAYMENTS: "true" }), true);
  assert.equal(featureEnabled("PAYMENTS", { PAYMENTS: "TRUE" }), true);
  for (const value of [undefined, "", "false", "1", "yes", " true "]) {
    assert.equal(featureEnabled("PAYMENTS", { PAYMENTS: value }), false);
  }
});

test("safeEqual accepts equal strings and rejects mismatches", () => {
  assert.equal(safeEqual("signature", "signature"), true);
  assert.equal(safeEqual("signature", "different"), false);
  assert.equal(safeEqual("short", "longer"), false);
  assert.equal(safeEqual(undefined, ""), true);
});

test("refund is full when a job never started", () => {
  assert.equal(calculateRefund(2, 4, null), 2);
});

test("refund deducts elapsed usage and rounds to four decimals", () => {
  const start = new Date("2026-01-01T00:00:00.000Z");
  const now = new Date("2026-01-01T01:00:00.000Z");
  assert.equal(calculateRefund(2, 4, start, now), 1.5);
  assert.equal(calculateRefund(1, 3, new Date("2026-01-01T00:00:00Z"), new Date("2026-01-01T00:30:00Z")), 0.8333);
});

test("refund never exceeds the original charge after the requested duration", () => {
  const start = new Date("2026-01-01T00:00:00.000Z");
  const now = new Date("2026-01-02T00:00:00.000Z");
  assert.equal(calculateRefund(3.25, 2, start, now), 0);
});

test("refund rejects invalid billing inputs", () => {
  assert.throws(() => calculateRefund(-1, 2, null), /non-negative/);
  assert.throws(() => calculateRefund(1, 0, null), /greater than zero/);
});

test("payment credit requires the exact INR amount in paise", () => {
  assert.equal(paymentMatches(10000, 100, "INR"), true);
  assert.equal(paymentMatches(9999, 100, "INR"), false);
  assert.equal(paymentMatches(10000, 100, "USD"), false);
  assert.equal(paymentMatches("not-a-number", 100, "INR"), false);
});
