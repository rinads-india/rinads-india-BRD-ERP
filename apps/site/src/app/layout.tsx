import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import type { ReactNode } from 'react';
import { MobileActionBar } from '@/components/layout/mobile-action-bar';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import './globals.css';

const ui = DM_Sans({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
});

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BRD Car World Limited | Maruti Suzuki ARENA & NEXA Dealer, Kerala',
  description:
    'BRD Car World Limited — Royal Platinum Dealer of Maruti Suzuki India Limited since 2009. Explore ARENA & NEXA cars, True Value pre-owned, Commercial vehicles, service booking, finance, and insurance across Thrissur, Ernakulam, and Palakkad.',
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${ui.variable} ${display.variable} pb-16 font-sans antialiased xl:pb-0`}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
