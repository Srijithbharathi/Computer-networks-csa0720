const crypto = require("node:crypto");

function featureEnabled(name, env = process.env) {
  return String(env[name] || "").toLowerCase() === "true";
}

function safeEqual(a, b) {
  const left = Buffer.from(a || "");
  const right = Buffer.from(b || "");
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function usd(value) {
  return Number(Number(value).toFixed(4));
}

function calculateRefund(estimatedCostUsd, requestedHours, startedAt, now = new Date()) {
  const cost = Number(estimatedCostUsd);
  const hours = Number(requestedHours);
  if (!Number.isFinite(cost) || cost < 0) throw new TypeError("estimatedCostUsd must be a non-negative number");
  if (!Number.isFinite(hours) || hours <= 0) throw new TypeError("requestedHours must be greater than zero");

  const elapsedHours = startedAt
    ? Math.max(0, (new Date(now).getTime() - new Date(startedAt).getTime()) / 3600000)
    : 0;
  const billableHours = Math.min(hours, elapsedHours);
  const used = usd((billableHours * cost) / hours);
  return usd(Math.max(0, cost - used));
}

function paymentMatches(amountPaise, expectedRupees, currency) {
  return currency === "INR" && Number.isSafeInteger(Number(amountPaise)) && Number(amountPaise) === Number(expectedRupees) * 100;
}

module.exports = { featureEnabled, safeEqual, calculateRefund, paymentMatches };
