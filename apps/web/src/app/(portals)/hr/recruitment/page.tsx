import { SectionHeader } from '@/components/ui/card';
import { DataTableShell } from '@/components/ui/data-table-shell';
import { recruitmentRequisitions } from '@/lib/fixtures/hr';

export default function HrRecruitmentPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="HR / Recruitment"
        title="Recruitment requisitions"
        description="Hiring demand across branches with applicants, recruiter ownership, status, openings, and target closure."
      />

      <DataTableShell title="Open requisitions" description="Hiring workflow seed rows for future ATS and offer approval integration.">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-secondary/70 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <th className="px-5 py-4">Requisition</th>
              <th className="px-5 py-4">Branch</th>
              <th className="px-5 py-4">Recruiter</th>
              <th className="px-5 py-4 text-right">Openings</th>
              <th className="px-5 py-4 text-right">Applicants</th>
              <th className="px-5 py-4">Target close</th>
              <th className="px-5 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {recruitmentRequisitions.map((requisition) => (
              <tr key={requisition.id} className="hover:bg-secondary/35">
                <td className="px-5 py-4">
                  <p className="font-bold">{requisition.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{requisition.id} · {requisition.department}</p>
                </td>
                <td className="px-5 py-4">{requisition.branch}</td>
                <td className="px-5 py-4">{requisition.recruiter}</td>
                <td className="px-5 py-4 text-right">{requisition.openings}</td>
                <td className="px-5 py-4 text-right font-bold">{requisition.applicants}</td>
                <td className="px-5 py-4 text-muted-foreground">{requisition.targetCloseDate}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-[#B87333]/12 px-3 py-1 text-xs font-bold text-[#B87333]">
                    {requisition.status.replace(/_/g, ' ')}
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
