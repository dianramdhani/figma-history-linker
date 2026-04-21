"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FigmaApiClient = void 0;
const FIGMA_API_BASE_URL = "https://api.figma.com/v1";
const FIGMA_APP_BASE_URL = "https://www.figma.com/file";
class FigmaApiClient {
    accessToken;
    constructor(accessToken) {
        this.accessToken = accessToken;
    }
    async getVersions(fileKey) {
        const response = await fetch(`${FIGMA_API_BASE_URL}/files/${encodeURIComponent(fileKey)}/versions`, {
            headers: {
                "X-Figma-Token": this.accessToken
            }
        });
        if (!response.ok) {
            throw new Error(`Figma API responded with ${response.status} ${response.statusText}`);
        }
        const payload = (await response.json());
        const versions = payload.versions ?? [];
        return versions
            .filter((version) => {
            return typeof version.id === "string" && typeof version.created_at === "string";
        })
            .map((version) => ({
            id: version.id,
            label: version.label,
            description: version.description,
            created_at: version.created_at
        }));
    }
    buildHistoryUrl(fileKey, versionId) {
        return `${FIGMA_APP_BASE_URL}/${encodeURIComponent(fileKey)}?version-id=${encodeURIComponent(versionId)}`;
    }
    buildLatestUrl(fileKey) {
        return `${FIGMA_APP_BASE_URL}/${encodeURIComponent(fileKey)}`;
    }
}
exports.FigmaApiClient = FigmaApiClient;
//# sourceMappingURL=figmaApi.js.map