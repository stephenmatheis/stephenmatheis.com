import { Footer } from '@/components/Footer';

export default function Page({ children }: LayoutProps<'/'>) {
    return (
        <main>
            {children}
            <Footer />
        </main>
    );
}
