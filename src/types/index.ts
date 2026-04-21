export type FileMapping = {
  filePattern: string;
  figmaFileKey: string;
};

export type ExtensionConfig = {
  fileMappings: FileMapping[];
  maxDaysDifference: number;
  preferPastVersionOnTie: boolean;
  openInBrowser: boolean;
  enableDebugLogs: boolean;
};

export type GitBlameInfo = {
  commitHash: string;
  authorTimestamp: string;
  summary?: string;
};

export type FigmaVersion = {
  id: string;
  label?: string;
  description?: string;
  created_at: string;
};

export type MatchedVersion = {
  version: FigmaVersion;
  differenceMs: number;
};
