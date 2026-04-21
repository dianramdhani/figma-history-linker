# Figma History Linker

VS Code extension to open the closest Figma file version for the currently selected line based on Git blame history.

## Features

- Command and editor context action to open the closest Figma history entry.
- Secure access token storage through VS Code `SecretStorage`.
- File-to-Figma mapping using workspace-relative glob patterns.
- Figma Version History lookup with configurable time tolerance.
- Output channel for troubleshooting.

## Setup

1. Install dependencies with `npm install`.
2. Run `npm run build`.
3. Open this folder in VS Code and press `F5` to launch the extension host.
4. Run `Figma History Linker: Set Access Token`.
5. Add `figmaHistoryLinker.fileMappings` to your settings.

## Example Settings

```json
{
  "figmaHistoryLinker.fileMappings": [
    {
      "filePattern": "src/components/**/*.tsx",
      "figmaFileKey": "abc123xyz"
    }
  ],
  "figmaHistoryLinker.maxDaysDifference": 7,
  "figmaHistoryLinker.preferPastVersionOnTie": true,
  "figmaHistoryLinker.openInBrowser": true,
  "figmaHistoryLinker.enableDebugLogs": false
}
```

## Commands

- `Figma History Linker: Show Figma History`
- `Figma History Linker: Set Access Token`
- `Figma History Linker: Open Latest Figma File`

## How It Works

1. Resolve the current file against `figmaHistoryLinker.fileMappings`.
2. Run `git blame --line-porcelain` for the selected line.
3. Load Figma versions from `GET /v1/files/{file_key}/versions`.
4. Pick the closest version within `maxDaysDifference`.
5. Open the Figma history URL in your browser.

## Troubleshooting

- If the file is not mapped, update `figmaHistoryLinker.fileMappings`.
- If Git blame fails, confirm the file is inside a Git repository and committed.
- If the Figma request fails, verify your token and file access.
- Timestamp messages are shown in UTC so the matched commit and Figma version times are unambiguous across machines.

## Testing

- Run `npm test` for unit tests.

## Packaging

- Run `npm run package` to generate a `.vsix` bundle.
- The package includes compiled files from `dist/` and runtime dependencies only.

## Local Development

- `F5` runs the `Run Extension` launch config from `.vscode/launch.json`.
- `npm: build` and `npm: test` tasks are available in `.vscode/tasks.json`.
