"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toShortCommitHash = toShortCommitHash;
exports.formatDateTime = formatDateTime;
function toShortCommitHash(commitHash) {
    return commitHash.slice(0, 7);
}
function formatDateTime(isoTimestamp) {
    const date = new Date(isoTimestamp);
    if (Number.isNaN(date.getTime())) {
        return isoTimestamp;
    }
    return `${date.getUTCFullYear()}-${`${date.getUTCMonth() + 1}`.padStart(2, "0")}-${`${date.getUTCDate()}`.padStart(2, "0")} ${`${date.getUTCHours()}`.padStart(2, "0")}:${`${date.getUTCMinutes()}`.padStart(2, "0")} UTC`;
}
//# sourceMappingURL=urlBuilder.js.map