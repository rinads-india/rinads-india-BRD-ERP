import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt } from '@/lib/auth';
import { contextFromAuth, getCompositionRoot } from '@/server/composition-root';

type ResourceName = 'leads' | 'bookings' | 'customers' | 'complaints';

const writeBodySchema = z.object({
  data: z.record(z.string(), z.unknown()).default({}),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

function serialize(value: unknown): unknown {
  if (typeof value === 'bigint') {
    return value.toString();
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  if (Array.isArray(value)) {
    return value.map((item) => serialize(item));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, serialize(entry)]),
    );
  }

  return value;
}

function ok(data: unknown, meta?: Record<string, unknown>, init?: ResponseInit) {
  return Response.json(
    {
      ok: true,
      data: serialize(data),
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

function applicationError(error: unknown) {
  if (error instanceof z.ZodError) {
    return validationError(error);
  }

  return Response.json(
    {
      ok: false,
      error: {
        code: 'APPLICATION_ERROR',
        message: error instanceof Error ? error.message : 'Unexpected application error',
      },
    },
    { status: 500 },
  );
}

function listResource(resource: ResourceName, context: ReturnType<typeof contextFromAuth>) {
  const root = getCompositionRoot();

  switch (resource) {
    case 'leads':
      return root.listLeads(context);
    case 'bookings':
      return root.listBookings(context);
    case 'customers':
      return root.listCustomers(context);
    case 'complaints':
      return root.listComplaints(context);
  }
}

function createResource(
  resource: ResourceName,
  context: ReturnType<typeof contextFromAuth>,
  data: Record<string, unknown>,
) {
  const root = getCompositionRoot();

  switch (resource) {
    case 'leads':
      return root.createLead(context, data);
    case 'bookings':
      return root.createBooking(context, data);
    case 'customers':
      return root.createCustomer(context, data);
    case 'complaints':
      return root.raiseComplaint(context, data);
  }
}

export async function handleResourceGet(request: NextRequest, resource: ResourceName) {
  const auth = await requireJwt(request);

  if (auth instanceof Response) {
    return auth;
  }

  const context = contextFromAuth(auth);

  return ok(listResource(resource, context), {
    domain: resource,
    principal: auth.subject,
    tenantId: auth.tenantId,
  });
}

export async function handleResourcePost(request: NextRequest, resource: ResourceName) {
  const auth = await requireJwt(request);

  if (auth instanceof Response) {
    return auth;
  }

  const json = await request.json().catch(() => ({}));
  const parsedBody = writeBodySchema.safeParse(json);

  if (!parsedBody.success) {
    return validationError(parsedBody.error);
  }

  const idempotencyKey = request.headers.get('idempotency-key');
  const context = contextFromAuth(auth);

  try {
    const created = await createResource(resource, context, parsedBody.data.data);

    return ok(
      created,
      {
        domain: resource,
        idempotencyKey: idempotencyKey ?? null,
        idempotent: Boolean(idempotencyKey),
        principal: auth.subject,
        tenantId: auth.tenantId,
      },
      { status: 202 },
    );
  } catch (error) {
    return applicationError(error);
  }
}
