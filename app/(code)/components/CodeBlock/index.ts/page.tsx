import { CodeBlock } from '@/components/CodeBlock';

export default function CodeBlockPage() {
    return (
        <main>
            <CodeBlock file="components/CodeBlock/index.ts" lang="ts" isIndex />
        </main>
    );
}
