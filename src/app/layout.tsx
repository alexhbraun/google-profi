import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { CookieConsentBanner } from '@/components/cookie-consent-banner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['400', '600', '800'],
});

export const metadata: Metadata = {
  title: 'GooglePro Booster',
  description: 'Mehr Kunden von Google – ohne einen Cent für Werbung',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${poppins.variable}`}>
       <head>
        <link rel="preconnect" href="https://ik.imagekit.io" />
       </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
