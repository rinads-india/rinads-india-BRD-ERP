'use client';

import { Command, Menu, Moon, Search, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth-store';
import { useUiStore } from '@/stores/ui-store';

export function PortalHeader() {
  const user = useAuthStore((state) => state.user);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const toggleMobileNav = useUiStore((state) => state.toggleMobileNav);
  const setCommandOpen = useUiStore((state) => state.setCommandOpen);
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/82 px-4 py-3 backdrop-blur-xl md:px-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={toggleMobileNav}
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="hidden lg:inline-flex"
            onClick={toggleSidebar}
            aria-label="Collapse sidebar"
          >
            <Menu className="size-5" />
          </Button>
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden min-w-[340px] items-center justify-between rounded-full border border-border bg-card/85 px-4 py-2.5 text-sm text-muted-foreground shadow-sm transition hover:border-[#7C3AED]/50 md:flex"
          >
            <span className="flex items-center gap-2">
              <Search className="size-4" />
              Search leads, bookings, customers...
            </span>
            <span className="flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-[0.68rem] font-bold">
              <Command className="size-3" /> K
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            <Sun className="size-4 dark:hidden" />
            <Moon className="hidden size-4 dark:block" />
          </Button>
          <div className="hidden text-right md:block">
            <p className="text-sm font-bold">{user?.name}</p>
            <p className="text-xs text-muted-foreground">
              {user?.role} · {user?.branch}
            </p>
          </div>
          <div className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-sm font-bold text-white">
            AM
          </div>
        </div>
      </div>
    </header>
  );
}
