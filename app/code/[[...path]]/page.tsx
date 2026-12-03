import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { Fragment } from 'react';
import { isSupportedLanguage } from '@pierre/highlights';
import { CodeBlock } from '@/components/CodeBlock';
import styles from '@/components/CodeBlock/CodeBlock.module.scss';

const repoName = 'stephenmatheis.com';

type Entry = {
    name: string;
    isFolder: boolean;
};

function trackedFiles() {
    return execSync('git ls-files', { encoding: 'utf8' })
        .trim()
        .split('\n')
        .filter((file) => existsSync(file));
}

function isText(file: string) {
    return !readFileSync(file).includes(0);
}

function folders(files: string[]) {
    const found = new Set(['']);

    for (const file of files) {
        const parts = file.split('/');

        for (let depth = 1; depth < parts.length; depth++) {
            found.add(parts.slice(0, depth).join('/'));
        }
    }

    return [...found];
}

function entriesIn(folder: string, files: string[]) {
    const prefix = folder ? `${folder}/` : '';
    const entries = new Map<string, Entry>();

    for (const file of files) {
        if (!file.startsWith(prefix)) {
            continue;
        }

        const [name, ...rest] = file.slice(prefix.length).split('/');

        entries.set(name, { name, isFolder: rest.length > 0 });
    }

    return [...entries.values()].sort((first, second) => {
        if (first.isFolder !== second.isFolder) {
            return first.isFolder ? -1 : 1;
        }

        return first.name.localeCompare(second.name);
    });
}

function languageFor(file: string) {
    const extension = file.split('.').pop() ?? '';

    return isSupportedLanguage(extension) ? extension : 'text';
}

function codeHref(segments: string[]) {
    return ['/code', ...segments].join('/');
}

function Breadcrumbs({ path }: { path: string[] }) {
    return (
        <nav aria-label="Breadcrumbs" className={styles['code-block']}>
            <pre>
                <code>
                    {path.length > 0 ? (
                        <a href={codeHref([])}>{repoName}</a>
                    ) : (
                        <span aria-current="page">{repoName}</span>
                    )}
                    {path.map((segment, index) => {
                        const href = codeHref(path.slice(0, index + 1));
                        const isCurrent = index === path.length - 1;

                        return (
                            <Fragment key={href}>
                                {' / '}
                                {isCurrent ? <span aria-current="page">{segment}</span> : <a href={href}>{segment}</a>}
                            </Fragment>
                        );
                    })}
                </code>
            </pre>
        </nav>
    );
}

function BinaryFile({ file }: { file: string }) {
    const kilobytes = (statSync(file).size / 1024).toFixed(1);

    return (
        <div className={styles['code-block']}>
            <pre>
                <code>Binary file not shown · {kilobytes} KB</code>
            </pre>
        </div>
    );
}

export function generateStaticParams() {
    const files = trackedFiles();

    return [...folders(files), ...files].map((path) => ({ path: path ? path.split('/') : [] }));
}

export default async function Page({ params }: PageProps<'/code/[[...path]]'>) {
    const { path: encodedPath = [] } = await params;
    const path = encodedPath.map(decodeURIComponent);
    const target = path.join('/');
    const files = trackedFiles();

    if (files.includes(target)) {
        return (
            <>
                <Breadcrumbs path={path} />
                {isText(target) ? <CodeBlock file={target} lang={languageFor(target)} /> : <BinaryFile file={target} />}
            </>
        );
    }

    return (
        <>
            <Breadcrumbs path={path} />
            <div className={styles['code-block']}>
                <pre>
                    <code>
                        {target && <a href={codeHref(path.slice(0, -1))}>../</a>}
                        {target && '\n'}
                        {entriesIn(target, files).map((entry) => (
                            <Fragment key={entry.name}>
                                <a href={codeHref([...path, entry.name])}>
                                    {entry.isFolder ? `${entry.name}/` : entry.name}
                                </a>
                                {'\n'}
                            </Fragment>
                        ))}
                    </code>
                </pre>
            </div>
        </>
    );
}
