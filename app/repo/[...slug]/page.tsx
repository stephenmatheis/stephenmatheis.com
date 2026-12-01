import { CodeBlock } from '@/components/CodeBlock';

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;

    console.log(slug);

    // FIXME: use ext or lack of one to guess lang?
    // FIXME: is path always the first element?
    return <CodeBlock file={slug.join('/')} lang="tsx" path={slug[0]} muted />;
}
