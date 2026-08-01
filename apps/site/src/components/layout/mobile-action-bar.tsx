'use client';

import { MapPin, Menu, Phone, ShipWheel } from 'lucide-react';
import Link from 'next/link';
import { CUSTOMER_CARE_NUMBER } from '@/lib/nav';

const actions = [
  { label: 'Get Direction', icon: MapPin, href: '/contact', tone: 'text-arena-red' },
  { label: 'Test Drive', icon: ShipWheel, href: '/contact#test-drive', tone: 'text-nexa-blue' },
  { label: 'Menu', icon: Menu, href: '/new-cars', tone: 'text-navy' },
  { label: 'Call us', icon: Phone, href: `tel:${CUSTOMER_CARE_NUMBER.replace(/\s/g, '')}`, tone: 'text-arena-red' },
];

export function MobileActionBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 backdrop-blur xl:hidden">
      <div className="grid grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-1 py-2.5 text-center"
            >
              <Icon className={`size-5 ${action.tone}`} />
              <span className="text-[0.65rem] font-bold text-navy/80">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
