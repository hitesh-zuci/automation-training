import { test, expect } from '@playwright/test';
import { UsersClient } from '../clients/users.client';
import { user } from '../types/user.types';
test('POST - Create a user successfully', async ({ request }) => {

const post=new UsersClient(request);
    const payload :user = {
        name: 'Alex Johnson',
        username: 'alexj',
        email: 'alex@example.com'
    };

    const response = await post.createUser(payload);
    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.name).toBe(payload.name);
    expect(responseBody.username).toBe(payload.username);
    expect(responseBody.email).toBe(payload.email);
    expect(responseBody.id).toBeTruthy();

});
