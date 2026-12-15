import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
    constructor(protected request: APIRequestContext) {}

    protected async handleResponse(response: APIResponse) {
        return {
            status: response.status(),
            body: response.status() === 204 ? null : await response.json(),
            headers: response.headers()
        };
    }
}