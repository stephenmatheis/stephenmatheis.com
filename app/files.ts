import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

export function trackedFiles() {
    return execSync('git ls-files', { encoding: 'utf8' })
        .trim()
        .split('\n')
        .filter((file) => existsSync(file));
}
