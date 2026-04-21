"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.findMatchingMapping = findMatchingMapping;
exports.resolveMapping = resolveMapping;
const minimatch_1 = require("minimatch");
const path = __importStar(require("node:path"));
function findMatchingMapping(relativePath, mappings) {
    const normalizedPath = relativePath.replace(/\\/g, "/");
    return mappings.find((entry) => (0, minimatch_1.minimatch)(normalizedPath, entry.filePattern, { dot: true }));
}
function resolveMapping(fileUri, workspaceFolders, mappings) {
    for (const workspaceFolder of workspaceFolders) {
        const normalizedWorkspacePath = path.resolve(workspaceFolder.uri.fsPath);
        const normalizedFilePath = path.resolve(fileUri.fsPath);
        if (normalizedFilePath === normalizedWorkspacePath || normalizedFilePath.startsWith(`${normalizedWorkspacePath}${path.sep}`)) {
            const relativePath = path.relative(normalizedWorkspacePath, normalizedFilePath).replace(/\\/g, "/");
            const mapping = findMatchingMapping(relativePath, mappings);
            if (mapping) {
                return {
                    workspaceFolder,
                    relativePath,
                    mapping
                };
            }
        }
    }
    return undefined;
}
//# sourceMappingURL=mappingResolver.js.map