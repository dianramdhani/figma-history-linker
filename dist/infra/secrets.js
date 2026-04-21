"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecretStore = void 0;
const ACCESS_TOKEN_KEY = "figmaHistoryLinker.accessToken";
class SecretStore {
    secretStorage;
    constructor(secretStorage) {
        this.secretStorage = secretStorage;
    }
    async getAccessToken() {
        return this.secretStorage.get(ACCESS_TOKEN_KEY);
    }
    async setAccessToken(token) {
        await this.secretStorage.store(ACCESS_TOKEN_KEY, token);
    }
}
exports.SecretStore = SecretStore;
//# sourceMappingURL=secrets.js.map