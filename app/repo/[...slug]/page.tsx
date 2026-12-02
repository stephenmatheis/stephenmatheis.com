import { CodeBlock } from '@/components/CodeBlock';

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params;
    const file = slug.join('/');
    const parts = file.split('.');
    const ext = (parts.length > 1 && parts.at(-1)) || '';

    // FIXME: is path always the first element?
    // NOTE: Why not just pass slug so import links route correctly?
    return <CodeBlock file={file} lang={ext} slug={slug} muted />;
}
