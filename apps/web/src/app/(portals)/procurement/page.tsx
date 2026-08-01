import Link from 'next/link';
import { ArrowRight, ClipboardCheck, ClipboardList, CreditCard, PackageCheck, ShoppingCart } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { KpiCard } from '@/components/ui/kpi-card';
import { formatINR } from '@/lib/formatters';
import { procurementKpis, purchaseOrders, purchaseRequisitions, vendors } from '@/lib/fixtures/procurement';

const modules = [
  { title: 'Vendors', href: '/procurement/vendors', icon: ClipboardList, copy: 'Vendor onboarding, GST, category, rating, and payables.' },
  { title: 'Requisitions', href: '/procurement/requisitions', icon: ClipboardCheck, copy: 'Purchase requests, approvals, required-by dates, and conversion.' },
  { title: 'Orders', href: '/procurement/orders', icon: ShoppingCart, copy: 'Purchase orders, expected delivery, partial receipt, and closure.' },
  { title: 'GRN', href: '/procurement/grn', icon: PackageCheck, copy: 'Goods receipt, QC status, invoice matching, and variance.' },
  { title: 'Payments', href: '/procurement/payments', icon: CreditCard, copy: 'Vendor invoice due dates, hold flags, and payout ownership.' },
];

export default function ProcurementDashboardPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement portal"
        title="Purchase-to-pay control desk"
        description="Open PRs, open POs, pending GRNs, and vendor payables for BRD Group back-office procurement."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {procurementKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {modules.map((module) => {
          const Icon = module.icon;

          return (
            <Link key={module.title} href={module.href}>
              <Card className="h-full transition hover:-translate-y-1 hover:border-[#7C3AED]/45">
                <Icon className="size-7 text-[#7C3AED]" />
                <h2 className="mt-5 font-display text-2xl font-semibold">{module.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{module.copy}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#7C3AED]">
                  Open workspace <ArrowRight className="size-4" />
                </span>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <DataTableShell title="Open purchase orders" description="PO rows ready for purchase order domain persistence and vendor workflows.">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4">PO</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Branch</th>
                <th className="px-5 py-4 text-right">Amount</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {purchaseOrders.filter((order) => order.status !== 'closed').map((order) => (
                <tr key={order.id} className="hover:bg-secondary/35">
                  <td className="px-5 py-4 font-bold">{order.id}</td>
                  <td className="px-5 py-4">{order.vendor}</td>
                  <td className="px-5 py-4 text-muted-foreground">{order.branch}</td>
                  <td className="px-5 py-4 text-right font-bold">{formatINR(order.amount)}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataTableShell>

        <div className="space-y-6">
          <Card className="bg-[#171325] text-[#F1EEFB]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Open PR value</p>
            <p className="mt-2 font-display text-5xl font-semibold">
              {formatINR(purchaseRequisitions.filter((pr) => pr.status !== 'converted').reduce((sum, pr) => sum + pr.amount, 0))}
            </p>
            <p className="mt-3 text-sm leading-6 text-[#F1EEFB]/72">Approval and conversion queue value.</p>
          </Card>
          <Card>
            <h2 className="font-display text-2xl font-semibold">Vendor pulse</h2>
            <div className="mt-5 space-y-4">
              {vendors.slice(0, 3).map((vendor) => (
                <div key={vendor.id} className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-muted-foreground">{vendor.name}</span>
                  <span className="font-bold text-[#171325] dark:text-[#F1EEFB]">{vendor.rating.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
