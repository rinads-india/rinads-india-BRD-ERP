import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt } from '@/lib/auth';

const waveOneDomains = [
  'tenants',
  'organizations',
  'users',
  'roles',
  'leads',
  'enquiries',
  'customers',
  'followups',
  'quotations',
  'bookings',
  'test-drives',
  'exchange',
  'vehicles',
  'allocations',
  'loans',
  'insurance',
  'rto',
  'invoices',
  'deliveries',
  'complaints',
  'psf',
  'nps',
  'workflows',
  'notifications',
  'documents',
  'audit',
] as const;

const domainSchema = z.enum(waveOneDomains);

const writeBodySchema = z.object({
  data: z.record(z.string(), z.unknown()).default({}),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

const collectionSamples: Record<(typeof waveOneDomains)[number], unknown[]> = {
  tenants: [{ id: 'brd-group', name: 'BRD Group', region: 'Kerala' }],
  organizations: [{ id: 'brd-motors', tenantId: 'brd-group', name: 'BRD Motors Pvt Ltd' }],
  users: [{ id: 'usr_001', name: 'Ananya Menon', role: 'Dealer Principal' }],
  roles: [{ id: 'role_dp', name: 'Dealer Principal', scopes: ['admin:read', 'sales:write'] }],
  leads: [{ id: 'LD-2407-1182', customer: 'Dr. Nandita Warrier', status: 'Quoted' }],
  enquiries: [{ id: 'ENQ-2407-7781', model: 'Grand Vitara', source: 'NEXA website' }],
  customers: [{ id: 'CUS-10248', name: 'Dr. Nandita Warrier', phone: '+91 98470 12345' }],
  followups: [{ id: 'FUP-4412', dueAt: '2026-07-31T16:00:00+05:30', status: 'open' }],
  quotations: [{ id: 'QT-2407-3321', amount: 2254000, status: 'sent' }],
  bookings: [{ id: 'BK-2407-0441', model: 'Fronx Turbo Alpha AT', status: 'allocation_requested' }],
  'test-drives': [{ id: 'TD-2407-2102', model: 'Jimny Alpha AT', outcome: 'hot' }],
  exchange: [{ id: 'EX-1402', model: 'Honda City VX', valuation: 520000 }],
  vehicles: [{ id: 'VIN-PENDING-441', model: 'Fronx', color: 'Opulent Red / Bluish Black' }],
  allocations: [{ id: 'ALC-9021', bookingId: 'BK-2407-0441', status: 'requested' }],
  loans: [{ id: 'LOAN-7102', lender: 'Maruti Finance', status: 'sanctioned' }],
  insurance: [{ id: 'INS-5510', provider: 'Maruti Insurance', status: 'quote_ready' }],
  rto: [{ id: 'RTO-3104', state: 'KL', status: 'documents_pending' }],
  invoices: [{ id: 'INV-DRAFT-441', status: 'draft', amount: 1486000 }],
  deliveries: [{ id: 'DLV-1904', bookingId: 'BK-2407-0441', status: 'planned' }],
  complaints: [{ id: 'CMP-1028', status: 'service_recovery' }],
  psf: [{ id: 'PSF-7742', stage: 'post_delivery_day_3', status: 'scheduled' }],
  nps: [{ id: 'NPS-2881', score: 9, channel: 'customer_portal' }],
  workflows: [{ id: 'WF-BOOKING-ALLOC', name: 'Booking allocation approval', version: 3 }],
  notifications: [{ id: 'NOT-5402', channel: 'whatsapp', status: 'queued' }],
  documents: [{ id: 'DOC-8871', type: 'address_proof', status: 'verified' }],
  audit: [{ id: 'AUD-9001', actor: 'Ananya Menon', action: 'workflow.publish' }],
};

export function domainList() {
  return waveOneDomains;
}

function ok(data: unknown, meta?: Record<string, unknown>, init?: ResponseInit) {
  return Response.json(
    {
      ok: true,
      data,
      meta: {
        apiVersion: 'v1',
        generatedAt: new Date().toISOString(),
        ...meta,
      },
    },
    init,
  );
}

function validationError(error: z.ZodError) {
  return Response.json(
    {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Request validation failed',
        issues: error.flatten(),
      },
    },
    { status: 400 },
  );
}

export async function handleDomainGet(request: NextRequest, domain: string) {
  const auth = await requireJwt(request);

  if (auth instanceof Response) {
    return auth;
  }

  const parsedDomain = domainSchema.safeParse(domain);

  if (!parsedDomain.success) {
    return validationError(parsedDomain.error);
  }

  return ok(collectionSamples[parsedDomain.data], {
    domain: parsedDomain.data,
    principal: auth.subject,
    tenantId: auth.tenantId,
  });
}

export async function handleDomainPost(request: NextRequest, domain: string) {
  const auth = await requireJwt(request);

  if (auth instanceof Response) {
    return auth;
  }

  const parsedDomain = domainSchema.safeParse(domain);

  if (!parsedDomain.success) {
    return validationError(parsedDomain.error);
  }

  const json = await request.json().catch(() => ({}));
  const parsedBody = writeBodySchema.safeParse(json);

  if (!parsedBody.success) {
    return validationError(parsedBody.error);
  }

  const idempotencyKey = request.headers.get('idempotency-key');

  return ok(
    {
      id: `${parsedDomain.data.toUpperCase()}-${Date.now()}`,
      ...parsedBody.data.data,
      status: 'accepted',
    },
    {
      domain: parsedDomain.data,
      idempotencyKey: idempotencyKey ?? null,
      idempotent: Boolean(idempotencyKey),
      principal: auth.subject,
      tenantId: auth.tenantId,
    },
    { status: 202 },
  );
}
