import * as vscode from "vscode";
import { SecretStore } from "../infra/secrets";

export function createSetAccessTokenCommand(secretStore: SecretStore): () => Promise<void> {
  return async () => {
    const token = await vscode.window.showInputBox({
      ignoreFocusOut: true,
      password: true,
      prompt: "Enter your Figma Personal Access Token",
      placeHolder: "figd_..."
    });

    if (!token) {
      return;
    }

    await secretStore.setAccessToken(token.trim());
    void vscode.window.showInformationMessage("Figma access token saved securely.");
  };
}
