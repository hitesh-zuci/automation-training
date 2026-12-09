import { test, expect } from '../fixtures/api.fixtures';

test('GET - Retrieve a user successfully', async ({ usersClient }) => {
    const response = await usersClient.getUser(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.name).toBe('Leanne Graham');
});