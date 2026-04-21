import type * as vscode from "vscode";
import { minimatch } from "minimatch";
import * as path from "node:path";
import type { FileMapping } from "../types";

export type ResolvedMapping = {
  workspaceFolder: vscode.WorkspaceFolder;
  relativePath: string;
  mapping: FileMapping;
};

export function findMatchingMapping(relativePath: string, mappings: FileMapping[]): FileMapping | undefined {
  const normalizedPath = relativePath.replace(/\\/g, "/");
  return mappings.find((entry) => minimatch(normalizedPath, entry.filePattern, { dot: true }));
}

export function resolveMapping(
  fileUri: vscode.Uri,
  workspaceFolders: readonly vscode.WorkspaceFolder[],
  mappings: FileMapping[]
): ResolvedMapping | undefined {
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
