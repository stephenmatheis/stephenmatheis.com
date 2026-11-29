import Link from 'next/link';
import { monoDark, monoLight, mutedDark, mutedLight } from '@/app/theme';
import { html } from '@/app/html';
import { Divider } from '@/components/Divider';
import { Client } from './client';

export default function Home() {
    const pageHtml = html({
        file: 'app/page.tsx',
        themes: {
            light: mutedLight,
            dark: mutedDark,
        },
    });

    const globalsSCSS = html({
        file: 'app/globals.scss',
        lang: 'scss',
        themes: {
            light: monoLight,
            dark: monoDark,
        },
    });

    return (
        <main>
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: pageHtml }} />
            <Divider text={'Global Styles'} />
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: globalsSCSS }} />
            <section className="cloaked">
                <h1>Stephen Matheis</h1>
                <p>Front-End Software Engineer</p>
                <p>Apple</p>
                <p>Austin, TX</p>
            </section>
            <section className="cloaked">
                <h2>Links</h2>
                <ul>
                    <li>
                        <a href="https://github.com/stephenmatheis">GitHub</a>
                    </li>
                    <li>
                        <a href="https://codepen.io/stephenmatheis">CodePen</a>
                    </li>
                </ul>
            </section>
            <section className="cloaked">
                <h2>Code</h2>
                <ul>
                    <li>
                        <Link href="/fizzbuzz">FizzBuzz</Link>
                    </li>
                    <li>
                        <Link href="/blank">Blank</Link>
                    </li>
                </ul>
            </section>
            <Client />
        </main>
    );
}
