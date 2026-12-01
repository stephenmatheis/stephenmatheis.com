import Link from 'next/link';
import { Cloaked } from '@/components/Cloaked/Cloaked';
import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';
import { Client } from './client';

export default function FizzBuzzPage() {
    return (
        <main>
            <CodeBlock file="app/(demos)/fizzbuzz/page.tsx" lang="tsx" path="fizzbuzz" muted />
            <Divider text={'FizzBuzz'} />
            <CodeBlock file="app/(demos)/fizzbuzz/fizzbuzz.ts" lang="css" />
            <Cloaked>
                <h1>FizzBuzz</h1>
                <p>Open your browser console and run fizzBuzz().</p>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
            </Cloaked>
            <Client />
        </main>
    );
}
