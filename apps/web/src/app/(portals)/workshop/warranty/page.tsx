import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { WorkshopStatusBadge } from '@/components/workshop/workshop-status-badge';
import { WorkshopTable } from '@/components/workshop/workshop-table';
import { Card, SectionHeader } from '@/components/ui/card';
import { formatINR } from '@/lib/formatters';
import { warrantyClaims } from '@/lib/fixtures/workshop';

export default function WorkshopWarrantyPage() {
  const pendingValue = warrantyClaims
    .filter((claim) => claim.status !== 'ready')
    .reduce((sum, claim) => sum + claim.amount, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Workshop / Warranty"
        title="Warranty claim queue"
        description="OEM warranty claims with component, ageing, approval status, job-card link, and claim value."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-[#171325] text-[#F1EEFB]">
          <ShieldCheck className="size-8 text-[#7C3AED]" />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#F1EEFB]/58">Open claims</p>
          <p className="mt-2 font-display text-5xl font-semibold">{warrantyClaims.length}</p>
          <p className="mt-2 text-sm text-[#F1EEFB]/72">Warranty desk queue</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Pending value</p>
          <p className="mt-4 font-display text-4xl font-semibold">{formatINR(pendingValue)}</p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Awaiting OEM action</p>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">Average ageing</p>
          <p className="mt-4 font-display text-4xl font-semibold">
            {Math.round(warrantyClaims.reduce((sum, claim) => sum + claim.ageingDays, 0) / warrantyClaims.length)}d
          </p>
          <p className="mt-2 text-sm font-bold text-[#7C3AED]">Target under 7 days</p>
        </Card>
      </div>

      <WorkshopTable title="Claims list" description="Warranty claims prepared for OEM integration, settlement, and audit trails.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Claim</th>
              <th className="px-5 py-4">Customer / Vehicle</th>
              <th className="px-5 py-4">Component</th>
              <th className="px-5 py-4">OEM reference</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Ageing</th>
              <th className="px-5 py-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {warrantyClaims.map((claim) => (
              <tr key={claim.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{claim.id}</p>
                  <Link href={`/workshop/job-cards/${claim.jobCardId}`} className="mt-1 block text-xs font-bold text-[#7C3AED]">
                    {claim.jobCardId}
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <p className="font-semibold">{claim.customer}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{claim.vehicle}</p>
                </td>
                <td className="px-5 py-4 text-muted-foreground">{claim.component}</td>
                <td className="px-5 py-4">{claim.oemReference}</td>
                <td className="px-5 py-4">
                  <WorkshopStatusBadge status={claim.status} />
                </td>
                <td className="px-5 py-4 text-right font-bold">{claim.ageingDays}d</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(claim.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </WorkshopTable>
    </div>
  );
}
