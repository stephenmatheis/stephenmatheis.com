import { Metadata } from 'next';
import { CodeView } from '@/components/CodeView';

export const metadata: Metadata = {
    title: '404 Not Found',
};

export default function NotFound() {
    return <CodeView file="html/not-found.html" lang="html" muted />;
}
