import { type Metadata } from 'next';
import './globals.css';
import { inter } from '@/lib/fonts';
import { Background } from '@/components/Background';
import { Navbar } from '@/components/nav/navbar';

export const metadata: Metadata = {
  title: 'Route Handlers',
  description: 'Practicing Route Handle with NextJs',
  icons: {
    icon: '/assets/favicon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={inter.className}>
      <body>
        <Navbar />
        <Background />
        {children}
      </body>
    </html>
  );
}
