import { timingSafeEqual } from "node:crypto";

// Constant-time comparison for bearer-secret checks. A type or length
// mismatch fails without ever touching timingSafeEqual, which only compares
// equal-length buffers.
export function secretEqual(actual, expected) {
  if (typeof actual !== "string" || typeof expected !== "string") return false;
  const actualBytes = Buffer.from(actual, "utf8");
  const expectedBytes = Buffer.from(expected, "utf8");
  return (
    actualBytes.length === expectedBytes.length &&
    timingSafeEqual(actualBytes, expectedBytes)
  );
}