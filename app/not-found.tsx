import Link from 'next/link';
import { mutedDark, mutedLight } from '@/app/theme';
import { html } from './html';

export default function NotFound() {
    const highlightedHtml = html({
        file: 'app/not-found.tsx',
        themes: {
            light: mutedLight,
            dark: mutedDark,
        },
    });

    return (
        <main>
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
            <section className="cloaked">
                <h1>Page not found</h1>
                <h2>404</h2>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
            </section>
        </main>
    );
}
