import { Building2, Flag, GitBranch, MapPin, Phone, ShieldCheck, UsersRound, Workflow } from 'lucide-react';
import { Card, SectionHeader } from '@/components/ui/card';
import { KpiCard } from '@/components/ui/kpi-card';
import { adminMetrics, auditTrail, headOfficeLocation, networkByDistrict, orgHierarchy } from '@/lib/fixtures/enterprise';

const adminModules = [
  { label: 'Tenants', icon: Building2, detail: 'BRD Group identity, billing, legal entities' },
  { label: 'Users', icon: UsersRound, detail: 'RBAC, branch scope, MFA posture' },
  { label: 'Roles', icon: ShieldCheck, detail: 'Executive, GM, sales, finance, care' },
  { label: 'Branches', icon: GitBranch, detail: 'Brand locations, cost centers, targets' },
  { label: 'Feature flags', icon: Flag, detail: 'Wave rollout controls by branch' },
  { label: 'Workflows', icon: Workflow, detail: 'Approvals, SLA policy, notifications' },
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Admin portal"
        title="Tenant, organization, role, branch, workflow, and audit governance"
        description="A clean enterprise control plane for BRD Group with hierarchy-first access controls and operational safeguards."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((metric) => (
          <KpiCard key={metric.label} label={metric.label} value={metric.value} delta={metric.delta} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#7C3AED]">
                Org hierarchy
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold">
                {'Tenant -> Company -> Brand -> Branch'}
              </h2>
            </div>
            <Building2 className="size-8 text-[#7C3AED]" />
          </div>

          <div className="mt-6 rounded-3xl bg-secondary/55 p-5">
            <p className="font-display text-2xl font-semibold">{orgHierarchy.tenant}</p>
            <div className="mt-5 space-y-5 border-l border-[#7C3AED]/30 pl-5">
              {orgHierarchy.companies.map((company) => (
                <div key={company.name}>
                  <p className="font-bold text-[#171325] dark:text-[#F1EEFB]">{company.name}</p>
                  <div className="mt-3 space-y-4 border-l border-border pl-5">
                    {company.brands.map((brand) => (
                      <div key={brand.name}>
                        <p className="text-sm font-semibold">{brand.name}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {brand.branches.map((branch) => (
                            <span
                              key={branch}
                              className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-muted-foreground"
                            >
                              {branch}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {adminModules.map((module) => {
            const Icon = module.icon;

            return (
              <Card key={module.label} className="p-4">
                <Icon className="size-6 text-[#7C3AED]" />
                <h3 className="mt-4 font-display text-xl font-semibold">{module.label}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{module.detail}</p>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#7C3AED]">Network directory</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">
              {adminMetrics[2]?.value} outlets across {networkByDistrict.length} districts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Head office: {headOfficeLocation.name} — {headOfficeLocation.address}. Primary line{' '}
              {headOfficeLocation.phones[0]}.
            </p>
          </div>
          <MapPin className="size-8 shrink-0 text-[#7C3AED]" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {networkByDistrict.map((group) => (
            <div key={group.district} className="rounded-3xl border border-border bg-secondary/40 p-4">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#171325] dark:text-[#F1EEFB]">
                {group.district}
                <span className="ml-2 font-normal text-muted-foreground">
                  {group.locations.length} outlet{group.locations.length === 1 ? '' : 's'}
                </span>
              </p>
              <div className="mt-3 space-y-3">
                {group.locations.map((location) => (
                  <div key={location.id} className="rounded-2xl bg-card p-3">
                    <p className="text-sm font-semibold">{location.name}</p>
                    <p className="mt-1 flex items-start gap-1.5 text-xs leading-5 text-muted-foreground">
                      <MapPin className="mt-0.5 size-3 shrink-0" />
                      {location.locality}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Phone className="size-3 shrink-0" />
                      {location.phones[0]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-2xl font-semibold">Audit stream</h2>
        <div className="mt-5 divide-y divide-border">
          {auditTrail.map((event) => (
            <div key={`${event.actor}-${event.time}`} className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold">{event.action}</p>
                <p className="text-sm text-muted-foreground">{event.actor}</p>
              </div>
              <span className="text-sm font-semibold text-[#7C3AED]">{event.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
