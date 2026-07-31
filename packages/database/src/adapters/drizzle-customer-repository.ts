import { and, desc, eq } from "drizzle-orm";
import type {
  CustomerEntity,
  CustomerRepository,
  CustomeraddaddressInput,
  CustomeraddfamilymemberInput,
  CustomercreateInput,
  CustomerupdateInput,
  ServiceContext,
} from "@brd-one/domain-crm";

import type { Database } from "../client.js";
import {
  customerAddresses,
  customerFamilyMembers,
  customers,
} from "../schema/index.js";
import {
  asNullableDateOnly,
  makeBusinessNumber,
  requireRow,
  tenantScopedConditions,
  tenantScopedWhere,
  toDomainEntity,
} from "./common.js";

type CustomerRow = typeof customers.$inferSelect;

function splitDisplayName(displayName: string): { firstName: string | null; lastName: string | null } {
  const [firstName, ...rest] = displayName.trim().split(/\s+/);

  return {
    firstName: firstName ?? null,
    lastName: rest.length > 0 ? rest.join(" ") : null,
  };
}

function toCustomerEntity(row: CustomerRow, attributes: Record<string, unknown> = {}): CustomerEntity {
  return toDomainEntity<CustomerEntity>(row, row.lifecycleStage, row.customerNumber, {
    ...attributes,
    customerType: row.customerType,
    salutation: row.salutation,
    firstName: row.firstName,
    middleName: row.middleName,
    lastName: row.lastName,
    displayName: row.displayName,
    companyName: row.companyName,
    mobile: row.primaryMobile,
    alternateMobile: row.alternateMobile,
    email: row.primaryEmail,
    panNumber: row.panNumber,
    gstin: row.gstin,
    preferredLanguage: row.preferredLanguage,
    lifecycleStage: row.lifecycleStage,
    kycStatus: row.kycStatus,
    sourceLeadId: row.sourceLeadId,
    ownerUserId: row.ownerUserId,
    firstPurchaseDate: row.firstPurchaseDate,
    lastInteractionAt: row.lastInteractionAt,
    riskFlags: row.riskFlags,
    notes: row.notes,
  });
}

export class DrizzleCustomerRepository implements CustomerRepository {
  constructor(private readonly db: Database) {}

  async list(context: ServiceContext): Promise<readonly CustomerEntity[]> {
    const rows = await this.db
      .select()
      .from(customers)
      .where(tenantScopedWhere(customers, context))
      .orderBy(desc(customers.updatedAt))
      .limit(200);

    return rows.map((row) => toCustomerEntity(row));
  }

  async getById(context: ServiceContext, customerId: string): Promise<CustomerEntity | null> {
    const [row] = await this.db
      .select()
      .from(customers)
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, customerId)))
      .limit(1);

    return row ? toCustomerEntity(row) : null;
  }

  async create(context: ServiceContext, input: CustomercreateInput): Promise<CustomerEntity> {
    const nameParts = splitDisplayName(input.displayName);
    const [row] = await this.db
      .insert(customers)
      .values({
        tenantId: context.tenantId,
        branchId: context.branchId ?? null,
        customerNumber: makeBusinessNumber("CUS"),
        customerType: "individual",
        firstName: nameParts.firstName,
        lastName: nameParts.lastName,
        displayName: input.displayName,
        primaryMobile: input.mobile,
        primaryEmail: input.email,
        gstin: input.gstin,
        lifecycleStage: "active",
        kycStatus: "pending",
        ownerUserId: context.actorId ?? null,
        lastInteractionAt: new Date(),
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })
      .returning();

    return toCustomerEntity(requireRow(row, "Created customer"), { input });
  }

  async update(context: ServiceContext, input: CustomerupdateInput): Promise<CustomerEntity> {
    const customerId = input.customerId ?? input.id;

    if (!customerId) {
      throw new Error("Customer update requires customerId or id");
    }

    const [row] = await this.db
      .update(customers)
      .set({
        lifecycleStage: input.status,
        notes: input.remarks,
        lastInteractionAt: input.occurredAt,
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, customerId)))
      .returning();

    return toCustomerEntity(requireRow(row, `Customer ${customerId}`), { input });
  }

  async updateById(
    context: ServiceContext,
    customerId: string,
    input: Partial<CustomercreateInput> & Record<string, unknown>,
  ): Promise<CustomerEntity> {
    const displayName = typeof input.displayName === "string" ? input.displayName : undefined;
    const nameParts = displayName ? splitDisplayName(displayName) : undefined;
    const [row] = await this.db
      .update(customers)
      .set({
        firstName: nameParts?.firstName,
        lastName: nameParts?.lastName,
        displayName,
        primaryMobile: input.mobile,
        primaryEmail: input.email ?? undefined,
        gstin: input.gstin ?? undefined,
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, customerId)))
      .returning();

    return toCustomerEntity(requireRow(row, `Customer ${customerId}`), { input });
  }

  async addFamilyMember(
    context: ServiceContext,
    input: CustomeraddfamilymemberInput,
  ): Promise<CustomerEntity> {
    const [customer] = await this.db
      .select()
      .from(customers)
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, input.customerId)))
      .limit(1);
    const existingCustomer = requireRow(customer, `Customer ${input.customerId}`);

    await this.db.insert(customerFamilyMembers).values({
      tenantId: context.tenantId,
      branchId: existingCustomer.branchId,
      customerId: input.customerId,
      fullName: input.name,
      relationship: input.relationship,
      dateOfBirth: asNullableDateOnly(input.dateOfBirth),
      mobileNumber: input.mobile,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    const [row] = await this.db
      .update(customers)
      .set({
        lastInteractionAt: new Date(),
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, input.customerId)))
      .returning();

    return toCustomerEntity(requireRow(row, `Customer ${input.customerId}`), { lastFamilyMember: input });
  }

  async addAddress(context: ServiceContext, input: CustomeraddaddressInput): Promise<CustomerEntity> {
    const [customer] = await this.db
      .select()
      .from(customers)
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, input.customerId)))
      .limit(1);
    const existingCustomer = requireRow(customer, `Customer ${input.customerId}`);

    await this.db.insert(customerAddresses).values({
      tenantId: context.tenantId,
      branchId: existingCustomer.branchId,
      customerId: input.customerId,
      addressType: input.addressType,
      line1: input.line1,
      line2: input.line2,
      city: input.city,
      state: input.state,
      pincode: input.pincode,
      isPrimary: false,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    const [row] = await this.db
      .update(customers)
      .set({
        lastInteractionAt: new Date(),
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(customers, context), eq(customers.id, input.customerId)))
      .returning();

    return toCustomerEntity(requireRow(row, `Customer ${input.customerId}`), { lastAddress: input });
  }
}
