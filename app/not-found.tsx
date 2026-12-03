import { Metadata } from 'next';
import { CodeBlock } from '@/components/CodeBlock';

export const metadata: Metadata = {
    title: '404 Not Found',
};

export default function NotFound() {
    return <CodeBlock file="html/not-found.html" lang="html" muted />;
}
