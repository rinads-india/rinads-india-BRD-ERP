import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { itAssets } from '@/lib/fixtures/assets';

export default function AssetsItPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Assets / IT"
        title="IT asset inventory"
        description="Assigned devices, stock, repair queue, warranty end date, branch, assignee, and replacement cycle."
      />

      <DataTableShell title="IT inventory" description="Device register for endpoint ownership, repair, replacement, and warranty tracking.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Device</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Assigned to</th>
              <th className="px-5 py-4">Warranty end</th>
              <th className="px-5 py-4">Replacement</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {itAssets.map((asset) => (
              <tr key={asset.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{asset.device}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{asset.assetTag}</p>
                </td>
                <td className="px-5 py-4">{asset.branch}</td>
                <td className="px-5 py-4 text-muted-foreground">{asset.assignedTo}</td>
                <td className="px-5 py-4">{asset.warrantyEnd}</td>
                <td className="px-5 py-4">{asset.replacementCycle}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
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
