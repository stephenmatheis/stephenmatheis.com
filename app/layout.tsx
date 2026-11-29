import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Hooks } from '@/components/Hooks';
import './globals.scss';

export const metadata: Metadata = {
    title: '# Stephen Matheis',
    description: 'My website.',
    icons: {
        icon: '/favicons/light/frame-0.svg',
    },
};

const mono = localFont({
    src: './fonts/DepartureMono-Regular.woff2',
    variable: '--font-mono',
});

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en">
            <body className={mono.variable}>
                {children}
                <Hooks />
            </body>
        </html>
    );
}
