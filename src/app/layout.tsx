import type { Metadata } from 'next';
import './globals.css';
import { TopBar, MainNav } from '@/components/nav';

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
      <body className="bg-zinc-950 text-white antialiased">
        <TopBar />
        <MainNav />
        <main>{children}</main>
      </body>
    </html>
  );
}
