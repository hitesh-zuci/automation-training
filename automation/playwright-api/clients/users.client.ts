import type { APIRequestContext } from '@playwright/test';
import type { user } from '../types/user.types'
import { ApiClient } from './api.client';
export class UsersClient extends ApiClient {
    constructor(request: APIRequestContext) {super(request);}

    async getUser(userId: number) {
        const response = await this.request.get(`/users/${userId}`);
        return this.handleResponse(response);
    }
    async createUser(userData: user) {
        const response = await this.request.post('/users', {
            data: userData,
        });
        return this.handleResponse(response);
    }
async updateUser(userId: number, userData: user) {
    const response = await this.request.put(`/users/${userId}`, {
        data: userData,
    });

    return {
        status: response.status(),
        body: await response.json(),
        headers: response.headers()
    };
}
async patchUser(userId: number, userData: Partial<user>) {
    const response = await this.request.patch(`/users/${userId}`, {
        data: userData,
    });

    return {
        status: response.status(),
        body: await response.json(),
        headers: response.headers()
    };
}

async deleteUser(userId: number) {
    const response = await this.request.delete(`/users/${userId}`);

    return {
        status: response.status(),
        body: response.status() === 204 ? null : await response.json(),
        headers: response.headers()
    };
}
}