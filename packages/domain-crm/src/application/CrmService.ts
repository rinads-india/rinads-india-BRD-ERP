import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, LeadEntity, EnquiryEntity, CustomerEntity, FollowupEntity, CommunicationEntity, Customer360Entity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, LeadRepository, EnquiryRepository, CustomerRepository, FollowupRepository, CommunicationRepository, Customer360Repository } from "../domain/ports.js";
import { LeadcreateleadInput, leadCreateleadSchema, LeadassignleadInput, leadAssignleadSchema, LeadscoreleadInput, leadScoreleadSchema, LeaddetectduplicatesInput, leadDetectduplicatesSchema, LeadconverttoenquiryInput, leadConverttoenquirySchema, LeadmergeleadsInput, leadMergeleadsSchema, EnquirycreateInput, enquiryCreateSchema, EnquiryupdatestatusInput, enquiryUpdatestatusSchema, EnquirymarklostInput, enquiryMarklostSchema, EnquiryaddlineInput, enquiryAddlineSchema, CustomercreateInput, customerCreateSchema, CustomerupdateInput, customerUpdateSchema, CustomeraddfamilymemberInput, customerAddfamilymemberSchema, CustomeraddaddressInput, customerAddaddressSchema, FollowupscheduleInput, followupScheduleSchema, FollowupcompleteInput, followupCompleteSchema, FollowuprescheduleInput, followupRescheduleSchema, FollowupoverdueInput, followupOverdueSchema, CommunicationrecordInput, communicationRecordSchema, CommunicationlistforcustomerInput, communicationListforcustomerSchema, Customer360getprofileInput, customer360GetprofileSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class LeadService {
  constructor(private readonly repository: LeadRepository, private readonly publisher?: DomainEventPublisher) {}
  async createLead(context: ServiceContext, input: LeadcreateleadInput): Promise<LeadEntity> {
    const parsed = leadCreateleadSchema.parse(input);
     const command = parsed;
    const result = await this.repository.createLead(context, command as LeadcreateleadInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.create_lead", { input: parsed });
    return result;
  }
  async assignLead(context: ServiceContext, input: LeadassignleadInput): Promise<LeadEntity> {
    const parsed = leadAssignleadSchema.parse(input);
     const command = parsed;
    const result = await this.repository.assignLead(context, command as LeadassignleadInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.assign_lead", { input: parsed });
    return result;
  }
  async scoreLead(context: ServiceContext, input: LeadscoreleadInput): Promise<LeadEntity> {
    const parsed = leadScoreleadSchema.parse(input);
     const command = parsed;
    const result = await this.repository.scoreLead(context, command as LeadscoreleadInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.score_lead", { input: parsed });
    return result;
  }
  async detectDuplicates(context: ServiceContext, input: LeaddetectduplicatesInput): Promise<readonly LeadEntity[]> {
    const parsed = leadDetectduplicatesSchema.parse(input);
     const command = parsed;
    const result = await this.repository.detectDuplicates(context, command as LeaddetectduplicatesInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.detect_duplicates", { input: parsed });
    return result;
  }
  async convertToEnquiry(context: ServiceContext, input: LeadconverttoenquiryInput): Promise<LeadEntity> {
    const parsed = leadConverttoenquirySchema.parse(input);
     const command = parsed;
    const result = await this.repository.convertToEnquiry(context, command as LeadconverttoenquiryInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.convert_to_enquiry", { input: parsed });
    return result;
  }
  async mergeLeads(context: ServiceContext, input: LeadmergeleadsInput): Promise<LeadEntity> {
    const parsed = leadMergeleadsSchema.parse(input);
     const command = parsed;
    const result = await this.repository.mergeLeads(context, command as LeadmergeleadsInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Lead", result, "crm.lead.merge_leads", { input: parsed });
    return result;
  }
}
export class EnquiryService {
  constructor(private readonly repository: EnquiryRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: EnquirycreateInput): Promise<EnquiryEntity> {
    const parsed = enquiryCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as EnquirycreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Enquiry", result, "crm.enquiry.create", { input: parsed });
    return result;
  }
  async updateStatus(context: ServiceContext, input: EnquiryupdatestatusInput): Promise<EnquiryEntity> {
    const parsed = enquiryUpdatestatusSchema.parse(input);
     const command = parsed;
    const result = await this.repository.updateStatus(context, command as EnquiryupdatestatusInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Enquiry", result, "crm.enquiry.update_status", { input: parsed });
    return result;
  }
  async markLost(context: ServiceContext, input: EnquirymarklostInput): Promise<EnquiryEntity> {
    const parsed = enquiryMarklostSchema.parse(input);
     const command = parsed;
    const result = await this.repository.markLost(context, command as EnquirymarklostInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Enquiry", result, "crm.enquiry.mark_lost", { input: parsed });
    return result;
  }
  async addLine(context: ServiceContext, input: EnquiryaddlineInput): Promise<EnquiryEntity> {
    const parsed = enquiryAddlineSchema.parse(input);
     const command = parsed;
    const result = await this.repository.addLine(context, command as EnquiryaddlineInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Enquiry", result, "crm.enquiry.add_line", { input: parsed });
    return result;
  }
}
export class CustomerService {
  constructor(private readonly repository: CustomerRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: CustomercreateInput): Promise<CustomerEntity> {
    const parsed = customerCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as CustomercreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Customer", result, "crm.customer.create", { input: parsed });
    return result;
  }
  async update(context: ServiceContext, input: CustomerupdateInput): Promise<CustomerEntity> {
    const parsed = customerUpdateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.update(context, command as CustomerupdateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Customer", result, "crm.customer.update", { input: parsed });
    return result;
  }
  async addFamilyMember(context: ServiceContext, input: CustomeraddfamilymemberInput): Promise<CustomerEntity> {
    const parsed = customerAddfamilymemberSchema.parse(input);
     const command = parsed;
    const result = await this.repository.addFamilyMember(context, command as CustomeraddfamilymemberInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Customer", result, "crm.customer.add_family_member", { input: parsed });
    return result;
  }
  async addAddress(context: ServiceContext, input: CustomeraddaddressInput): Promise<CustomerEntity> {
    const parsed = customerAddaddressSchema.parse(input);
     const command = parsed;
    const result = await this.repository.addAddress(context, command as CustomeraddaddressInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Customer", result, "crm.customer.add_address", { input: parsed });
    return result;
  }
}
export class FollowupService {
  constructor(private readonly repository: FollowupRepository, private readonly publisher?: DomainEventPublisher) {}
  async schedule(context: ServiceContext, input: FollowupscheduleInput): Promise<FollowupEntity> {
    const parsed = followupScheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.schedule(context, command as FollowupscheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Followup", result, "crm.followup.schedule", { input: parsed });
    return result;
  }
  async complete(context: ServiceContext, input: FollowupcompleteInput): Promise<FollowupEntity> {
    const parsed = followupCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as FollowupcompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Followup", result, "crm.followup.complete", { input: parsed });
    return result;
  }
  async reschedule(context: ServiceContext, input: FollowuprescheduleInput): Promise<FollowupEntity> {
    const parsed = followupRescheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.reschedule(context, command as FollowuprescheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Followup", result, "crm.followup.reschedule", { input: parsed });
    return result;
  }
  async overdue(context: ServiceContext, input: FollowupoverdueInput): Promise<readonly FollowupEntity[]> {
    const parsed = followupOverdueSchema.parse(input);
     const command = parsed;
    const result = await this.repository.overdue(context, command as FollowupoverdueInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Followup", result, "crm.followup.overdue", { input: parsed });
    return result;
  }
}
export class CommunicationService {
  constructor(private readonly repository: CommunicationRepository, private readonly publisher?: DomainEventPublisher) {}
  async record(context: ServiceContext, input: CommunicationrecordInput): Promise<CommunicationEntity> {
    const parsed = communicationRecordSchema.parse(input);
     const command = parsed;
    const result = await this.repository.record(context, command as CommunicationrecordInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Communication", result, "crm.communication.record", { input: parsed });
    return result;
  }
  async listForCustomer(context: ServiceContext, input: CommunicationlistforcustomerInput): Promise<readonly CommunicationEntity[]> {
    const parsed = communicationListforcustomerSchema.parse(input);
     const command = parsed;
    const result = await this.repository.listForCustomer(context, command as CommunicationlistforcustomerInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Communication", result, "crm.communication.list_for_customer", { input: parsed });
    return result;
  }
}
export class Customer360Service {
  constructor(private readonly repository: Customer360Repository, private readonly publisher?: DomainEventPublisher) {}
  async getProfile(context: ServiceContext, input: Customer360getprofileInput): Promise<Customer360Profile> {
    const parsed = customer360GetprofileSchema.parse(input);
     const command = parsed;
    const result = await this.repository.getProfile(context, command as Customer360getprofileInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Customer360", result, "crm.customer360.get_profile", { input: parsed });
    return result;
  }
}
