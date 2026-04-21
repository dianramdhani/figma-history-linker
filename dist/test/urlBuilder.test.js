"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const urlBuilder_1 = require("../core/urlBuilder");
(0, node_test_1.default)("toShortCommitHash truncates to 7 characters", () => {
    strict_1.default.equal((0, urlBuilder_1.toShortCommitHash)("abcdef1234567890"), "abcdef1");
});
(0, node_test_1.default)("formatDateTime returns YYYY-MM-DD HH:mm", () => {
    strict_1.default.equal((0, urlBuilder_1.formatDateTime)("2026-04-18T10:24:00.000Z"), "2026-04-18 10:24 UTC");
});
//# sourceMappingURL=urlBuilder.test.js.map