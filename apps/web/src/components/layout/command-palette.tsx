'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { useUiStore } from '@/stores/ui-store';

const commands = [
  { label: 'Open dashboard', href: '/dashboard', tag: 'Home' },
  { label: 'Open executive dashboard', href: '/executive', tag: 'KPI' },
  { label: 'Review high-intent leads', href: '/sales/leads', tag: 'Sales' },
  { label: 'Open customer 360', href: '/sales/customers/CUS-10248', tag: 'CRM' },
  { label: 'Inspect booking lifecycle', href: '/sales/bookings/BK-2407-0441', tag: 'Booking' },
  { label: 'Manage tenant hierarchy', href: '/admin', tag: 'Admin' },
];

export function CommandPalette() {
  const open = useUiStore((state) => state.commandOpen);
  const setOpen = useUiStore((state) => state.setCommandOpen);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-start bg-[#0D0A16]/45 px-4 pt-24 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: -20, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -16, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mx-auto w-full max-w-2xl overflow-hidden rounded-[1.6rem] border border-white/20 bg-card shadow-command"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Search className="size-5 text-[#7C3AED]" />
              <input
                autoFocus
                placeholder="Search BRD CAR WORLD commands, customers, bookings..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="p-2">
              {commands.map((command) => (
                <Link
                  key={command.label}
                  href={command.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition hover:bg-secondary"
                >
                  {command.label}
                  <span className="rounded-full bg-[#7C3AED]/12 px-2 py-1 text-xs text-[#7C3AED]">
                    {command.tag}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
