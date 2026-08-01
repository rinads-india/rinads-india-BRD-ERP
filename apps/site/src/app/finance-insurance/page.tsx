import type { Metadata } from 'next';
import { FileCheck2, Landmark, ShieldCheck, Smartphone, UploadCloud, UserCheck } from 'lucide-react';
import { Container, SectionHeading } from '@/components/ui/section';
import { EmiCalculator } from './emi-calculator';
import { InsuranceForm } from './insurance-form';

export const metadata: Metadata = {
  title: 'Finance & Insurance | BRD Car World Limited',
};

const financeReasons = [
  { icon: FileCheck2, label: 'Pre-approved loans' },
  { icon: Landmark, label: 'Multiple financiers' },
  { icon: Smartphone, label: 'Custom generated loans' },
  { icon: UploadCloud, label: 'Loan status tracking' },
];

const financeSteps = [
  { step: '01', title: 'Verify your details', copy: 'Share basic KYC and income details for a soft eligibility check.' },
  { step: '02', title: 'Select the best offer', copy: 'Compare offers from 12+ financiers and pick the best rate.' },
  { step: '03', title: 'Upload your documents', copy: 'Upload PAN, address proof, and income proof securely online.' },
  { step: '04', title: 'Get verified & disbursed', copy: 'Our finance desk verifies documents and disburses the loan.' },
];

export default function FinanceInsurancePage() {
  return (
    <div>
      <section className="bg-navy py-14 text-white">
        <Container>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white/80">
            Smart Finance &middot; Insurance
          </span>
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Finance and insure your car in a few clicks.
          </h1>
          <p className="mt-4 max-w-xl text-white/70">
            The simplest way to finance your Maruti Suzuki, and renew or transfer insurance without visiting
            the showroom.
          </p>
        </Container>
      </section>

      <section id="emi-anchor" className="py-14">
        <Container>
          <SectionHeading eyebrow="Why BRD Smart Finance?" title="The simplest way to finance your car" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {financeReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.label} className="flex flex-col items-center gap-3 rounded-3xl border border-border bg-white p-6 text-center shadow-card">
                  <Icon className="size-8 text-arena-red" />
                  <p className="text-sm font-bold text-navy">{reason.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading eyebrow="4 Simple Steps" title="Finance your car the easy way" />
              <div className="mt-6 space-y-4">
                {financeSteps.map((item) => (
                  <div key={item.step} className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-card">
                    <span className="font-display text-2xl font-bold text-arena-red/30">{item.step}</span>
                    <div>
                      <p className="font-bold text-navy">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.copy}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div id="emi">
              <EmiCalculator />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-muted/60 py-14">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              tone="blue"
              eyebrow="Insurance"
              title="Renew, transfer, or claim — all online"
              description="Fill in your policy and vehicle details, and our insurance desk will get back with the best renewal quote."
            />
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-5 shadow-card">
              <ShieldCheck className="size-8 shrink-0 text-nexa-blue" />
              <p className="text-sm text-muted-foreground">
                Zero-depreciation, comprehensive, and third-party covers available through our authorised
                insurance partners.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-5 shadow-card">
              <UserCheck className="size-8 shrink-0 text-nexa-blue" />
              <p className="text-sm text-muted-foreground">
                Cashless claim assistance at any BRD Car World body shop across Thrissur, Ernakulam, and
                Palakkad.
              </p>
            </div>
          </div>

          <InsuranceForm />
        </Container>
      </section>
    </div>
  );
}
