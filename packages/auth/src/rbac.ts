import type { RequestContext } from "@brd-one/shared";

export const normalizePermission = (permissionCode: string): string => permissionCode.trim().toLowerCase();

export const hasPermission = (context: Pick<RequestContext, "permissions">, permissionCode: string): boolean => {
  const required = normalizePermission(permissionCode);

  return context.permissions.some((permission) => {
    const normalized = normalizePermission(permission);
    if (normalized === "*" || normalized === required) {
      return true;
    }

    if (normalized.endsWith(".*")) {
      const prefix = normalized.slice(0, -1);
      return required.startsWith(prefix);
    }

    return false;
  });
};

export const hasAnyRole = (context: Pick<RequestContext, "roles">, roles: readonly string[]): boolean => {
  const allowedRoles = new Set(roles.map((role) => role.trim().toLowerCase()));
  return context.roles.some((role) => allowedRoles.has(role.trim().toLowerCase()));
};

export const hasAllPermissions = (
  context: Pick<RequestContext, "permissions">,
  permissionCodes: readonly string[],
): boolean => permissionCodes.every((permissionCode) => hasPermission(context, permissionCode));
