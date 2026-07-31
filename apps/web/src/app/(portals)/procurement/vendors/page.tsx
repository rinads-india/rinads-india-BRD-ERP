import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { vendors } from '@/lib/fixtures/procurement';

export default function ProcurementVendorsPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Procurement / Vendors"
        title="Vendor master"
        description="Vendor register with category, GSTIN, city, rating, outstanding balance, owner, and onboarding status."
      />

      <DataTableShell title="Vendor register" description="Production-shaped vendor rows ready for procurement domain adapters.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Vendor</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">GSTIN</th>
              <th className="px-5 py-4">Owner</th>
              <th className="px-5 py-4 text-right">Rating</th>
              <th className="px-5 py-4 text-right">Outstanding</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{vendor.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{vendor.id} · {vendor.city}</p>
                </td>
                <td className="px-5 py-4">{vendor.category}</td>
                <td className="px-5 py-4 text-muted-foreground">{vendor.gstin}</td>
                <td className="px-5 py-4">{vendor.owner}</td>
                <td className="px-5 py-4 text-right font-bold">{vendor.rating.toFixed(1)}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(vendor.outstanding)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
