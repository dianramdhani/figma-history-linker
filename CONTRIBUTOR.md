# Contributor Guide

This document explains how to contribute to `figma-history-linker` without breaking the extension's core workflow.

## Scope

The extension links three systems:

1. The active file and selected line in VS Code.
2. Git blame metadata for that line.
3. Figma version history for a mapped Figma file.

Most changes fall into one of these areas:

- `src/commands/`: user-facing commands and orchestration
- `src/core/`: pure logic and data transformation
- `src/infra/`: external integrations such as Figma API, secret storage, and logging
- `src/test/`: unit tests for pure logic and parsing

## Local Setup

1. Install dependencies with `npm install`.
2. Build the extension with `npm run build`.
3. Open the project in VS Code.
4. Press `F5` to launch an Extension Development Host.
5. Use `Figma History Linker: Set Access Token` inside the dev host if you need to test against the real Figma API.

## Recommended Workflow

1. Read [README.md](/media/dian/data/tritronik-2025/figma-history-linker/README.md:1) first.
2. Keep changes small and limited to one concern when possible.
3. Add or update tests for any pure logic change.
4. Run `npm test` before handing off changes.
5. If the change affects packaging, also run `npm run package`.

## Project Structure

- [src/extension.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/extension.ts:1): activation and command registration
- [src/commands/showHistory.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/commands/showHistory.ts:1): main user flow
- [src/commands/setAccessToken.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/commands/setAccessToken.ts:1): secure token input
- [src/commands/openLatest.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/commands/openLatest.ts:1): open mapped Figma file without history lookup
- [src/core/gitBlame.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/core/gitBlame.ts:1): Git CLI integration
- [src/core/gitBlameParser.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/core/gitBlameParser.ts:1): blame parsing logic
- [src/core/mappingResolver.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/core/mappingResolver.ts:1): workspace path to Figma mapping
- [src/core/versionMatcher.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/core/versionMatcher.ts:1): closest-version selection
- [src/infra/figmaApi.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/infra/figmaApi.ts:1): HTTP calls and Figma URL generation
- [src/infra/secrets.ts](/media/dian/data/tritronik-2025/figma-history-linker/src/infra/secrets.ts:1): token storage wrapper
- [src/test/](/media/dian/data/tritronik-2025/figma-history-linker/src/test): unit tests

## Contribution Rules

### Security

- Never store Figma tokens in code, tests, fixtures, or `settings.json`.
- Keep token access inside `SecretStorage` abstractions.
- Do not log secrets or raw authorization headers.

### Separation of Concerns

- Put VS Code orchestration in `src/commands/`.
- Put deterministic logic in `src/core/`.
- Keep API, CLI, and secret storage wrappers in `src/infra/`.
- Prefer adding tests around `src/core/` and parser functions before changing command behavior.

### Error Handling

- Show short, actionable messages to users.
- Write technical detail to the output channel, not to popup messages.
- Avoid throwing uncaught errors from command handlers.

### Time Handling

- Treat Git and Figma timestamps as machine-readable timestamps.
- Keep user-facing time output explicit and consistent.
- Current messages use UTC to avoid timezone ambiguity across contributors and users.

### Dependencies

- Prefer small runtime dependencies.
- Avoid introducing a dependency if the same result can be achieved with built-in Node or VS Code APIs.
- If you add a dependency, explain why in the PR or handoff note.

## Testing Expectations

Run these commands before submitting changes:

- `npm run build`
- `npm test`

Run this too when relevant:

- `npm run package`

Add tests when you change:

- blame parsing
- mapping resolution
- version matching
- URL formatting

If a change depends on live Git or live Figma data, document the manual verification steps clearly.

## Manual Test Checklist

Use this checklist for user-facing changes:

1. Open the extension in VS Code and launch the Extension Development Host with `F5`.
2. Open a workspace that is a real Git repository.
3. Configure `figmaHistoryLinker.fileMappings`.
4. Save a valid Figma token with `Figma History Linker: Set Access Token`.
5. Verify `Show Figma History` opens the expected historical version.
6. Verify unmapped files show the correct error.
7. Verify missing-token flow shows the correct prompt.
8. Verify `Open Latest Figma File` opens the mapped file without history lookup.

## Packaging Notes

- Packaging is done with `npm run package`.
- The generated artifact is a `.vsix` file in the project root.
- `vsce` will warn if `package.json` does not contain a `repository` field. That warning is expected until a real repository URL is added.

## Documentation

Update [README.md](/media/dian/data/tritronik-2025/figma-history-linker/README.md:1) when you change:

- commands
- settings
- setup flow
- packaging flow
- user-visible behavior

Update [prd.md](/media/dian/data/tritronik-2025/figma-history-linker/prd.md:1) only if product scope or requirements change.

## Good Contribution Examples

- Add tests for edge cases in `versionMatcher`.
- Improve command messaging without changing core matching logic.
- Add safe caching for Figma version responses.
- Add a new command with matching documentation and tests where applicable.

## Changes That Need Extra Care

- Replacing Git CLI behavior
- Changing matching rules for version selection
- Modifying token storage
- Introducing telemetry
- Changing packaging inputs in `.vscodeignore`

## Handoff Format

When handing off work, include:

- what changed
- how it was verified
- any remaining risks
- whether packaging still succeeds
