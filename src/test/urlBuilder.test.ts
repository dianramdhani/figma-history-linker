import test from "node:test";
import assert from "node:assert/strict";
import { formatDateTime, toShortCommitHash } from "../core/urlBuilder";

test("toShortCommitHash truncates to 7 characters", () => {
  assert.equal(toShortCommitHash("abcdef1234567890"), "abcdef1");
});

test("formatDateTime returns YYYY-MM-DD HH:mm", () => {
  assert.equal(formatDateTime("2026-04-18T10:24:00.000Z"), "2026-04-18 10:24 UTC");
});
