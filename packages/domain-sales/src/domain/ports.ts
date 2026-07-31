import type { EventBus } from "@brd-one/events";
import type { TenantContext, UserId, Uuid } from "@brd-one/shared";
import type { QuotationEntity, TestDriveEntity, ExchangeEntity, BookingEntity, TargetEntity, AgingReport, AllocationPrioritySuggestion, Customer360Profile, BookingPipelineAction, BookingPipelineActor, BookingPipelineFilters, BookingPipelineRecord, BookingPipelineStageCode } from "./models.js";
import type { QuotationcreateInput, QuotationreviseInput, QuotationsubmitforapprovalInput, QuotationacceptInput, TestdriverequestInput, TestdrivescheduleInput, TestdrivecompleteInput, TestdriverecordfeedbackInput, ExchangeevaluateInput, ExchangeapprovevaluationInput, ExchangesettleInput, BookingcreatebookingInput, BookingconfirmInput, BookingcancelInput, BookingcollectamountInput, BookingcreateretailcommitmentInput, TargetsettargetInput, TargetlistInput } from "../application/schemas.js";
export type DomainEventPublisher = Pick<EventBus, "publish">;
export type ServiceContext = TenantContext & { readonly actorId?: UserId; readonly correlationId?: Uuid };

export interface QuotationRepository {
  create(context: ServiceContext, input: QuotationcreateInput): Promise<QuotationEntity>;
  revise(context: ServiceContext, input: QuotationreviseInput): Promise<QuotationEntity>;
  submitForApproval(context: ServiceContext, input: QuotationsubmitforapprovalInput): Promise<QuotationEntity>;
  accept(context: ServiceContext, input: QuotationacceptInput): Promise<QuotationEntity>;
}
export interface TestDriveRepository {
  request(context: ServiceContext, input: TestdriverequestInput): Promise<TestDriveEntity>;
  schedule(context: ServiceContext, input: TestdrivescheduleInput): Promise<TestDriveEntity>;
  complete(context: ServiceContext, input: TestdrivecompleteInput): Promise<TestDriveEntity>;
  recordFeedback(context: ServiceContext, input: TestdriverecordfeedbackInput): Promise<TestDriveEntity>;
}
export interface ExchangeRepository {
  evaluate(context: ServiceContext, input: ExchangeevaluateInput): Promise<ExchangeEntity>;
  approveValuation(context: ServiceContext, input: ExchangeapprovevaluationInput): Promise<ExchangeEntity>;
  settle(context: ServiceContext, input: ExchangesettleInput): Promise<ExchangeEntity>;
}
export interface BookingRepository {
  createBooking(context: ServiceContext, input: BookingcreatebookingInput): Promise<BookingEntity>;
  confirm(context: ServiceContext, input: BookingconfirmInput): Promise<BookingEntity>;
  cancel(context: ServiceContext, input: BookingcancelInput): Promise<BookingEntity>;
  collectAmount(context: ServiceContext, input: BookingcollectamountInput): Promise<BookingEntity>;
  createRetailCommitment(context: ServiceContext, input: BookingcreateretailcommitmentInput): Promise<BookingEntity>;
}
export interface BookingPipelineRepository {
  getPipelineBooking(context: ServiceContext, id: string): Promise<BookingPipelineRecord | null>;
  listPipelineBookings(context: ServiceContext, filters?: BookingPipelineFilters): Promise<readonly BookingPipelineRecord[]>;
  savePipelineBooking(context: ServiceContext, record: BookingPipelineRecord): Promise<BookingPipelineRecord>;
  appendPipelineActivity(
    context: ServiceContext,
    bookingId: string,
    activity: {
      readonly action: BookingPipelineAction;
      readonly actor: BookingPipelineActor;
      readonly fromStage: BookingPipelineStageCode;
      readonly toStage: BookingPipelineStageCode;
      readonly at: Date;
    },
  ): Promise<BookingPipelineRecord>;
}
export interface TargetRepository {
  setTarget(context: ServiceContext, input: TargetsettargetInput): Promise<TargetEntity>;
  list(context: ServiceContext, input: TargetlistInput): Promise<readonly TargetEntity[]>;
}
