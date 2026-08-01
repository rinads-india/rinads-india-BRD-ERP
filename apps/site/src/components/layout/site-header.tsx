'use client';

import { Menu, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BrdBadge } from '@/components/brand/brd-badge';
import { LinkButton } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CUSTOMER_CARE_NUMBER, primaryNav } from '@/lib/nav';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="hidden bg-navy text-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2 text-xs">
          <p className="font-semibold uppercase tracking-[0.18em] text-white/70">
            Authorised Maruti Suzuki Dealer &middot; Royal Platinum Partner since 2009
          </p>
          <a href={`tel:${CUSTOMER_CARE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-2 font-bold">
            <Phone className="size-3.5 text-arena-red-light" />
            {CUSTOMER_CARE_NUMBER}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="shrink-0">
          <BrdBadge className="h-11 sm:h-14" />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap rounded-full px-3 py-2 text-[0.83rem] font-bold transition',
                  active ? 'bg-arena-red text-white' : 'text-navy/75 hover:bg-navy/5 hover:text-navy',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LinkButton href="/book-a-service" variant="outline" size="sm">
            Book a Service
          </LinkButton>
          <LinkButton href="/contact" variant="primary" size="sm">
            Book a Test Drive
          </LinkButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid size-10 place-items-center rounded-full border border-border xl:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5 text-navy" />
        </button>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[60] bg-white xl:hidden">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <p className="font-display text-xl font-bold text-navy">Menu</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid size-10 place-items-center rounded-full border border-border"
              aria-label="Close menu"
            >
              <X className="size-5 text-navy" />
            </button>
          </div>
          <nav className="flex flex-col divide-y divide-border">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-5 py-4 text-base font-bold text-navy"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="p-5">
            <LinkButton href="/contact" variant="primary" className="w-full" onClick={() => setOpen(false)}>
              Book a Test Drive
            </LinkButton>
          </div>
        </div>
      ) : null}
    </header>
  );
}
