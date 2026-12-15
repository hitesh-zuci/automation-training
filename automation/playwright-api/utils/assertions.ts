import { expect } from "@playwright/test";
export class Assertions {
    validate(actual: any, expected: any) {
        expect(actual).toMatchObject(expected);
    }
}