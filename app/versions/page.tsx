import { Metadata } from 'next';
import { CodeBlock } from '@/components/CodeBlock';

export const metadata: Metadata = {
    title: 'Versions',
};

export default function Page() {
    return <CodeBlock file="VERSIONS.txt" lang="md" muted />;
}
