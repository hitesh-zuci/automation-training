export interface AuthResponse {
    access_token: string, token_type: string, expires_in: number
}

export interface Creds {
    client_id: string; client_secret: string; grant_type: string;
}