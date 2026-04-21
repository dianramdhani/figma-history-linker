import * as vscode from "vscode";
import type { ExtensionConfig, FileMapping } from "./types";

const SECTION = "figmaHistoryLinker";

function sanitizeMappings(rawMappings: unknown): FileMapping[] {
  if (!Array.isArray(rawMappings)) {
    return [];
  }

  return rawMappings
    .filter((item): item is FileMapping => {
      if (!item || typeof item !== "object") {
        return false;
      }

      const candidate = item as Partial<FileMapping>;
      return typeof candidate.filePattern === "string" && typeof candidate.figmaFileKey === "string";
    })
    .map((item) => ({
      filePattern: item.filePattern.trim(),
      figmaFileKey: item.figmaFileKey.trim()
    }))
    .filter((item) => item.filePattern.length > 0 && item.figmaFileKey.length > 0);
}

export function getExtensionConfig(): ExtensionConfig {
  const config = vscode.workspace.getConfiguration(SECTION);

  return {
    fileMappings: sanitizeMappings(config.get("fileMappings")),
    maxDaysDifference: Math.max(0, config.get<number>("maxDaysDifference", 7)),
    preferPastVersionOnTie: config.get<boolean>("preferPastVersionOnTie", true),
    openInBrowser: config.get<boolean>("openInBrowser", true),
    enableDebugLogs: config.get<boolean>("enableDebugLogs", false)
  };
}
