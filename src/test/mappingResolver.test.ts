import test from "node:test";
import assert from "node:assert/strict";
import { findMatchingMapping } from "../core/mappingResolver";

test("findMatchingMapping matches a workspace-relative glob pattern", () => {
  const result = findMatchingMapping("src/components/Button.tsx", [
    { filePattern: "src/components/**/*.tsx", figmaFileKey: "abc123" }
  ]);

  assert.ok(result);
  assert.equal(result.figmaFileKey, "abc123");
});

test("findMatchingMapping returns undefined when no glob matches", () => {
  const result = findMatchingMapping("src/pages/Home.tsx", [
    { filePattern: "src/components/**/*.tsx", figmaFileKey: "abc123" }
  ]);

  assert.equal(result, undefined);
});
