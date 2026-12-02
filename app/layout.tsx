import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.scss';

export const metadata: Metadata = {
    title: '# Stephen Matheis',
    description: 'My website.',
    icons: {
        icon: '/favicons/light/frame-0.svg',
    },
};

const CommitMono = localFont({
    src: './fonts/CommitMono VariableFont.woff2',
    variable: '--font-commit-mono',
});

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en">
            <body className={CommitMono.variable}>{children}</body>
        </html>
    );
}
