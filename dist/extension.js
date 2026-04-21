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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const openLatest_1 = require("./commands/openLatest");
const setAccessToken_1 = require("./commands/setAccessToken");
const showHistory_1 = require("./commands/showHistory");
const config_1 = require("./config");
const logger_1 = require("./infra/logger");
const secrets_1 = require("./infra/secrets");
function activate(context) {
    const logger = new logger_1.Logger((0, config_1.getExtensionConfig)().enableDebugLogs);
    const secretStore = new secrets_1.SecretStore(context.secrets);
    context.subscriptions.push(logger.outputChannel, vscode.commands.registerCommand("figmaHistoryLinker.setAccessToken", (0, setAccessToken_1.createSetAccessTokenCommand)(secretStore)), vscode.commands.registerCommand("figmaHistoryLinker.showHistory", (0, showHistory_1.createShowHistoryCommand)(secretStore, logger)), vscode.commands.registerCommand("figmaHistoryLinker.openLatestFigmaFile", (0, openLatest_1.createOpenLatestCommand)(logger)));
    logger.info("Figma History Linker activated");
}
function deactivate() { }
//# sourceMappingURL=extension.js.map