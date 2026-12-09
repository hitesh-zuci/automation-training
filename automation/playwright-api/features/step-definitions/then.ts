import { Then } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';
import { expect } from '@playwright/test';
Then(
    'the response status should be {int}',
    async function (this: CustomWorld, expectedStatus: number) {
        expect(this.authResult.status).toBe(expectedStatus);
    }
);
Then(
    'the response should contain an access token',
    async function (this: CustomWorld) {
        expect(this.authResult.body.access_token).toBeTruthy();
    }
);