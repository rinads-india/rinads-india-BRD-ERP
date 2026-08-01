import { domainList } from '@/lib/api-route';

export async function GET() {
  return Response.json({
    openapi: '3.1-ish',
    info: {
      title: 'BRD CAR WORLD Wave 1 API',
      version: 'v1',
    },
    auth: {
      type: 'bearer-jwt',
      endpoints: ['/api/v1/auth/login', '/api/v1/auth/mfa', '/api/v1/auth/refresh', '/api/v1/auth/logout'],
    },
    domains: domainList().map((domain) => ({
      path: `/api/v1/${domain}`,
      methods: ['GET', 'POST'],
      writes: {
        validation: 'zod',
        idempotencyHeader: 'idempotency-key',
      },
    })),
  });
}
