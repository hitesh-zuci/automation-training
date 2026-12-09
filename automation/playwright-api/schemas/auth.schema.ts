export const authSchema = {
    type: 'object',
    required: [
        'authenticated',
        'scheme',
        'sub',
        'client_id',
        'scope',
        'expires_at'
    ],
    properties: {
        authenticated: { type: 'boolean' },
        scheme: { type: 'string' },
        sub: { type: 'string' },
        client_id: { type: 'string' },
        scope: { type: 'string' },
        expires_at: { type: 'number' }
    }
};