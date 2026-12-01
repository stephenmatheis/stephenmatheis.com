import { CodeBlock } from '@/components/CodeBlock';
import { Divider } from '@/components/Divider';

export default function Page() {
    return (
        <main>
            <CodeBlock file="components/Cloaked/Cloaked.module.scss" lang="scss" />
            <Divider text="Nav" />
            <CodeBlock file="components/Nav/Nav.tsx" lang="tsx" />
        </main>
    );
}
