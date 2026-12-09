import { When } from '@cucumber/cucumber';
import { AuthClient } from '../../clients/auth.client.ts';
import type { CustomWorld } from '../support/world.ts';
import type { Creds } from '../../types/auth.types.ts';
When(
    'I request an access token using valid client credentials',
    async function (this: CustomWorld) {

        this.authClient = new AuthClient(this.request);

        const creds: Creds = {
            client_id: process.env.CLIENT_ID!,
            client_secret: process.env.CLIENT_SECRET!,
            grant_type: 'client_credentials'
        };

        this.authResult = await this.authClient.getToken(creds);
    }
);