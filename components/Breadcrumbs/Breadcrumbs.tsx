import { Fragment } from 'react';
import { codeHref } from '@/app/links';
import { CodeFrame } from '@/components/CodeFrame';
import styles from './Breadcrumbs.module.scss';

const siteName = 'stephenmatheis.com';

type BreadcrumbsProps = {
    path: string[];
};

export function Breadcrumbs({ path }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumbs" className={styles.breadcrumbs}>
            <CodeFrame>
                <a href="/">{siteName}</a>
                {' / '}
                {path.length > 0 ? <a href={codeHref([])}>code</a> : <span aria-current="page">code</span>}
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
            </CodeFrame>
        </nav>
    );
}
