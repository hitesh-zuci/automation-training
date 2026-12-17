import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
    constructor(protected request: APIRequestContext) { }

    protected async handleResponse(response: APIResponse) {
        const responseText = await response.text();

        let body = null;

        if (responseText) {
            try {
                body = JSON.parse(responseText);
            } catch {
                body = responseText;
            }
        }

        return {
            status: response.status(),
            body,
            headers: response.headers()
        };
    }
    protected async getAuthHeaders(token: string) {
        return {
            Authorization: `Bearer ${token}`
        };
    }
    protected async executeRequest(
        requestFn: () => Promise<APIResponse>,
        action: string
    ) {
        console.log(`\n========== API REQUEST ==========`);
        console.log(`Action: ${action}`);

        try {
            const response = await requestFn();
            const result = await this.handleResponse(response);

            console.log(`Status: ${result.status}`);
            console.log(`Response:`, result.body);
            console.log(`================================\n`);

            return result;
        } catch (error) {
            const message =
                error instanceof Error ? error.message : String(error);

            console.error(`API FAILED: ${action}`);
            console.error(`Error: ${message}`);

            throw new Error(`${action} failed: ${message}`);
        }
    }
}