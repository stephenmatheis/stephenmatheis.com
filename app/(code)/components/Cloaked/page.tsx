import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';

export default function CloakedPage() {
    return (
        <main>
            <CodeBlock file="components/Cloaked/Cloaked.tsx" lang="tsx" />
            <Divider text="Nav" />
            <CodeBlock file="components/Nav.tsx" lang="tsx" />
        </main>
    );
}
