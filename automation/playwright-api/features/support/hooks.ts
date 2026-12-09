import { Before, After } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import type { CustomWorld } from './world';
import dotenv from 'dotenv';

dotenv.config({
    path: 'automation/playwright-api/.env'
});
Before(async function (this: CustomWorld) {
    this.request = await request.newContext({
        baseURL: process.env.OAUTH
    });
});

After(async function (this: CustomWorld) {
    await this.request?.dispose();
});