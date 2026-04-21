import * as vscode from "vscode";
import { getExtensionConfig } from "../config";
import { resolveMapping } from "../core/mappingResolver";
import { FigmaApiClient } from "../infra/figmaApi";
import { Logger } from "../infra/logger";

export function createOpenLatestCommand(logger: Logger): () => Promise<void> {
  return async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      void vscode.window.showErrorMessage("Open a file in the editor first.");
      return;
    }

    const workspaceFolders = vscode.workspace.workspaceFolders ?? [];
    const config = getExtensionConfig();
    const resolved = resolveMapping(editor.document.uri, workspaceFolders, config.fileMappings);

    if (!resolved) {
      void vscode.window.showErrorMessage("This file is not mapped to a Figma file. Update figmaHistoryLinker.fileMappings.");
      return;
    }

    const client = new FigmaApiClient("");
    const url = client.buildLatestUrl(resolved.mapping.figmaFileKey);
    logger.info(`Opening latest Figma file for ${resolved.relativePath}`);

    const opened = await vscode.env.openExternal(vscode.Uri.parse(url));
    if (!opened) {
      void vscode.window.showErrorMessage("Failed to open the Figma file in your browser.");
    }
  };
}
