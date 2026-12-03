import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { Fragment } from 'react';
import Link from 'next/link';
import { isSupportedLanguage } from '@pierre/highlights';
import { CodeBlock } from '@/components/CodeBlock';
import styles from '@/components/CodeBlock/CodeBlock.module.scss';

const repoName = 'stephenmatheis.com';

type Entry = {
    name: string;
    isFolder: boolean;
};

function textFiles() {
    return execSync('git ls-files', { encoding: 'utf8' })
        .trim()
        .split('\n')
        .filter((file) => !readFileSync(file).includes(0));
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

function Breadcrumbs({ path }: { path: string[] }) {
    return (
        <nav aria-label="Breadcrumbs" className={styles['code-block']}>
            <pre>
                <code>
                    {path.length > 0 ? (
                        <Link href="/code">{repoName}</Link>
                    ) : (
                        <span aria-current="page">{repoName}</span>
                    )}
                    {path.map((segment, index) => {
                        const href = `/code/${path.slice(0, index + 1).join('/')}`;
                        const isCurrent = index === path.length - 1;

                        return (
                            <Fragment key={href}>
                                {' / '}
                                {isCurrent ? (
                                    <span aria-current="page">{segment}</span>
                                ) : (
                                    <Link href={href}>{segment}</Link>
                                )}
                            </Fragment>
                        );
                    })}
                </code>
            </pre>
        </nav>
    );
}

export function generateStaticParams() {
    const files = textFiles();

    return [...folders(files), ...files].map((path) => ({ path: path ? path.split('/') : [] }));
}

export default async function Page({ params }: PageProps<'/code/[[...path]]'>) {
    const { path = [] } = await params;
    const target = path.join('/');
    const files = textFiles();

    if (files.includes(target)) {
        return (
            <>
                <Breadcrumbs path={path} />
                <CodeBlock file={target} lang={languageFor(target)} />
            </>
        );
    }

    const parent = path.slice(0, -1).join('/');

    return (
        <>
            <Breadcrumbs path={path} />
            <div className={styles['code-block']}>
                <pre>
                    <code>
                        {target && <Link href={parent ? `/code/${parent}` : '/code'}>../</Link>}
                        {target && '\n'}
                        {entriesIn(target, files).map((entry) => (
                            <Fragment key={entry.name}>
                                <Link href={`/code/${target ? `${target}/` : ''}${entry.name}`}>
                                    {entry.isFolder ? `${entry.name}/` : entry.name}
                                </Link>
                                {'\n'}
                            </Fragment>
                        ))}
                    </code>
                </pre>
            </div>
        </>
    );
}
