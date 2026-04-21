import test from "node:test";
import assert from "node:assert/strict";
import { parseLinePorcelain } from "../core/gitBlameParser";

test("parseLinePorcelain extracts commit hash, timestamp, and summary", () => {
  const result = parseLinePorcelain(`abc123def456 7 7 1
author Example User
author-mail <user@example.com>
author-time 1776767040
author-tz +0700
committer Example User
committer-mail <user@example.com>
committer-time 1776767040
committer-tz +0700
summary Add button spacing fix
filename src/components/Button.tsx
\tconst x = 1;
`);

  assert.equal(result.commitHash, "abc123def456");
  assert.equal(result.authorTimestamp, "2026-04-21T10:24:00.000Z");
  assert.equal(result.summary, "Add button spacing fix");
});

test("parseLinePorcelain throws when author-time is missing", () => {
  assert.throws(
    () =>
      parseLinePorcelain(`abc123def456 7 7 1
summary Missing author time
filename src/components/Button.tsx
\tconst x = 1;
`),
    /author timestamp/
  );
});
