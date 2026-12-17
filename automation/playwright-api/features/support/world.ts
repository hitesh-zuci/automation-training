import { World, setWorldConstructor } from '@cucumber/cucumber';
import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { AuthClient } from '../../clients/auth.client';
import type { UsersClient } from '../../clients/users.client'
import type { Assertions } from '../../utils/assertions';
import type {user} from '../../types/user.types.ts'
export class CustomWorld extends World {
    request!: APIRequestContext;
    response!: APIResponse;
    responseBody: any;

    authClient!: AuthClient;
    result: any;
    users!: UsersClient;

    oauthRequest!: APIRequestContext;
    crudRequest!: APIRequestContext;

   assertions!:Assertions;
   userData!:user; 

   token!:string;
}

setWorldConstructor(CustomWorld);