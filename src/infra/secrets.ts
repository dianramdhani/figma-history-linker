import * as vscode from "vscode";

const ACCESS_TOKEN_KEY = "figmaHistoryLinker.accessToken";

export class SecretStore {
  public constructor(private readonly secretStorage: vscode.SecretStorage) {}

  public async getAccessToken(): Promise<string | undefined> {
    return this.secretStorage.get(ACCESS_TOKEN_KEY);
  }

  public async setAccessToken(token: string): Promise<void> {
    await this.secretStorage.store(ACCESS_TOKEN_KEY, token);
  }
}
