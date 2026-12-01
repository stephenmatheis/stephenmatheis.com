import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';

export default function Page() {
    return (
        <main>
            <CodeBlock file="components/Cloaked/index.ts" lang="ts" />
            <Divider text="Nav" />
            <CodeBlock file="components/Nav/Nav.tsx" lang="tsx" />
        </main>
    );
}
