import * as vscode from "vscode";
import { createOpenLatestCommand } from "./commands/openLatest";
import { createSetAccessTokenCommand } from "./commands/setAccessToken";
import { createShowHistoryCommand } from "./commands/showHistory";
import { getExtensionConfig } from "./config";
import { Logger } from "./infra/logger";
import { SecretStore } from "./infra/secrets";

export function activate(context: vscode.ExtensionContext): void {
  const logger = new Logger(getExtensionConfig().enableDebugLogs);
  const secretStore = new SecretStore(context.secrets);

  context.subscriptions.push(
    logger.outputChannel,
    vscode.commands.registerCommand("figmaHistoryLinker.setAccessToken", createSetAccessTokenCommand(secretStore)),
    vscode.commands.registerCommand("figmaHistoryLinker.showHistory", createShowHistoryCommand(secretStore, logger)),
    vscode.commands.registerCommand("figmaHistoryLinker.openLatestFigmaFile", createOpenLatestCommand(logger))
  );

  logger.info("Figma History Linker activated");
}

export function deactivate(): void {}
