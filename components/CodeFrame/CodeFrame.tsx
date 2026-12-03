import type { ReactNode } from 'react';
import styles from './CodeFrame.module.scss';

type CodeFrameProps = {
    children: ReactNode;
    className?: string;
    color?: string;
};

export function CodeFrame({ children, className, color }: CodeFrameProps) {
    const classNames = [styles['code-frame'], className].filter(Boolean).join(' ');

    return (
        <div className={classNames}>
            <pre style={{ color }}>
                <code>{children}</code>
            </pre>
        </div>
    );
}
