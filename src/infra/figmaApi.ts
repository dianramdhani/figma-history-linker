import type { FigmaVersion } from "../types";

const FIGMA_API_BASE_URL = "https://api.figma.com/v1";
const FIGMA_APP_BASE_URL = "https://www.figma.com/file";

type FigmaVersionsResponse = {
  versions?: Array<{
    id?: string;
    label?: string;
    description?: string;
    created_at?: string;
  }>;
};

export class FigmaApiClient {
  public constructor(private readonly accessToken: string) {}

  public async getVersions(fileKey: string): Promise<FigmaVersion[]> {
    const response = await fetch(`${FIGMA_API_BASE_URL}/files/${encodeURIComponent(fileKey)}/versions`, {
      headers: {
        "X-Figma-Token": this.accessToken
      }
    });

    if (!response.ok) {
      throw new Error(`Figma API responded with ${response.status} ${response.statusText}`);
    }

    const payload = (await response.json()) as FigmaVersionsResponse;
    const versions = payload.versions ?? [];

    return versions
      .filter((version): version is Required<Pick<FigmaVersion, "id" | "created_at">> & FigmaVersion => {
        return typeof version.id === "string" && typeof version.created_at === "string";
      })
      .map((version) => ({
        id: version.id,
        label: version.label,
        description: version.description,
        created_at: version.created_at
      }));
  }

  public buildHistoryUrl(fileKey: string, versionId: string): string {
    return `${FIGMA_APP_BASE_URL}/${encodeURIComponent(fileKey)}?version-id=${encodeURIComponent(versionId)}`;
  }

  public buildLatestUrl(fileKey: string): string {
    return `${FIGMA_APP_BASE_URL}/${encodeURIComponent(fileKey)}`;
  }
}
