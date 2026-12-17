import { Then,DataTable } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';
import { expect } from '@playwright/test';
//auth
Then(
    'the response status should be {int}',
    async function (this: CustomWorld, expectedStatus: number) {
        expect(this.result.status).toBe(expectedStatus);
    }
);
Then(
    'the response should contain an access token',
    async function (this: CustomWorld) {
        expect(this.result.body.access_token).toBeTruthy();
    }
);

//validation
Then('the response body should contain', function () {this.assertions.validate(this.result.body,this.userData);});