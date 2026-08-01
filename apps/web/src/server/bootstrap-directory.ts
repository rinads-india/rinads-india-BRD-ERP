import type { BranchId, TenantId, UserId } from '@brd-one/shared';

export type BootstrapUser = {
  readonly tenantId: TenantId;
  readonly tenantSlug: string;
  readonly tenantName: string;
  readonly userId: UserId;
  readonly email: string;
  readonly displayName: string;
  readonly roleLabel: string;
  readonly roles: readonly string[];
  readonly branchIds: readonly BranchId[];
  readonly branchName: string;
  readonly passwordHash: string;
  readonly totpSecret: string;
  readonly totpSetupUrl: string;
};

export const normalizeTenantSlug = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const bootstrapTotpSecret = 'JBSWY3DPEHPK3PXP';

const bootstrapTotpSetupUrl = `otpauth://totp/${encodeURIComponent(
  'BRD CAR WORLD:dealer.principal@brdgroup.in',
)}?secret=${bootstrapTotpSecret}&issuer=${encodeURIComponent('BRD CAR WORLD')}`;

// Offline/dev bootstrap directory only. Production auth is backed by the
// database directory and must not rely on these deterministic records.
export const bootstrapUsers: readonly BootstrapUser[] = [
  {
    tenantId: '00000000-0000-4000-8000-000000000001' as TenantId,
    tenantSlug: 'brd-group',
    tenantName: 'BRD Group',
    userId: '00000000-0000-4000-8000-000000000101' as UserId,
    email: 'dealer.principal@brdgroup.in',
    displayName: 'Ananya Menon',
    roleLabel: 'Dealer Principal',
    roles: ['dealer.principal', 'tenant.admin', 'sales.admin'],
    branchIds: ['00000000-0000-4000-8000-000000000201' as BranchId],
    branchName: 'NEXA Kokkalai',
    // Known demo password: "DemoPass123!" (offline bootstrap directory only).
    passwordHash:
      '$argon2id$v=19$m=19456,t=2,p=1$9XvgMFNqMVe79GZj9f3tFQ$4ykxMyNUnv+hAHRZJiEJ5elmYNGMMskG7JfXDD1sd2I',
    totpSecret: bootstrapTotpSecret,
    totpSetupUrl: bootstrapTotpSetupUrl,
  },
];

export const findBootstrapUser = (tenantSlug: string, email: string): BootstrapUser | undefined => {
  const normalizedTenantSlug = normalizeTenantSlug(tenantSlug);
  const normalizedEmail = email.trim().toLowerCase();

  return bootstrapUsers.find(
    (user) => user.tenantSlug === normalizedTenantSlug && user.email.toLowerCase() === normalizedEmail,
  );
};
