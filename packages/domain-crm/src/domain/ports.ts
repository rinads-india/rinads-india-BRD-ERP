import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { LeadEntity, EnquiryEntity, CustomerEntity, FollowupEntity, CommunicationEntity, Customer360Entity, AgingReport, AllocationPrioritySuggestion, Customer360Profile } from "./models.js";
import type { LeadcreateleadInput, LeadassignleadInput, LeadscoreleadInput, LeaddetectduplicatesInput, LeadconverttoenquiryInput, LeadmergeleadsInput, EnquirycreateInput, EnquiryupdatestatusInput, EnquirymarklostInput, EnquiryaddlineInput, CustomercreateInput, CustomerupdateInput, CustomeraddfamilymemberInput, CustomeraddaddressInput, FollowupscheduleInput, FollowupcompleteInput, FollowuprescheduleInput, FollowupoverdueInput, CommunicationrecordInput, CommunicationlistforcustomerInput, Customer360getprofileInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface LeadRepository {
  createLead(context: ServiceContext, input: LeadcreateleadInput): Promise<LeadEntity>;
  assignLead(context: ServiceContext, input: LeadassignleadInput): Promise<LeadEntity>;
  scoreLead(context: ServiceContext, input: LeadscoreleadInput): Promise<LeadEntity>;
  detectDuplicates(context: ServiceContext, input: LeaddetectduplicatesInput): Promise<readonly LeadEntity[]>;
  convertToEnquiry(context: ServiceContext, input: LeadconverttoenquiryInput): Promise<LeadEntity>;
  mergeLeads(context: ServiceContext, input: LeadmergeleadsInput): Promise<LeadEntity>;
}
export interface EnquiryRepository {
  create(context: ServiceContext, input: EnquirycreateInput): Promise<EnquiryEntity>;
  updateStatus(context: ServiceContext, input: EnquiryupdatestatusInput): Promise<EnquiryEntity>;
  markLost(context: ServiceContext, input: EnquirymarklostInput): Promise<EnquiryEntity>;
  addLine(context: ServiceContext, input: EnquiryaddlineInput): Promise<EnquiryEntity>;
}
export interface CustomerRepository {
  create(context: ServiceContext, input: CustomercreateInput): Promise<CustomerEntity>;
  update(context: ServiceContext, input: CustomerupdateInput): Promise<CustomerEntity>;
  addFamilyMember(context: ServiceContext, input: CustomeraddfamilymemberInput): Promise<CustomerEntity>;
  addAddress(context: ServiceContext, input: CustomeraddaddressInput): Promise<CustomerEntity>;
}
export interface FollowupRepository {
  schedule(context: ServiceContext, input: FollowupscheduleInput): Promise<FollowupEntity>;
  complete(context: ServiceContext, input: FollowupcompleteInput): Promise<FollowupEntity>;
  reschedule(context: ServiceContext, input: FollowuprescheduleInput): Promise<FollowupEntity>;
  overdue(context: ServiceContext, input: FollowupoverdueInput): Promise<readonly FollowupEntity[]>;
}
export interface CommunicationRepository {
  record(context: ServiceContext, input: CommunicationrecordInput): Promise<CommunicationEntity>;
  listForCustomer(context: ServiceContext, input: CommunicationlistforcustomerInput): Promise<readonly CommunicationEntity[]>;
}
export interface Customer360Repository {
  getProfile(context: ServiceContext, input: Customer360getprofileInput): Promise<Customer360Profile>;
}
