import Link from 'next/link';
import { Cloaked } from '@/components/Cloaked/Cloaked';
import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';
import { Client } from './client';

export default function BlankPage() {
    return (
        <main>
            <CodeBlock file="app/blank/page.tsx" lang="tsx" muted />
            <Divider text={'Blank'} />
            <CodeBlock file="app/blank/blank.css" lang="css" />
            <Cloaked>
                <h1>Blank</h1>
                <p>My go-to CSS reset.</p>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
            </Cloaked>
            <Client />
        </main>
    );
}
