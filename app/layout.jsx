import './globals.css';
import Symbols from '@/components/Symbols';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';

export const metadata = {
    icons: { shortcut: '/assets/muslimah.png' },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="scroll-smooth scroll-pt-16" data-scroll-behavior="smooth">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Poppins:wght@400;500;600;700&family=Lora:wght@400;700&display=swap" />
            </head>
            <body className="page-gradient min-h-screen font-sans text-base text-ink antialiased">
                <Symbols />
                <Header />
                {children}
                <Footer />
                <Effects />
            </body>
        </html>
    );
}
