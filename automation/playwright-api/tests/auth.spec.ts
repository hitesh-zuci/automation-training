import { test, expect } from '../fixtures/api.fixtures';
import { AuthResponse, Creds } from '../types/auth.types';
import { AuthClient } from '../clients/auth.client';
import Ajv from 'ajv';
import { authSchema } from '../schemas/auth.schema';
import 'dotenv/config'
test('POST - get access token', async ({ authClient }) => {
    const response = await authClient.getToken(
        {
            client_id: process.env.CLIENT_ID!,
            client_secret: process.env.CLIENT_SECRET!,
            grant_type: 'client_credentials'
        }
    );
    // expect(response.status).toBe(200);
    // expect(response.body.access_token).toBeTruthy();
    // expect(response.body.token_type).toBe('Bearer');
    // console.log(response);

    const token = response.body.access_token;
    const validation = await authClient.tokenVali(token);

    // console.log(validation.headers());
    expect(validation.status).toBe(200);
});
test('GET - validate access token', async ({ authenticatedRequest }) => {
    const response = await authenticatedRequest.get('/v1/utils/oauth/protected');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();

    const ajv = new Ajv();
    const validate = ajv.compile(authSchema);
    const isValid = validate(responseBody);

    expect(isValid).toBe(true);

    expect(response.headers()['content-type']).toContain('application/json');
    expect(responseBody).toBeTruthy();
    console.log(responseBody, response.headers());
    expect(responseBody.authenticated).toBe(true);
    expect(response.headers()).toHaveProperty('x-sondahub-version');
    console.log('cache', response.headers()['cache-control']);
    // expect(response.headers()['cache-control']).tobe
});
