import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'node:path';
import 'dotenv/config'
// dotenv.config({
//     path: path.resolve(process.cwd(), '../../.env'),
// });
// if (!process.env.BASE_URL) {
//     throw new Error('BASE_URL is missing. Check your .env file.');
// }
export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    reporter: 'list',
    use:{
        // baseURL:process.env.BASE_URL ,
        baseURL:process.env.OAUTH,
    }
});