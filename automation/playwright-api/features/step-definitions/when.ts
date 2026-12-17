import { When, DataTable } from '@cucumber/cucumber';
import { AuthClient } from '../../clients/auth.client';
import type { CustomWorld } from '../support/world';
import type { Creds } from '../../types/auth.types';
import type { user } from '../../types/user.types';
import { expect } from '@playwright/test';
import { getTestData } from '../../utils/dataparse';

//auth
When(
    'I request an access token using valid client credentials',
    async function (this: CustomWorld) {

        // this.authClient = new AuthClient(this.request);

        const creds: Creds = {
            client_id: process.env.CLIENT_ID!,
            client_secret: process.env.CLIENT_SECRET!,
            grant_type: 'client_credentials'
        };
console.log({
    oauth: !!process.env.OAUTH,
    clientId: !!process.env.CLIENT_ID,
    clientSecret: !!process.env.CLIENT_SECRET
});
        this.result = await this.authClient.getToken(creds);
        this.token =this.result.body.access_token;
    }
);

When(
    'I access a protected endpoint with a valid token',
    async function (this: CustomWorld) {
        this.result = await this.authClient.tokenVali(this.token);
    }
);

When(
    'I request an access token using invalid client credentials',
    async function (this: CustomWorld) {
        // this.authClient = new AuthClient(this.request);

        const creds: Creds = {
            client_id: 'invalid-client',
            client_secret: 'invalid-secret',
            grant_type: 'client_credentials'
        };

        this.result = await this.authClient.getToken(creds);
    }
);

When(
    'I access a protected endpoint without token',
    async function (this: CustomWorld) {
        // this.authClient = new AuthClient(this.request);

        this.result = await this.authClient.tokenVali("invalid token");
    }
);
//crud
When('I send a GET request for user {int}', async function (id: number) { this.result = await this.users.getUser(id); });


When('I send a POST request to create a user with:', async function (dataTable: DataTable) {
    this.userData = dataTable.rowsHash();

    this.result = await this.users.createUser(this.userData);
    // console.log(this.result.body);
});
When('I send a PUT request to update user {int}', async function (id: number) {
    const userData = {
        name: 'Jane Doe',
        username: 'janedoe',
        email: 'jane@example.com'
    };

    this.result = await this.users.updateUser(id, userData);
    // console.log(this.result.body);
});
When('I send a PATCH request to update user {int}', async function (userId: number) {
    const userData = {
        email: 'updated@example.com'
    };

    this.result = await this.users.patchUser(userId, userData);
    // console.log(this.result.body);
});
When('I send a DELETE request for user {int}', async function (userId: number) {
    this.result = await this.users.deleteUser(userId);
    // console.log(this.result.body);
});

//data driven
When('I create users using external test data', async function () {
    const users = getTestData('users.json');

    for (const userData of users) {
        this.result = await this.users.createUser(userData);
        console.log(this.result.body);
    }
});