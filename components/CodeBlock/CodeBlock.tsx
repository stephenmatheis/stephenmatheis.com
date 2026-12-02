import { mutedDark, mutedLight } from '@/app/theme';
import { html, type Options } from '@/app/html';
import styles from './CodeBlock.module.scss';

type CodeBlockOptions = Options & {
    slug?: string[];
    muted?: boolean;
    path?: string;
    isIndex?: boolean;
};

export function CodeBlock({ file, lang, slug, themes, muted = false, isIndex }: CodeBlockOptions) {
    const code = html({
        file,
        lang,
        slug,
        isIndex,
        themes: muted ? { light: mutedLight, dark: mutedDark } : themes,
    });

    return <div className={styles['code-block']} aria-hidden="true" dangerouslySetInnerHTML={{ __html: code }} />;
}
