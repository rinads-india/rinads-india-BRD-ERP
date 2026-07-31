import { ReactNode } from 'react';
import { CommandPalette } from '@/components/layout/command-palette';
import { PortalHeader } from '@/components/layout/portal-header';
import { Sidebar } from '@/components/layout/sidebar';

export default function PortalsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <PortalHeader />
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
      <CommandPalette />
    </div>
  );
}
