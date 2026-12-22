import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Inter, Rethink_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LgpdBanner } from '@/components/LgpdBanner';
import { CbiLeadModal } from '@/components/CbiLeadModal';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
});

const rethink = Rethink_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-rethink',
});

export const metadata: Metadata = {
  title: 'Bond & Partners Brasil | Segundo Passaporte, Cidadania por Investimento e Negócios Globais',
  description:
    'Assessoria especializada para brasileiros na obtenção de segundo passaporte em Vanuatu, Turquia e São Tomé & Príncipe, além de estruturação internacional de negócios.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${rethink.variable}`}>
      <body className="bg-[#001429] text-[#FAFAFA] font-sans antialiased selection:bg-gold-gradient selection:text-[#353535]">
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <main className="min-h-screen">{children}</main>
        <Footer />
        <LgpdBanner />
        <CbiLeadModal />
      </body>
    </html>
  );
}
