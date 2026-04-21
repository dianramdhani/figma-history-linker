import * as vscode from "vscode";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { GitBlameInfo } from "../types";
import { parseLinePorcelain } from "./gitBlameParser";

const execFileAsync = promisify(execFile);

export async function getGitBlameInfo(document: vscode.TextDocument, lineNumber: number): Promise<GitBlameInfo> {
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);

  if (!workspaceFolder) {
    throw new Error("The active file is not inside an open workspace folder");
  }

  const blameLine = lineNumber + 1;
  const relativePath = vscode.workspace.asRelativePath(document.uri, false);

  const { stdout } = await execFileAsync(
    "git",
    ["blame", "--line-porcelain", "-L", `${blameLine},${blameLine}`, "--", relativePath],
    {
      cwd: workspaceFolder.uri.fsPath
    }
  );

  return parseLinePorcelain(stdout);
}
