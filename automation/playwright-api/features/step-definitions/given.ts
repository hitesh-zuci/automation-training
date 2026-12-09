import { Given } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';

Given('the API base URL is configured', async function (this: CustomWorld) {
    if (!process.env.OAUTH) {
        throw new Error('AUTH_BASE_URL is not configured');
    }
});