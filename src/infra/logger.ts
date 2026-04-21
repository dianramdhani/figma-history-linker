import * as vscode from "vscode";

export class Logger {
  public readonly outputChannel: vscode.OutputChannel;

  public constructor(private readonly enabled: boolean) {
    this.outputChannel = vscode.window.createOutputChannel("Figma History Linker");
  }

  public debug(message: string): void {
    if (!this.enabled) {
      return;
    }

    this.outputChannel.appendLine(`[debug] ${message}`);
  }

  public info(message: string): void {
    this.outputChannel.appendLine(`[info] ${message}`);
  }

  public error(message: string): void {
    this.outputChannel.appendLine(`[error] ${message}`);
  }

  public dispose(): void {
    this.outputChannel.dispose();
  }
}
