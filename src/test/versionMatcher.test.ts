import test from "node:test";
import assert from "node:assert/strict";
import { findClosestVersion } from "../core/versionMatcher";

test("findClosestVersion returns the closest version within the allowed window", () => {
  const match = findClosestVersion(
    [
      { id: "old", created_at: "2026-04-18T09:00:00.000Z" },
      { id: "best", created_at: "2026-04-18T10:20:00.000Z" },
      { id: "new", created_at: "2026-04-18T14:00:00.000Z" }
    ],
    "2026-04-18T10:24:00.000Z",
    { maxDaysDifference: 7, preferPastVersionOnTie: true }
  );

  assert.ok(match);
  assert.equal(match.version.id, "best");
});

test("findClosestVersion prefers the past version when a tie occurs", () => {
  const match = findClosestVersion(
    [
      { id: "past", created_at: "2026-04-18T10:23:00.000Z" },
      { id: "future", created_at: "2026-04-18T10:25:00.000Z" }
    ],
    "2026-04-18T10:24:00.000Z",
    { maxDaysDifference: 7, preferPastVersionOnTie: true }
  );

  assert.ok(match);
  assert.equal(match.version.id, "past");
});

test("findClosestVersion returns undefined when no version is inside the configured range", () => {
  const match = findClosestVersion(
    [{ id: "far", created_at: "2026-05-01T10:24:00.000Z" }],
    "2026-04-18T10:24:00.000Z",
    { maxDaysDifference: 1, preferPastVersionOnTie: true }
  );

  assert.equal(match, undefined);
});
