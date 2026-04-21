import type { GitBlameInfo } from "../types";

export function parseLinePorcelain(stdout: string): GitBlameInfo {
  const lines = stdout.split(/\r?\n/);
  const header = lines[0]?.trim();

  if (!header) {
    throw new Error("git blame returned an empty response");
  }

  const [commitHash] = header.split(/\s+/);
  if (!commitHash) {
    throw new Error("Failed to parse commit hash from git blame output");
  }

  let authorTime: string | undefined;
  let summary: string | undefined;

  for (const line of lines.slice(1)) {
    if (line.startsWith("author-time ")) {
      const value = Number.parseInt(line.slice("author-time ".length), 10);
      if (!Number.isNaN(value)) {
        authorTime = new Date(value * 1000).toISOString();
      }
    }

    if (line.startsWith("summary ")) {
      summary = line.slice("summary ".length).trim();
    }
  }

  if (!authorTime) {
    throw new Error("Failed to parse author timestamp from git blame output");
  }

  return {
    commitHash,
    authorTimestamp: authorTime,
    summary
  };
}
