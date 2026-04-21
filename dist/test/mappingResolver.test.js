"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = __importDefault(require("node:test"));
const strict_1 = __importDefault(require("node:assert/strict"));
const mappingResolver_1 = require("../core/mappingResolver");
(0, node_test_1.default)("findMatchingMapping matches a workspace-relative glob pattern", () => {
    const result = (0, mappingResolver_1.findMatchingMapping)("src/components/Button.tsx", [
        { filePattern: "src/components/**/*.tsx", figmaFileKey: "abc123" }
    ]);
    strict_1.default.ok(result);
    strict_1.default.equal(result.figmaFileKey, "abc123");
});
(0, node_test_1.default)("findMatchingMapping returns undefined when no glob matches", () => {
    const result = (0, mappingResolver_1.findMatchingMapping)("src/pages/Home.tsx", [
        { filePattern: "src/components/**/*.tsx", figmaFileKey: "abc123" }
    ]);
    strict_1.default.equal(result, undefined);
});
//# sourceMappingURL=mappingResolver.test.js.map