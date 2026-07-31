import {
  ForbiddenError,
  UnauthorizedError,
  type RequestContext,
  type TenantId,
} from "@brd-one/shared";

import { hasPermission } from "./rbac.js";

export type RouteContext<TParams = Record<string, string>> = {
  readonly params?: TParams | Promise<TParams>;
};

export type AuthContextResolver<TParams = Record<string, string>> = (
  request: Request,
  routeContext: RouteContext<TParams>,
) => Promise<RequestContext | null> | RequestContext | null;

export type AuthenticatedRouteHandler<TResponse, TParams = Record<string, string>> = (
  request: Request,
  context: RequestContext,
  routeContext: RouteContext<TParams>,
) => Promise<TResponse> | TResponse;

export const requireAuth = async <TParams = Record<string, string>>(
  request: Request,
  routeContext: RouteContext<TParams>,
  resolveContext: AuthContextResolver<TParams>,
): Promise<RequestContext> => {
  const context = await resolveContext(request, routeContext);
  if (!context || !context.actorId) {
    throw new UnauthorizedError();
  }

  return context;
};

export const requireTenant = (context: RequestContext, tenantId?: TenantId): RequestContext => {
  if (!context.tenantId) {
    throw new ForbiddenError("Tenant context is required");
  }
  if (tenantId && tenantId !== context.tenantId) {
    throw new ForbiddenError("Request tenant does not match authenticated tenant");
  }

  return context;
};

export const requirePermission = (context: RequestContext, permissionCode: string): RequestContext => {
  if (!hasPermission(context, permissionCode)) {
    throw new ForbiddenError(`Missing required permission: ${permissionCode}`);
  }

  return context;
};

export const withAuth =
  <TResponse, TParams = Record<string, string>>(
    resolveContext: AuthContextResolver<TParams>,
    handler: AuthenticatedRouteHandler<TResponse, TParams>,
  ) =>
  async (request: Request, routeContext: RouteContext<TParams>): Promise<TResponse> => {
    const context = await requireAuth(request, routeContext, resolveContext);
    return handler(request, context, routeContext);
  };

export const withPermission =
  <TResponse, TParams = Record<string, string>>(
    permissionCode: string,
    resolveContext: AuthContextResolver<TParams>,
    handler: AuthenticatedRouteHandler<TResponse, TParams>,
  ) =>
  async (request: Request, routeContext: RouteContext<TParams>): Promise<TResponse> => {
    const context = await requireAuth(request, routeContext, resolveContext);
    requirePermission(context, permissionCode);
    return handler(request, context, routeContext);
  };
