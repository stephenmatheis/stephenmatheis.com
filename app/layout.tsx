import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Hooks } from '@/components/Hooks';
import './globals.scss';
import { CommandPalette } from '@/components/CommandPalette';

export const metadata: Metadata = {
    title: '# Stephen Matheis',
    description: 'My website.',
    icons: {
        icon: '/favicons/light/frame-0.svg',
    },
};

const DepartureMono = localFont({
    src: './fonts/DepartureMono-Regular.woff2',
    variable: '--font-departure-mono',
});

const CommitMono = localFont({
    src: './fonts/CommitMono VariableFont.woff2',
    variable: '--font-commit-mono',
});

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en">
            <body className={`${DepartureMono.variable} ${CommitMono.variable}`}>
                {children}
                <CommandPalette />
                <Hooks />
            </body>
        </html>
    );
}
