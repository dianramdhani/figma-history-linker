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
exports.getExtensionConfig = getExtensionConfig;
const vscode = __importStar(require("vscode"));
const SECTION = "figmaHistoryLinker";
function sanitizeMappings(rawMappings) {
    if (!Array.isArray(rawMappings)) {
        return [];
    }
    return rawMappings
        .filter((item) => {
        if (!item || typeof item !== "object") {
            return false;
        }
        const candidate = item;
        return typeof candidate.filePattern === "string" && typeof candidate.figmaFileKey === "string";
    })
        .map((item) => ({
        filePattern: item.filePattern.trim(),
        figmaFileKey: item.figmaFileKey.trim()
    }))
        .filter((item) => item.filePattern.length > 0 && item.figmaFileKey.length > 0);
}
function getExtensionConfig() {
    const config = vscode.workspace.getConfiguration(SECTION);
    return {
        fileMappings: sanitizeMappings(config.get("fileMappings")),
        maxDaysDifference: Math.max(0, config.get("maxDaysDifference", 7)),
        preferPastVersionOnTie: config.get("preferPastVersionOnTie", true),
        openInBrowser: config.get("openInBrowser", true),
        enableDebugLogs: config.get("enableDebugLogs", false)
    };
}
//# sourceMappingURL=config.js.map