import Link from 'next/link';

export function Nav() {
    return (
        <nav>
            <Link href="/">Home</Link>
            <Link href="/index">Index</Link>
            <Link href="/docs">Docs</Link>
        </nav>
    );
}
