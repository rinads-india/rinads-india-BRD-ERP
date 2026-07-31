import type { RequestContext, TenantId, UserId } from "@brd-one/shared";

export type SsoProviderType = "oidc" | "saml";
export type SsoConnectionStatus = "active" | "disabled" | "draft";

export type SsoAttributeMapping = {
  readonly email: string;
  readonly displayName: string;
  readonly firstName?: string;
  readonly lastName?: string;
  readonly employeeCode?: string;
  readonly groups?: string;
};

export type OidcConnectionConfig = {
  readonly type: "oidc";
  readonly issuerUrl: string;
  readonly clientId: string;
  readonly clientSecretRef: string;
  readonly redirectUri: string;
  readonly scopes: readonly string[];
  readonly responseType: "code";
  readonly pkceRequired: boolean;
};

export type SamlConnectionConfig = {
  readonly type: "saml";
  readonly entityId: string;
  readonly ssoUrl: string;
  readonly x509Certificate: string;
  readonly assertionConsumerServiceUrl: string;
  readonly signAuthnRequests: boolean;
  readonly wantAssertionsSigned: boolean;
};

export type SsoConnection = {
  readonly connectionId: string;
  readonly tenantId: TenantId;
  readonly provider: SsoProviderType;
  readonly name: string;
  readonly status: SsoConnectionStatus;
  readonly attributeMapping: SsoAttributeMapping;
  readonly config: OidcConnectionConfig | SamlConnectionConfig;
};

export type SsoIdentity = {
  readonly connectionId: string;
  readonly tenantId: TenantId;
  readonly userId: UserId;
  readonly providerSubject: string;
  readonly email: string;
  readonly displayName: string;
  readonly groups: readonly string[];
};

export type SsoAuthorizationRequest = {
  readonly authorizationUrl: URL;
  readonly state: string;
  readonly nonce?: string;
  readonly codeVerifier?: string;
};

export type SsoCallbackInput = {
  readonly connectionId: string;
  readonly query: URLSearchParams;
  readonly requestIp?: string;
  readonly userAgent?: string;
};

export interface SsoConnectionRepository {
  findById(context: RequestContext, connectionId: string): Promise<SsoConnection | null>;
  findActiveByTenant(context: RequestContext, tenantId: TenantId): Promise<readonly SsoConnection[]>;
  save(context: RequestContext, connection: SsoConnection): Promise<SsoConnection>;
}

export interface SsoProviderAdapter {
  createAuthorizationRequest(connection: SsoConnection, returnTo?: string): Promise<SsoAuthorizationRequest>;
  handleCallback(connection: SsoConnection, input: SsoCallbackInput): Promise<SsoIdentity>;
}

export interface SsoProvisioningService {
  linkIdentity(context: RequestContext, identity: SsoIdentity): Promise<SsoIdentity>;
  provisionUser(context: RequestContext, identity: SsoIdentity): Promise<UserId>;
}
