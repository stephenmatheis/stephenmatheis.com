import styles from './Divider.module.scss';

type DividerOptions = {
    text: string;
    width?: number;
    lead?: number;
    glyph?: string;
};

export function Divider({ text, width = 80, lead = 3, glyph = '/' }: DividerOptions) {
    return (
        <pre className={styles.divider}>
            {Array.from({ length: lead }, () => glyph).join('')} {text}{' '}
            {Array.from({ length: width - lead - 2 - text.length }, () => glyph).join('')}
        </pre>
    );
}
