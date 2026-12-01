import { CodeBlock } from '../CodeBlock';
import styles from './Footer.module.scss';

export function Footer() {
    return (
        <div className={styles.footer}>
            <CodeBlock file="app/nav.md" lang="md" />
        </div>
    );
}
