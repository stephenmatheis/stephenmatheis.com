import Link from 'next/link';
import { monoDark, monoLight, mutedDark, mutedLight } from '@/app/theme';
import { raw } from '@/app/raw';
import { html } from '@/app/html';
import { Divider } from '@/components/Divider';
import { FizzBuzzClient } from './FizzBuzzClient';

export default function FizzBuzzPage() {
    const text = raw('app/fizzbuzz/fizzbuzz.ts');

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
                <pre>{text}</pre>
            </section>
            <FizzBuzzClient />
        </main>
    );
}
