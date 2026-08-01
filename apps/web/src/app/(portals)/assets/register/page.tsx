import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { formatINR } from '@/lib/formatters';
import { fixedAssets } from '@/lib/fixtures/assets';

export default function AssetsRegisterPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Assets / Register"
        title="Fixed asset register"
        description="Asset master with tag, category, branch, custodian, acquisition value, book value, insurance due, and status."
      />

      <DataTableShell title="Asset register" description="Production-shaped fixed asset seed rows for finance and facilities integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Asset</th>
              <th className="px-5 py-4">Category</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Custodian</th>
              <th className="px-5 py-4 text-right">Gross</th>
              <th className="px-5 py-4 text-right">Book</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {fixedAssets.map((asset) => (
              <tr key={asset.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{asset.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{asset.assetTag} · due {asset.insuranceDue}</p>
                </td>
                <td className="px-5 py-4">{asset.category}</td>
                <td className="px-5 py-4 text-muted-foreground">{asset.branch}</td>
                <td className="px-5 py-4">{asset.custodian}</td>
                <td className="px-5 py-4 text-right">{formatINR(asset.acquisitionValue)}</td>
                <td className="px-5 py-4 text-right font-bold">{formatINR(asset.bookValue)}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#7C3AED]/12 px-3 py-1 text-xs font-bold text-[#7C3AED]">
                    {asset.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataTableShell>
    </div>
  );
}
