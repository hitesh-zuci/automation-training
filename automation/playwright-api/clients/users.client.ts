import type { APIRequestContext } from '@playwright/test';
import type {user} from '../types/user.types'
export class UsersClient {
    constructor(private request: APIRequestContext) { }

    async getUser(userId: number) {
        return await this.request.get(`/users/${userId}`);
    }
    async createUser(userData: user) {
        return await this.request.post('/users', {
            data: userData,
        });
    }
}