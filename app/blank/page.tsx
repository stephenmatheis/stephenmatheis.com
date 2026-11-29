import Link from 'next/link';
import { monoDark, monoLight, mutedDark, mutedLight } from '@/app/theme';
import { html } from '@/app/html';
import { raw } from '@/app/raw';
import { Divider } from '@/components/Divider';

export default function BlankPage() {
    const text = raw('app/blank/blank.css');

    const pageHtml = html({
        file: 'app/blank/page.tsx',
        themes: {
            light: mutedLight,
            dark: mutedDark,
        },
    });

    const blankCSS = html({
        file: 'app/blank/blank.css',
        lang: 'css',
        themes: {
            light: monoLight,
            dark: monoDark,
        },
    });

    return (
        <main>
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: pageHtml }} />
            <Divider text={'FizzBuzz'} />
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: blankCSS }} />
            <section className="cloaked">
                <h1>Blank</h1>
                <p>My go-to CSS reset.</p>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
                <pre>{text}</pre>
            </section>
        </main>
    );
}
