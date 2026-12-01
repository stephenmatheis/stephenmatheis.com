import Link from 'next/link';
import { Cloaked } from '@/components/Cloaked';
import { CodeBlock } from '@/components/CodeBlock';
import { Footer } from '@/components/Footer';
// TODO: add hover and mod+hover popovers
import { Client } from './client';

// TODO: I wonder if a [slug] path would make more sense.

export default function Home() {
    return (
        <main>
            <header>
                <nav>
                    <Link href="/app">app</Link>
                    <span className="chevron">❭</span>
                    <Link href="/">page.tsx</Link>
                </nav>
            </header>
            <CodeBlock file="app/page.tsx" lang="tsx" path="app" muted />
            <Footer />
            <Cloaked>
                <section>
                    <h1>Stephen Matheis</h1>
                    <p>Front-End Software Engineer</p>
                    <p>Apple</p>
                    <p>Austin, TX</p>
                </section>
                <section>
                    <h2>Links</h2>
                    <a href="https://github.com/stephenmatheis">GitHub</a>
                    <a href="https://codepen.io/stephenmatheis">CodePen</a>
                </section>
                <section>
                    <h2>Code</h2>
                    <Link href="/fizzbuzz">FizzBuzz</Link>
                    <Link href="/blank">Blank</Link>
                </section>
            </Cloaked>
            <Client />
        </main>
    );
}
