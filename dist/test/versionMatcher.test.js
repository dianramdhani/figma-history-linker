"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const versionMatcher_1 = require("../core/versionMatcher");
(0, node_test_1.default)("findClosestVersion returns the closest version within the allowed window", () => {
    const match = (0, versionMatcher_1.findClosestVersion)([
        { id: "old", created_at: "2026-04-18T09:00:00.000Z" },
        { id: "best", created_at: "2026-04-18T10:20:00.000Z" },
        { id: "new", created_at: "2026-04-18T14:00:00.000Z" }
    ], "2026-04-18T10:24:00.000Z", { maxDaysDifference: 7, preferPastVersionOnTie: true });
    strict_1.default.ok(match);
    strict_1.default.equal(match.version.id, "best");
});
(0, node_test_1.default)("findClosestVersion prefers the past version when a tie occurs", () => {
    const match = (0, versionMatcher_1.findClosestVersion)([
        { id: "past", created_at: "2026-04-18T10:23:00.000Z" },
        { id: "future", created_at: "2026-04-18T10:25:00.000Z" }
    ], "2026-04-18T10:24:00.000Z", { maxDaysDifference: 7, preferPastVersionOnTie: true });
    strict_1.default.ok(match);
    strict_1.default.equal(match.version.id, "past");
});
(0, node_test_1.default)("findClosestVersion returns undefined when no version is inside the configured range", () => {
    const match = (0, versionMatcher_1.findClosestVersion)([{ id: "far", created_at: "2026-05-01T10:24:00.000Z" }], "2026-04-18T10:24:00.000Z", { maxDaysDifference: 1, preferPastVersionOnTie: true });
    strict_1.default.equal(match, undefined);
});
//# sourceMappingURL=versionMatcher.test.js.map