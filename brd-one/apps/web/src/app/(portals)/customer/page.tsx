import { FileText, MessageSquareWarning, Star, TimerReset } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { customerPortal } from '@/lib/fixtures/customer';

export default function CustomerPortalPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Customer portal"
        title={`Welcome, ${customerPortal.customer}`}
        description="A polished self-service view for booking status, documents, NPS, complaints, and proactive delivery communication."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <Card className="bg-[#0B3D3A] text-[#F4EBDD]">
          <TimerReset className="size-9 text-[#B87333]" />
          <p className="mt-6 text-sm uppercase tracking-[0.24em] text-[#F4EBDD]/58">
            {customerPortal.bookingId}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold">{customerPortal.vehicle}</h2>
          <p className="mt-3 text-xl font-bold text-[#B87333]">{customerPortal.status}</p>
          <div className="mt-8 h-3 rounded-full bg-white/10">
            <div
              className="h-3 rounded-full bg-[#B87333]"
              style={{ width: `${customerPortal.completion}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-[#F4EBDD]/64">{customerPortal.completion}% complete</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <Star className="size-7 text-[#B87333]" />
            <h2 className="font-display text-2xl font-semibold">NPS pulse</h2>
          </div>
          <p className="mt-6 font-display text-6xl font-semibold">{customerPortal.nps.score}/10</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{customerPortal.nps.note}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <FileText className="size-7 text-[#B87333]" />
            <h2 className="font-display text-2xl font-semibold">Documents</h2>
          </div>
          <div className="mt-5 divide-y divide-border">
            {customerPortal.documents.map((document) => (
              <div key={document.name} className="flex items-center justify-between py-4">
                <span className="font-semibold">{document.name}</span>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-muted-foreground">
                  {document.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <MessageSquareWarning className="size-7 text-[#B87333]" />
            <h2 className="font-display text-2xl font-semibold">Complaints and recovery</h2>
          </div>
          <div className="mt-5 space-y-3">
            {customerPortal.complaints.map((complaint) => (
              <div key={complaint.id} className="rounded-3xl bg-secondary/55 p-4">
                <p className="text-sm font-bold text-[#B87333]">{complaint.id}</p>
                <p className="mt-2 font-semibold">{complaint.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{complaint.status}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
