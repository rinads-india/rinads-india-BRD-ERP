import { NextRequest } from 'next/server';
import { z } from 'zod';
import { requireJwt } from '@/lib/auth';
import { contextFromAuth, getCompositionRoot } from '@/server/composition-root';

const stageSchema = z.enum([
  'booking_verification',
  'clearance_allocation',
  'invoicing_accounts',
  'insurance_rto',
  'fitment_pdi',
  'delivery',
  'closed_won',
]);

const statusSchema = z.enum(['complete', 'in_progress', 'pending', 'approved']);

const advanceSchema = z.object({
  action: z.enum(['advance', 'reopen', 'block']).default('advance'),
  actor: z
    .object({
      id: z.string().optional(),
      name: z.string().optional(),
      role: z.string().optional(),
    })
    .optional(),
});

function serialize(value: unknown): unknown {
  if (typeof value === 'bigint') return value.toString();
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map((item) => serialize(item));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, serialize(entry)]));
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

function notFound(message: string) {
  return Response.json(
    {
      ok: false,
      error: {
        code: 'NOT_FOUND',
        message,
      },
    },
    { status: 404 },
  );
}

function applicationError(error: unknown) {
  if (error instanceof z.ZodError) return validationError(error);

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

async function authenticated(request: NextRequest) {
  const auth = await requireJwt(request);
  if (auth instanceof Response) return auth;
  return {
    auth,
    context: contextFromAuth(auth),
    root: getCompositionRoot(),
  };
}

export async function handlePipelineList(request: NextRequest) {
  const session = await authenticated(request);
  if (session instanceof Response) return session;

  const { searchParams } = request.nextUrl;
  const stage = searchParams.get('stage');
  const status = searchParams.get('status');
  const filters = {
    stage: stage ? stageSchema.parse(stage) : undefined,
    status: status ? statusSchema.parse(status) : undefined,
    branch: searchParams.get('branch') ?? undefined,
    query: searchParams.get('query') ?? undefined,
  };

  try {
    const bookings = await session.root.listPipelineBookings(session.context, filters);
    return ok(bookings, {
      domain: 'bookings.pipeline',
      principal: session.auth.subject,
      tenantId: session.auth.tenantId,
    });
  } catch (error) {
    return applicationError(error);
  }
}

export async function handlePipelineGet(request: NextRequest, id: string) {
  const session = await authenticated(request);
  if (session instanceof Response) return session;

  const booking = await session.root.getPipelineBooking(session.context, id);
  if (!booking) return notFound(`Booking pipeline record not found: ${id}`);

  return ok(booking, {
    domain: 'bookings.pipeline',
    principal: session.auth.subject,
    tenantId: session.auth.tenantId,
  });
}

export async function handlePipelineAdvance(request: NextRequest, id: string) {
  const session = await authenticated(request);
  if (session instanceof Response) return session;

  const json = await request.json().catch(() => ({}));
  const body = 'data' in json && typeof json.data === 'object' && json.data !== null ? json.data : json;
  const parsed = advanceSchema.safeParse(body);

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  try {
    const booking = await session.root.advancePipelineStage(session.context, id, parsed.data.action, {
      id: parsed.data.actor?.id ?? session.auth.subject,
      name: parsed.data.actor?.name ?? session.auth.subject,
      role: parsed.data.actor?.role,
    });

    return ok(
      booking,
      {
        domain: 'bookings.pipeline',
        action: parsed.data.action,
        principal: session.auth.subject,
        tenantId: session.auth.tenantId,
      },
      { status: 202 },
    );
  } catch (error) {
    return applicationError(error);
  }
}

export async function handlePipelineStageWorkspace(
  request: NextRequest,
  id: string,
  stage: string,
) {
  const session = await authenticated(request);
  if (session instanceof Response) return session;

  const parsedStage = stageSchema.safeParse(stage);
  if (!parsedStage.success) return validationError(parsedStage.error);

  try {
    const workspace = await session.root.getPipelineStageWorkspace(session.context, id, parsedStage.data);
    if (!workspace) return notFound(`Booking pipeline record not found: ${id}`);

    return ok(workspace, {
      domain: 'bookings.pipeline.stage',
      stage: parsedStage.data,
      principal: session.auth.subject,
      tenantId: session.auth.tenantId,
    });
  } catch (error) {
    return applicationError(error);
  }
}
