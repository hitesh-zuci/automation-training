import fs from 'node:fs';
import path from 'node:path';

export function getTestData(fileName: string) {
    const filePath = path.join(process.cwd(), 'automation/playwright-api/data', fileName);
    const data = fs.readFileSync(filePath, 'utf-8');

    return JSON.parse(data);
}