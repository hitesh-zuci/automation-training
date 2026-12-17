import type { APIRequestContext } from '@playwright/test';
import type { user } from '../types/user.types'
import { ApiClient } from './api.client';
export class UsersClient extends ApiClient {
    constructor(request: APIRequestContext) { super(request); }

    async getUser(userId: number) {
        return this.executeRequest(
            () => this.request.get(`/users/${userId}`),
            `Fetching user ${userId}`
        );
    }
    async createUser(userData: user) {
        return this.executeRequest(
            () => this.request.post('/users', {
                data: userData
            }),
            'Creating user'
        );
    }
    async updateUser(userId: number, userData: user) {
        const response = await this.request.put(`/users/${userId}`, {
            data: userData,
        });

        return this.handleResponse(response);
    }
    async patchUser(userId: number, userData: Partial<user>) {
        const response = await this.request.patch(`/users/${userId}`, {
            data: userData,
        });

        return this.handleResponse(response);

    }

    async deleteUser(userId: number) {
        const response = await this.request.delete(`/users/${userId}`);

        return this.handleResponse(response);

    }
}