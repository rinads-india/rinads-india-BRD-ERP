'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  BarChart3,
  Banknote,
  Bot,
  Building2,
  CalendarCheck2,
  CarFront,
  ClipboardList,
  CreditCard,
  Gauge,
  Headphones,
  LayoutDashboard,
  Laptop,
  Lightbulb,
  LineChart,
  Megaphone,
  PackageCheck,
  Search,
  ShieldCheck,
  ShieldAlert,
  ShoppingCart,
  Target,
  UserCheck,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { BrdMark } from '@/components/brand/brd-logo';
import { cn } from '@/lib/utils';
import { useUiStore } from '@/stores/ui-store';

const sections = [
  {
    title: 'Command',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'Executive', href: '/executive', icon: Gauge },
      { label: 'Sales desk', href: '/sales', icon: LayoutDashboard },
      { label: 'Leads', href: '/sales/leads', icon: ClipboardList },
    ],
  },
  {
    title: 'AI',
    items: [
      { label: 'Command Center', href: '/ai', icon: Bot },
      { label: 'RAG', href: '/ai/rag', icon: Search },
      { label: 'Lead Scoring', href: '/ai/lead-scoring', icon: Target },
      { label: 'Allocation', href: '/ai/allocation', icon: CarFront },
      { label: 'Churn', href: '/ai/churn', icon: ShieldAlert },
      { label: 'Forecasts', href: '/ai/forecasts', icon: LineChart },
      { label: 'Anomalies', href: '/ai/anomalies', icon: AlertTriangle },
      { label: 'Recommendations', href: '/ai/recommendations', icon: Lightbulb },
    ],
  },
  {
    title: 'Enterprise',
    items: [
      { label: 'Admin', href: '/admin', icon: ShieldCheck },
      { label: 'Org hierarchy', href: '/admin', icon: Building2 },
      { label: 'Customers', href: '/sales/customers/CUS-10248', icon: UsersRound },
      { label: 'Bookings', href: '/sales/bookings', icon: CarFront },
    ],
  },
  {
    title: 'Workshop',
    items: [
      { label: 'Dashboard', href: '/workshop', icon: Wrench },
      { label: 'Appointments', href: '/workshop/appointments', icon: CalendarCheck2 },
      { label: 'Job Cards', href: '/workshop/job-cards', icon: ClipboardList },
      { label: 'Bays', href: '/workshop/bays', icon: Gauge },
      { label: 'Warranty', href: '/workshop/warranty', icon: ShieldCheck },
    ],
  },
  {
    title: 'Marketing',
    items: [
      { label: 'Dashboard', href: '/marketing', icon: Megaphone },
      { label: 'Campaigns', href: '/marketing/campaigns', icon: ClipboardList },
      { label: 'Events', href: '/marketing/events', icon: CalendarCheck2 },
      { label: 'Attribution', href: '/marketing/attribution', icon: BarChart3 },
    ],
  },
  {
    title: 'HR',
    items: [
      { label: 'Dashboard', href: '/hr', icon: UsersRound },
      { label: 'Employees', href: '/hr/employees', icon: UserCheck },
      { label: 'Attendance', href: '/hr/attendance', icon: CalendarCheck2 },
      { label: 'Payroll', href: '/hr/payroll', icon: Banknote },
      { label: 'Recruitment', href: '/hr/recruitment', icon: ClipboardList },
    ],
  },
  {
    title: 'Procurement',
    items: [
      { label: 'Dashboard', href: '/procurement', icon: ShoppingCart },
      { label: 'Vendors', href: '/procurement/vendors', icon: Building2 },
      { label: 'Requisitions', href: '/procurement/requisitions', icon: ClipboardList },
      { label: 'Orders', href: '/procurement/orders', icon: ShoppingCart },
      { label: 'GRN', href: '/procurement/grn', icon: PackageCheck },
      { label: 'Payments', href: '/procurement/payments', icon: CreditCard },
    ],
  },
  {
    title: 'Assets',
    items: [
      { label: 'Dashboard', href: '/assets', icon: Building2 },
      { label: 'Register', href: '/assets/register', icon: ClipboardList },
      { label: 'Demo fleet', href: '/assets/demo-fleet', icon: CarFront },
      { label: 'Facilities', href: '/assets/facilities', icon: Wrench },
      { label: 'IT assets', href: '/assets/it', icon: Laptop },
    ],
  },
  {
    title: 'Experience',
    items: [
      { label: 'Customer portal', href: '/customer', icon: Headphones },
      { label: 'KPIs', href: '/executive', icon: BarChart3 },
    ],
  },
];

function Brand({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 rounded-3xl px-2 py-3">
      <BrdMark className="size-11" />
      <div className={cn('min-w-0 transition-opacity', collapsed && 'opacity-0')}>
        <p className="font-display text-xl font-bold leading-none tracking-tight">BRD CAR WORLD</p>
        <p className="mt-1 whitespace-nowrap text-[0.62rem] uppercase tracking-[0.14em] text-[#F1EEFB]/50">
          Automotive Enterprise OS
        </p>
      </div>
    </Link>
  );
}

function NavSections({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="mt-8 space-y-7">
      {sections.map((section) => (
        <div key={section.title}>
          <p
            className={cn(
              'mb-3 px-3 text-[0.68rem] font-bold uppercase tracking-[0.22em] text-[#F1EEFB]/45',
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
                  onClick={onNavigate}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-[#F1EEFB]/74 transition hover:bg-white/10 hover:text-white',
                    active && 'bg-[#7C3AED] text-white shadow-lg shadow-black/10',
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
  );
}

export function Sidebar() {
  const collapsed = useUiStore((state) => state.sidebarCollapsed);
  const mobileNavOpen = useUiStore((state) => state.mobileNavOpen);
  const setMobileNavOpen = useUiStore((state) => state.setMobileNavOpen);

  useEffect(() => {
    if (!mobileNavOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileNavOpen, setMobileNavOpen]);

  return (
    <>
      <motion.aside
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1, width: collapsed ? 92 : 284 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="sticky top-0 hidden h-screen shrink-0 border-r border-white/20 bg-[#171325] p-4 text-[#F1EEFB] shadow-command lg:block"
      >
        <Brand collapsed={collapsed} />
        <NavSections collapsed={collapsed} />
      </motion.aside>

      <AnimatePresence>
        {mobileNavOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 bg-[#171325]/55 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
            />
            <motion.aside
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="relative flex h-full w-[min(88vw,20rem)] flex-col border-r border-white/20 bg-[#171325] p-4 text-[#F1EEFB] shadow-command"
            >
              <div className="flex items-start justify-between gap-3">
                <Brand />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileNavOpen(false)}
                  className="mt-2 grid size-10 place-items-center rounded-full bg-white/10 text-[#F1EEFB] transition hover:bg-white/15"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto pb-8">
                <NavSections onNavigate={() => setMobileNavOpen(false)} />
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
