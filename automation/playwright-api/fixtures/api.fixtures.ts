import { test as base } from '@playwright/test';
import { UsersClient } from '../clients/users.client';
import { AuthClient } from '../clients/auth.client';
import type { APIRequestContext } from '@playwright/test';
import {request as apiRequest} from '@playwright/test'
type ApiFixtures = {
    usersClient: UsersClient,
    authClient: AuthClient,
    authenticatedRequest: APIRequestContext;
};

export const test = base.extend<ApiFixtures>({
    usersClient: async ({ request }, use) => {
        const client = new UsersClient(request);

        await use(client);
    },
    authClient: async ({ request }, use) => {
        const auth = new AuthClient(request);
        await use(auth);
    },
    authenticatedRequest: async ({ request, authClient }, use) => {
        const tokenResult = await authClient.getToken({
            client_id: process.env.CLIENT_ID!,
            client_secret: process.env.CLIENT_SECRET!,
            grant_type: 'client_credentials'
        });

        const token = tokenResult.body.access_token;

        const apiContext = await apiRequest.newContext({
            baseURL: process.env.OAUTH,
            extraHTTPHeaders: {
                Authorization: `Bearer ${token}`
            }
        });

        await use(apiContext);

        await apiContext.dispose();
    },
});

export { expect } from '@playwright/test';