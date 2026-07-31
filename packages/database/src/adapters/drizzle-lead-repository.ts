import { and, desc, eq, ne, or, sql } from "drizzle-orm";
import type {
  LeadEntity,
  LeadRepository,
  LeadassignleadInput,
  LeadconverttoenquiryInput,
  LeadcreateleadInput,
  LeaddetectduplicatesInput,
  LeadmergeleadsInput,
  LeadscoreleadInput,
  ServiceContext,
} from "@brd-one/domain-crm";

import type { Database } from "../client.js";
import {
  enquiries,
  enquiryLines,
  leadAssignments,
  leadMergeHistory,
  leadScoreHistory,
  leads,
  leadScores,
  leadStatusHistory,
} from "../schema/index.js";
import {
  asNullableDateOnly,
  asRecord,
  makeBusinessNumber,
  requireRow,
  tenantScopedConditions,
  tenantScopedWhere,
  toDomainEntity,
} from "./common.js";

type LeadRow = typeof leads.$inferSelect;

const scoreGrade = (score: number): string => {
  if (score >= 80) return "A";
  if (score >= 60) return "B";
  if (score >= 40) return "C";
  return "D";
};

const propensityBucket = (score: number): string => {
  if (score >= 80) return "high";
  if (score >= 50) return "medium";
  return "low";
};

function toLeadEntity(row: LeadRow, attributes: Record<string, unknown> = {}): LeadEntity {
  const enrichmentData = asRecord(row.enrichmentData);

  return toDomainEntity<LeadEntity>(row, row.status, row.leadNumber, {
    ...enrichmentData,
    ...attributes,
    fullName: row.fullName,
    mobile: row.mobileNumber,
    alternateMobile: row.alternateMobileNumber,
    email: row.email,
    city: row.city,
    pincode: row.pincode,
    preferredLanguage: row.preferredLanguage,
    leadType: row.leadType,
    buyingIntent: row.buyingIntent,
    stage: row.stage,
    priority: row.priority,
    temperature: row.temperature,
    assignedTo: row.assignedTo,
    assignedTeamId: row.assignedTeamId,
    sourceId: row.sourceId,
    sourceChannelId: row.sourceChannelId,
    campaignId: row.campaignId,
    primaryCustomerId: row.primaryCustomerId,
    receivedAt: row.receivedAt,
    firstContactedAt: row.firstContactedAt,
    qualifiedAt: row.qualifiedAt,
    nextFollowupAt: row.nextFollowupAt,
    lostAt: row.lostAt,
    lostReasonCode: row.lostReasonCode,
    consentToContact: row.consentToContact,
    doNotCall: row.doNotCall,
    duplicateGroupKey: row.duplicateGroupKey,
    remarks: row.remarks,
  });
}

export class DrizzleLeadRepository implements LeadRepository {
  constructor(private readonly db: Database) {}

  async list(context: ServiceContext): Promise<readonly LeadEntity[]> {
    const rows = await this.db
      .select()
      .from(leads)
      .where(tenantScopedWhere(leads, context))
      .orderBy(desc(leads.receivedAt))
      .limit(200);

    return rows.map((row) => toLeadEntity(row));
  }

  async getById(context: ServiceContext, leadId: string): Promise<LeadEntity | null> {
    const [row] = await this.db
      .select()
      .from(leads)
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, leadId)))
      .limit(1);

    return row ? toLeadEntity(row) : null;
  }

  async updateById(
    context: ServiceContext,
    leadId: string,
    input: Partial<LeadcreateleadInput> & Record<string, unknown>,
  ): Promise<LeadEntity> {
    const fullName = [input.firstName, input.lastName].filter(Boolean).join(" ");
    const [row] = await this.db
      .update(leads)
      .set({
        fullName: fullName || undefined,
        mobileNumber: input.mobile,
        email: input.email ?? undefined,
        remarks: typeof input.notes === "string" ? input.notes : undefined,
        enrichmentData: input,
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, leadId)))
      .returning();

    return toLeadEntity(requireRow(row, `Lead ${leadId}`), { input });
  }

  async createLead(context: ServiceContext, input: LeadcreateleadInput): Promise<LeadEntity> {
    const fullName = [input.firstName, input.lastName].filter(Boolean).join(" ");
    const [row] = await this.db
      .insert(leads)
      .values({
        tenantId: context.tenantId,
        branchId: context.branchId ?? null,
        leadNumber: makeBusinessNumber("LD"),
        fullName,
        mobileNumber: input.mobile,
        email: input.email,
        status: "new",
        stage: "unqualified",
        remarks: input.notes,
        enrichmentData: {
          source: input.source,
          campaignCode: input.campaignCode,
          input,
        },
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })
      .returning();

    return toLeadEntity(requireRow(row, "Created lead"), { input });
  }

  async assignLead(context: ServiceContext, input: LeadassignleadInput): Promise<LeadEntity> {
    const now = new Date();

    await this.db
      .update(leadAssignments)
      .set({
        isCurrent: false,
        releasedAt: now,
        releaseReason: "reassigned",
        updatedAt: now,
        updatedBy: context.actorId ?? null,
      })
      .where(
        and(
          ...tenantScopedConditions(leadAssignments, context),
          eq(leadAssignments.leadId, input.leadId),
          eq(leadAssignments.isCurrent, true),
        ),
      );

    const [row] = await this.db
      .update(leads)
      .set({
        assignedTo: input.assignedToUserId,
        status: "assigned",
        stage: "contact_pending",
        updatedAt: now,
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.leadId)))
      .returning();

    const lead = requireRow(row, `Lead ${input.leadId}`);

    await this.db.insert(leadAssignments).values({
      tenantId: context.tenantId,
      branchId: lead.branchId,
      leadId: lead.id,
      assignedTo: input.assignedToUserId,
      assignedBy: context.actorId ?? null,
      assignmentReason: input.reason,
      isCurrent: true,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    return toLeadEntity(lead, { input });
  }

  async scoreLead(context: ServiceContext, input: LeadscoreleadInput): Promise<LeadEntity> {
    const now = new Date();
    const [lead] = await this.db
      .select()
      .from(leads)
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.leadId)))
      .limit(1);
    const existingLead = requireRow(lead, `Lead ${input.leadId}`);

    const [currentScore] = await this.db
      .select()
      .from(leadScores)
      .where(
        and(
          ...tenantScopedConditions(leadScores, context),
          eq(leadScores.leadId, input.leadId),
          eq(leadScores.isCurrent, true),
        ),
      )
      .orderBy(desc(leadScores.calculatedAt))
      .limit(1);

    await this.db
      .update(leadScores)
      .set({ isCurrent: false, updatedAt: now, updatedBy: context.actorId ?? null })
      .where(
        and(
          ...tenantScopedConditions(leadScores, context),
          eq(leadScores.leadId, input.leadId),
          eq(leadScores.isCurrent, true),
        ),
      );

    const grade = scoreGrade(input.score);
    const [newScore] = await this.db
      .insert(leadScores)
      .values({
        tenantId: context.tenantId,
        branchId: existingLead.branchId,
        leadId: input.leadId,
        scoreModel: "domain-crm-default",
        scoreValue: input.score.toString(),
        grade,
        propensityBucket: propensityBucket(input.score),
        factors: { reasons: input.reasons },
        calculatedAt: now,
        isCurrent: true,
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })
      .returning();

    await this.db.insert(leadScoreHistory).values({
      tenantId: context.tenantId,
      branchId: existingLead.branchId,
      leadId: input.leadId,
      leadScoreId: newScore?.id ?? null,
      previousScore: currentScore?.scoreValue ?? null,
      newScore: input.score.toString(),
      previousGrade: currentScore?.grade ?? null,
      newGrade: grade,
      changeReason: input.reasons[0] ?? "manual_score",
      changedByType: context.actorId ? "user" : "system",
      contributingSignals: { reasons: input.reasons },
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    const [row] = await this.db
      .update(leads)
      .set({
        priority: input.score >= 80 ? 1 : input.score >= 50 ? 2 : 3,
        temperature: input.score >= 80 ? "hot" : input.score >= 50 ? "warm" : "cold",
        updatedAt: now,
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.leadId)))
      .returning();

    return toLeadEntity(requireRow(row, `Lead ${input.leadId}`), { input });
  }

  async detectDuplicates(
    context: ServiceContext,
    input: LeaddetectduplicatesInput,
  ): Promise<readonly LeadEntity[]> {
    const matchConditions = [
      input.mobile ? eq(leads.mobileNumber, input.mobile) : undefined,
      input.email ? eq(leads.email, input.email) : undefined,
    ].filter((condition): condition is NonNullable<typeof condition> => Boolean(condition));

    const rows = await this.db
      .select()
      .from(leads)
      .where(
        and(
          ...tenantScopedConditions(leads, context),
          or(...matchConditions),
          input.excludeLeadId ? ne(leads.id, input.excludeLeadId) : sql`true`,
        ),
      )
      .orderBy(desc(leads.receivedAt))
      .limit(50);

    return rows.map((row) => toLeadEntity(row));
  }

  async convertToEnquiry(
    context: ServiceContext,
    input: LeadconverttoenquiryInput,
  ): Promise<LeadEntity> {
    const [lead] = await this.db
      .select()
      .from(leads)
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.leadId)))
      .limit(1);
    const existingLead = requireRow(lead, `Lead ${input.leadId}`);
    const firstLine = requireRow(input.lines[0], "At least one enquiry line");

    const [enquiry] = await this.db
      .insert(enquiries)
      .values({
        tenantId: context.tenantId,
        branchId: existingLead.branchId,
        enquiryNumber: makeBusinessNumber("ENQ"),
        leadId: input.leadId,
        customerId: input.customerId ?? existingLead.primaryCustomerId,
        assignedTo: existingLead.assignedTo,
        status: "open",
        enquiryStage: "needs_analysis",
        brandCode: "MSIL",
        expectedDeliveryDate: asNullableDateOnly(firstLine.expectedPurchaseDate),
        notes: `Converted from lead ${existingLead.leadNumber}`,
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })
      .returning();
    const createdEnquiry = requireRow(enquiry, `Enquiry for lead ${input.leadId}`);

    await this.db.insert(enquiryLines).values(
      input.lines.map((line, index) => ({
        tenantId: context.tenantId,
        branchId: existingLead.branchId,
        enquiryId: createdEnquiry.id,
        lineNumber: index + 1,
        brandCode: "MSIL",
        modelCode: line.modelCode,
        quantity: line.quantity,
        priorityRank: index + 1,
        availabilityRequiredBy: asNullableDateOnly(line.expectedPurchaseDate),
        isPrimaryChoice: index === 0,
        remarks: line.variantCode ? `Variant: ${line.variantCode}` : null,
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      })),
    );

    await this.db.insert(leadStatusHistory).values({
      tenantId: context.tenantId,
      branchId: existingLead.branchId,
      leadId: existingLead.id,
      fromStatus: existingLead.status,
      toStatus: "converted",
      fromStage: existingLead.stage,
      toStage: "enquiry",
      changedBy: context.actorId ?? null,
      reasonCode: "converted_to_enquiry",
      remarks: `Created enquiry ${createdEnquiry.enquiryNumber}`,
      createdBy: context.actorId ?? null,
      updatedBy: context.actorId ?? null,
    });

    const [row] = await this.db
      .update(leads)
      .set({
        primaryCustomerId: input.customerId ?? existingLead.primaryCustomerId,
        status: "converted",
        stage: "enquiry",
        qualifiedAt: existingLead.qualifiedAt ?? new Date(),
        updatedAt: new Date(),
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.leadId)))
      .returning();

    return toLeadEntity(requireRow(row, `Lead ${input.leadId}`), {
      enquiryId: createdEnquiry.id,
      enquiryNumber: createdEnquiry.enquiryNumber,
      input,
    });
  }

  async mergeLeads(context: ServiceContext, input: LeadmergeleadsInput): Promise<LeadEntity> {
    const [primary] = await this.db
      .select()
      .from(leads)
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.primaryLeadId)))
      .limit(1);
    const primaryLead = requireRow(primary, `Primary lead ${input.primaryLeadId}`);
    const now = new Date();

    for (const duplicateLeadId of input.duplicateLeadIds) {
      await this.db.insert(leadMergeHistory).values({
        tenantId: context.tenantId,
        branchId: primaryLead.branchId,
        survivingLeadId: input.primaryLeadId,
        mergedLeadId: duplicateLeadId,
        mergeReason: input.reason,
        mergedBy: context.actorId ?? input.primaryLeadId,
        fieldResolution: { strategy: "primary_wins" },
        movedEntities: {},
        createdBy: context.actorId ?? null,
        updatedBy: context.actorId ?? null,
      });
    }

    await this.db
      .update(leads)
      .set({
        status: "merged",
        stage: "closed",
        deletedAt: now,
        updatedAt: now,
        updatedBy: context.actorId ?? null,
      })
      .where(
        and(
          ...tenantScopedConditions(leads, context),
          or(...input.duplicateLeadIds.map((duplicateLeadId) => eq(leads.id, duplicateLeadId))),
        ),
      );

    const [row] = await this.db
      .update(leads)
      .set({
        duplicateGroupKey: input.primaryLeadId,
        updatedAt: now,
        updatedBy: context.actorId ?? null,
      })
      .where(and(...tenantScopedConditions(leads, context), eq(leads.id, input.primaryLeadId)))
      .returning();

    return toLeadEntity(requireRow(row, `Primary lead ${input.primaryLeadId}`), { input });
  }
}
