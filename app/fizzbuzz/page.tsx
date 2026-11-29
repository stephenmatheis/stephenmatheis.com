import Link from 'next/link';
import { monoDark, monoLight, mutedDark, mutedLight } from '@/app/theme';
import { html } from '@/app/html';
import { Divider } from '@/components/Divider';
import { Client } from './client';

export default function FizzBuzzPage() {
    const pageHtml = html({
        file: 'app/fizzbuzz/page.tsx',
        themes: {
            light: mutedLight,
            dark: mutedDark,
        },
    });

    const fizzBuzzHtml = html({
        file: 'app/fizzbuzz/fizzbuzz.ts',
        lang: 'ts',
        themes: {
            light: monoLight,
            dark: monoDark,
        },
    });

    return (
        <main>
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: pageHtml }} />
            <Divider text={'FizzBuzz'} />
            <div className="code-block" aria-hidden="true" dangerouslySetInnerHTML={{ __html: fizzBuzzHtml }} />
            <section className="cloaked">
                <h1>FizzBuzz</h1>
                <p>Open your browser console and run fizzBuzz().</p>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
            </section>
            <Client />
        </main>
    );
}
