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
exports.createShowHistoryCommand = createShowHistoryCommand;
const vscode = __importStar(require("vscode"));
const config_1 = require("../config");
const gitBlame_1 = require("../core/gitBlame");
const mappingResolver_1 = require("../core/mappingResolver");
const versionMatcher_1 = require("../core/versionMatcher");
const urlBuilder_1 = require("../core/urlBuilder");
const figmaApi_1 = require("../infra/figmaApi");
async function promptToSetToken() {
    const action = await vscode.window.showWarningMessage('Figma access token is not set. Run "Figma History Linker: Set Access Token".', "Set Access Token");
    if (action === "Set Access Token") {
        await vscode.commands.executeCommand("figmaHistoryLinker.setAccessToken");
    }
}
function createShowHistoryCommand(secretStore, logger) {
    return async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            void vscode.window.showErrorMessage("Open a file in the editor first.");
            return;
        }
        const workspaceFolders = vscode.workspace.workspaceFolders ?? [];
        if (workspaceFolders.length === 0) {
            void vscode.window.showErrorMessage("Open a workspace folder before using Figma History Linker.");
            return;
        }
        const config = (0, config_1.getExtensionConfig)();
        const resolved = (0, mappingResolver_1.resolveMapping)(editor.document.uri, workspaceFolders, config.fileMappings);
        if (!resolved) {
            void vscode.window.showErrorMessage("This file is not mapped to a Figma file. Update figmaHistoryLinker.fileMappings.");
            return;
        }
        const accessToken = await secretStore.getAccessToken();
        if (!accessToken) {
            await promptToSetToken();
            return;
        }
        logger.debug(`Resolving blame for ${resolved.relativePath} at line ${editor.selection.active.line + 1}`);
        let blameInfo;
        try {
            blameInfo = await (0, gitBlame_1.getGitBlameInfo)(editor.document, editor.selection.active.line);
            logger.debug(`Resolved commit ${blameInfo.commitHash} at ${blameInfo.authorTimestamp}`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            logger.error(`git blame failed: ${message}`);
            void vscode.window.showErrorMessage("Failed to read Git blame for the selected line. Check the output channel for details.");
            return;
        }
        const figmaApi = new figmaApi_1.FigmaApiClient(accessToken);
        let versions;
        try {
            versions = await figmaApi.getVersions(resolved.mapping.figmaFileKey);
            logger.debug(`Loaded ${versions.length} Figma versions for file ${resolved.mapping.figmaFileKey}`);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            logger.error(`Figma API failed: ${message}`);
            void vscode.window.showErrorMessage("Failed to load Figma version history. Check token, network, or API response.");
            return;
        }
        const match = (0, versionMatcher_1.findClosestVersion)(versions, blameInfo.authorTimestamp, {
            maxDaysDifference: config.maxDaysDifference,
            preferPastVersionOnTie: config.preferPastVersionOnTie
        });
        if (!match) {
            const formattedCommitDate = (0, urlBuilder_1.formatDateTime)(blameInfo.authorTimestamp);
            logger.info(`No Figma version matched ${resolved.relativePath} within ${config.maxDaysDifference} day(s)`);
            void vscode.window.showInformationMessage(`No Figma version was found within ${config.maxDaysDifference} days of commit ${formattedCommitDate}.`);
            return;
        }
        const historyUrl = figmaApi.buildHistoryUrl(resolved.mapping.figmaFileKey, match.version.id);
        logger.info(`Opening version ${match.version.id} for ${resolved.relativePath} from commit ${(0, urlBuilder_1.toShortCommitHash)(blameInfo.commitHash)}`);
        if (config.openInBrowser) {
            const opened = await vscode.env.openExternal(vscode.Uri.parse(historyUrl));
            if (!opened) {
                void vscode.window.showErrorMessage("Failed to open the Figma history URL in your browser.");
                return;
            }
        }
        void vscode.window.showInformationMessage(`Opening Figma version from ${(0, urlBuilder_1.formatDateTime)(match.version.created_at)} for commit ${(0, urlBuilder_1.toShortCommitHash)(blameInfo.commitHash)}`);
    };
}
//# sourceMappingURL=showHistory.js.map