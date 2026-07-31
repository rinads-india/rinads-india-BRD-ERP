'use client';

import { motion } from 'framer-motion';
import {
  BarChart3,
  Building2,
  CarFront,
  ClipboardList,
  Gauge,
  Headphones,
  LayoutDashboard,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/ui-store';

const sections = [
  {
    title: 'Command',
    items: [
      { label: 'Executive', href: '/executive', icon: Gauge },
      { label: 'Sales desk', href: '/sales', icon: LayoutDashboard },
      { label: 'Leads', href: '/sales/leads', icon: ClipboardList },
    ],
  },
  {
    title: 'Enterprise',
    items: [
      { label: 'Admin', href: '/admin', icon: ShieldCheck },
      { label: 'Org hierarchy', href: '/admin', icon: Building2 },
      { label: 'Customers', href: '/sales/customers/CUS-10248', icon: UsersRound },
    ],
  },
  {
    title: 'Experience',
    items: [
      { label: 'Bookings', href: '/sales/bookings/BK-2407-0441', icon: CarFront },
      { label: 'Customer portal', href: '/customer', icon: Headphones },
      { label: 'KPIs', href: '/executive', icon: BarChart3 },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useUiStore((state) => state.sidebarCollapsed);

  return (
    <motion.aside
      initial={{ x: -24, opacity: 0 }}
      animate={{ x: 0, opacity: 1, width: collapsed ? 92 : 284 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 hidden h-screen shrink-0 border-r border-white/20 bg-[#0B3D3A] p-4 text-[#F4EBDD] shadow-command lg:block"
    >
      <Link href="/" className="flex items-center gap-3 rounded-3xl px-2 py-3">
        <div className="grid size-12 place-items-center rounded-2xl border border-[#B87333]/40 bg-[#F4EBDD]/10 font-display text-xl">
          B
        </div>
        <div className={cn('transition-opacity', collapsed && 'opacity-0')}>
          <p className="font-display text-2xl font-semibold leading-none">BRD ONE</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[#F4EBDD]/58">Dealer OS</p>
        </div>
      </Link>

      <nav className="mt-8 space-y-7">
        {sections.map((section) => (
          <div key={section.title}>
            <p
              className={cn(
                'mb-3 px-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#F4EBDD]/45',
                collapsed && 'sr-only',
              )}
            >
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-[#F4EBDD]/74 transition hover:bg-white/10 hover:text-white',
                      active && 'bg-[#B87333] text-white shadow-lg shadow-black/10',
                    )}
                  >
                    <Icon className="size-5 shrink-0" />
                    <span className={cn('transition-opacity', collapsed && 'opacity-0')}>
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </motion.aside>
  );
}
