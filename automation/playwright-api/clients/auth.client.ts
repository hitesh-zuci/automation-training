import type { APIRequestContext } from '@playwright/test';
import type { user } from '../types/user.types.ts'
import type { Creds, AuthResponse } from '../types/auth.types.ts'
import { ApiClient } from './api.client.ts';
export class AuthClient extends ApiClient {
    // private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        super(request);
    }
    async getToken(creds: Creds) {

        const response = await this.request.post('/v1/utils/oauth/token', {
            form: { ...creds }
        });
        return this.handleResponse(response);
    }
    async tokenVali(token: string) {
        const response = await this.request.get(
            'v1/utils/oauth/protected',
            {
                headers: await this.getAuthHeaders(token)
            }
        );

        return this.handleResponse(response);
    }
}