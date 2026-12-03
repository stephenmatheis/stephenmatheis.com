import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

export function trackedFiles() {
    return execSync('git ls-files', { encoding: 'utf8' })
        .trim()
        .split('\n')
        .filter((file) => existsSync(file));
}

const suffixes = ['', '.ts', '.tsx', '.mts', '/index.ts', '/index.tsx'];

export function resolveImport(fromFile: string, specifier: string, files: string[]) {
    let base: string;

    if (specifier.startsWith('@/')) {
        base = specifier.slice(2);
    } else if (specifier.startsWith('./') || specifier.startsWith('../')) {
        base = join(dirname(fromFile), specifier);
    } else {
        return undefined;
    }

    return suffixes.map((suffix) => base + suffix).find((candidate) => files.includes(candidate));
}
