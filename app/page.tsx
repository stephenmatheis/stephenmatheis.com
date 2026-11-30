import Link from 'next/link';
import { Cloaked } from '@/components/Cloaked';
import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';
import { Client } from './client';

export default function Home() {
    return (
        <main>
            <CodeBlock file="app/page.tsx" lang="tsx" muted />
            <Divider text={'Layout'} />
            <CodeBlock file="app/layout.tsx" lang="tsx" />
            <Divider text={'Global Styles'} />
            <CodeBlock file="app/globals.scss" lang="scss" />
            <Cloaked>
                <header>
                    <h1>Stephen Matheis</h1>
                    <p>Front-End Software Engineer</p>
                    <p>Apple</p>
                    <p>Austin, TX</p>
                </header>
                <section>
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
                <section>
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
            </Cloaked>
            <Client />
        </main>
    );
}
