"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const gitBlameParser_1 = require("../core/gitBlameParser");
(0, node_test_1.default)("parseLinePorcelain extracts commit hash, timestamp, and summary", () => {
    const result = (0, gitBlameParser_1.parseLinePorcelain)(`abc123def456 7 7 1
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
    strict_1.default.equal(result.commitHash, "abc123def456");
    strict_1.default.equal(result.authorTimestamp, "2026-04-21T10:24:00.000Z");
    strict_1.default.equal(result.summary, "Add button spacing fix");
});
(0, node_test_1.default)("parseLinePorcelain throws when author-time is missing", () => {
    strict_1.default.throws(() => (0, gitBlameParser_1.parseLinePorcelain)(`abc123def456 7 7 1
summary Missing author time
filename src/components/Button.tsx
\tconst x = 1;
`), /author timestamp/);
});
//# sourceMappingURL=gitBlame.test.js.map