import { Before, After } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import type { CustomWorld } from './world';
import { UsersClient } from '../../clients/users.client.ts';
import { AuthClient } from '../../clients/auth.client.ts';
import dotenv from 'dotenv';
import { Assertions } from '../../utils/assertions.ts';
// import 'dotenv/config'
dotenv.config({
    path: 'automation/playwright-api/.env'
});
Before(async function (this: CustomWorld) {

    // Authentication API context
    this.oauthRequest = await request.newContext({
        baseURL: process.env.OAUTH,
        extraHTTPHeaders: {
            "Accept": "application/json"
        }
    });

    // CRUD API context
    this.crudRequest = await request.newContext({
        baseURL: process.env.BASE_URL,
        extraHTTPHeaders: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    });

    // Initialise API clients
    this.authClient = new AuthClient(this.oauthRequest);
    this.users = new UsersClient(this.crudRequest);
    this.assertions = new Assertions();
});

After(async function (this: CustomWorld) {
    await this.oauthRequest?.dispose();
    await this.crudRequest?.dispose();
});