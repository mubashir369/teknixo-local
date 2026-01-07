import type { Metadata } from 'next';
import './globals.css';
import { TopBar, MainNav } from '@/components/nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Teknixo - Computer & CCTV Accessories',
  description: 'Retail & wholesale computer and CCTV accessories.',
  themeColor: '#1E40AF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
    <body>
  <TopBar />
  <MainNav />
  <main>{children}</main>
  <Footer />
</body>
    </html>
  );
}
