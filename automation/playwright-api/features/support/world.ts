import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { AuthClient } from '../../clients/auth.client';

export class CustomWorld extends World {
    request!: APIRequestContext;
    response!: APIResponse;
    responseBody: any;

    authClient!: AuthClient;
    authResult: any;
}

setWorldConstructor(CustomWorld);