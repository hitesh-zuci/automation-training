import type { APIRequestContext } from '@playwright/test';
import type {user} from '../types/user.types.ts'
import type {Creds,AuthResponse} from '../types/auth.types.ts'
export class AuthClient {
    private request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }
    async getToken(creds:Creds){

        const response=await this.request.post('/v1/utils/oauth/token',{
            form: {...creds}
        });
        const responseBody:AuthResponse=await response.json();
        const token=responseBody.access_token;
        return {
            status:response.status(),
            body:responseBody,
        }
    }
    async tokenVali(token: string) {
        const validation=await this.request.get('v1/utils/oauth/protected', {
            headers: {
                Authorization: `Bearer ${token}`
}
        });
        // return validation;
        return {
            status:validation.status(),
            body: await validation.json(),
            Headers: validation.headers()
        }
    }
}