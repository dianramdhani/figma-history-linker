"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findClosestVersion = findClosestVersion;
function findClosestVersion(versions, commitTimestamp, options) {
    const commitTime = new Date(commitTimestamp).getTime();
    if (Number.isNaN(commitTime)) {
        throw new Error(`Invalid commit timestamp: ${commitTimestamp}`);
    }
    const maxDifferenceMs = options.maxDaysDifference * 24 * 60 * 60 * 1000;
    let bestMatch;
    for (const version of versions) {
        const versionTime = new Date(version.created_at).getTime();
        if (Number.isNaN(versionTime)) {
            continue;
        }
        const differenceMs = Math.abs(versionTime - commitTime);
        if (differenceMs > maxDifferenceMs) {
            continue;
        }
        if (!bestMatch || differenceMs < bestMatch.differenceMs) {
            bestMatch = { version, differenceMs };
            continue;
        }
        if (differenceMs === bestMatch.differenceMs && options.preferPastVersionOnTie) {
            const currentIsPast = versionTime <= commitTime;
            const bestIsPast = new Date(bestMatch.version.created_at).getTime() <= commitTime;
            if (currentIsPast && !bestIsPast) {
                bestMatch = { version, differenceMs };
            }
        }
    }
    return bestMatch;
}
//# sourceMappingURL=versionMatcher.js.map