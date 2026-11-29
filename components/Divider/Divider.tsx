import styles from './Divider.module.scss';

export function Divider({ text, width = 80, lead = 3 }: { text: string; width?: number; lead?: number }) {
    return (
        <pre className={styles.divider}>
            {Array.from({ length: lead }, () => '/').join('')} {text}{' '}
            {Array.from({ length: width - lead - 2 - text.length }, () => '/').join('')}
        </pre>
    );
}
