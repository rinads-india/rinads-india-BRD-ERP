import type { AggregateId, Uuid } from "@brd-one/shared";
import { createUuid } from "@brd-one/shared";
import type { DomainEntity, QuotationEntity, TestDriveEntity, ExchangeEntity, BookingEntity, TargetEntity, Customer360Profile, AgingReport, AllocationPrioritySuggestion } from "../domain/models.js";
import type { DomainEventPublisher, ServiceContext, QuotationRepository, TestDriveRepository, ExchangeRepository, BookingRepository, TargetRepository } from "../domain/ports.js";
import { QuotationcreateInput, quotationCreateSchema, QuotationreviseInput, quotationReviseSchema, QuotationsubmitforapprovalInput, quotationSubmitforapprovalSchema, QuotationacceptInput, quotationAcceptSchema, TestdriverequestInput, testdriveRequestSchema, TestdrivescheduleInput, testdriveScheduleSchema, TestdrivecompleteInput, testdriveCompleteSchema, TestdriverecordfeedbackInput, testdriveRecordfeedbackSchema, ExchangeevaluateInput, exchangeEvaluateSchema, ExchangeapprovevaluationInput, exchangeApprovevaluationSchema, ExchangesettleInput, exchangeSettleSchema, BookingcreatebookingInput, bookingCreatebookingSchema, BookingconfirmInput, bookingConfirmSchema, BookingcancelInput, bookingCancelSchema, BookingcollectamountInput, bookingCollectamountSchema, BookingcreateretailcommitmentInput, bookingCreateretailcommitmentSchema, TargetsettargetInput, targetSettargetSchema, TargetlistInput, targetListSchema } from "./schemas.js";

const publishDomainEvent = async (publisher: DomainEventPublisher | undefined, context: ServiceContext, aggregateType: string, entity: DomainEntity, eventName: string, payload: Record<string, unknown>): Promise<void> => {
  if (!publisher) return;
  await publisher.publish({ eventId: createUuid(), eventName, aggregateType, aggregateId: entity.id as Uuid as AggregateId, tenantId: context.tenantId, branchId: context.branchId ?? null, occurredAt: new Date(), actorId: context.actorId ?? null, correlationId: context.correlationId ?? createUuid(), causationId: null, payload, schemaVersion: 1 });
};
const hasEntityId = (value: unknown): value is DomainEntity => typeof value === "object" && value !== null && "id" in value;
const priorityFor = (input: { readonly saleStage?: string; readonly customerCommittedDate?: Date }): number => (input.saleStage === "delivery_due" ? 50 : input.saleStage === "retail_commitment" ? 30 : 10) + (input.customerCommittedDate ? 10 : 0);

export class QuotationService {
  constructor(private readonly repository: QuotationRepository, private readonly publisher?: DomainEventPublisher) {}
  async create(context: ServiceContext, input: QuotationcreateInput): Promise<QuotationEntity> {
    const parsed = quotationCreateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.create(context, command as QuotationcreateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quotation", result, "sales.quotation.create", { input: parsed });
    return result;
  }
  async revise(context: ServiceContext, input: QuotationreviseInput): Promise<QuotationEntity> {
    const parsed = quotationReviseSchema.parse(input);
     const command = parsed;
    const result = await this.repository.revise(context, command as QuotationreviseInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quotation", result, "sales.quotation.revise", { input: parsed });
    return result;
  }
  async submitForApproval(context: ServiceContext, input: QuotationsubmitforapprovalInput): Promise<QuotationEntity> {
    const parsed = quotationSubmitforapprovalSchema.parse(input);
     const command = parsed;
    const result = await this.repository.submitForApproval(context, command as QuotationsubmitforapprovalInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quotation", result, "sales.quotation.submit_for_approval", { input: parsed });
    return result;
  }
  async accept(context: ServiceContext, input: QuotationacceptInput): Promise<QuotationEntity> {
    const parsed = quotationAcceptSchema.parse(input);
     const command = parsed;
    const result = await this.repository.accept(context, command as QuotationacceptInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Quotation", result, "sales.quotation.accept", { input: parsed });
    return result;
  }
}
export class TestDriveService {
  constructor(private readonly repository: TestDriveRepository, private readonly publisher?: DomainEventPublisher) {}
  async request(context: ServiceContext, input: TestdriverequestInput): Promise<TestDriveEntity> {
    const parsed = testdriveRequestSchema.parse(input);
     const command = parsed;
    const result = await this.repository.request(context, command as TestdriverequestInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "TestDrive", result, "sales.test_drive.request", { input: parsed });
    return result;
  }
  async schedule(context: ServiceContext, input: TestdrivescheduleInput): Promise<TestDriveEntity> {
    const parsed = testdriveScheduleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.schedule(context, command as TestdrivescheduleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "TestDrive", result, "sales.test_drive.schedule", { input: parsed });
    return result;
  }
  async complete(context: ServiceContext, input: TestdrivecompleteInput): Promise<TestDriveEntity> {
    const parsed = testdriveCompleteSchema.parse(input);
     const command = parsed;
    const result = await this.repository.complete(context, command as TestdrivecompleteInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "TestDrive", result, "sales.test_drive.complete", { input: parsed });
    return result;
  }
  async recordFeedback(context: ServiceContext, input: TestdriverecordfeedbackInput): Promise<TestDriveEntity> {
    const parsed = testdriveRecordfeedbackSchema.parse(input);
     const command = parsed;
    const result = await this.repository.recordFeedback(context, command as TestdriverecordfeedbackInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "TestDrive", result, "sales.test_drive.record_feedback", { input: parsed });
    return result;
  }
}
export class ExchangeService {
  constructor(private readonly repository: ExchangeRepository, private readonly publisher?: DomainEventPublisher) {}
  async evaluate(context: ServiceContext, input: ExchangeevaluateInput): Promise<ExchangeEntity> {
    const parsed = exchangeEvaluateSchema.parse(input);
     const command = parsed;
    const result = await this.repository.evaluate(context, command as ExchangeevaluateInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Exchange", result, "sales.exchange.evaluate", { input: parsed });
    return result;
  }
  async approveValuation(context: ServiceContext, input: ExchangeapprovevaluationInput): Promise<ExchangeEntity> {
    const parsed = exchangeApprovevaluationSchema.parse(input);
     const command = parsed;
    const result = await this.repository.approveValuation(context, command as ExchangeapprovevaluationInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Exchange", result, "sales.exchange.approve_valuation", { input: parsed });
    return result;
  }
  async settle(context: ServiceContext, input: ExchangesettleInput): Promise<ExchangeEntity> {
    const parsed = exchangeSettleSchema.parse(input);
     const command = parsed;
    const result = await this.repository.settle(context, command as ExchangesettleInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Exchange", result, "sales.exchange.settle", { input: parsed });
    return result;
  }
}
export class BookingService {
  constructor(private readonly repository: BookingRepository, private readonly publisher?: DomainEventPublisher) {}
  async createBooking(context: ServiceContext, input: BookingcreatebookingInput): Promise<BookingEntity> {
    const parsed = bookingCreatebookingSchema.parse(input);
     const command = parsed;
    const result = await this.repository.createBooking(context, command as BookingcreatebookingInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Booking", result, "sales.booking.create_booking", { input: parsed });
    return result;
  }
  async confirm(context: ServiceContext, input: BookingconfirmInput): Promise<BookingEntity> {
    const parsed = bookingConfirmSchema.parse(input);
     const command = parsed;
    const result = await this.repository.confirm(context, command as BookingconfirmInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Booking", result, "sales.booking.confirm", { input: parsed });
    return result;
  }
  async cancel(context: ServiceContext, input: BookingcancelInput): Promise<BookingEntity> {
    const parsed = bookingCancelSchema.parse(input);
     const command = parsed;
    const result = await this.repository.cancel(context, command as BookingcancelInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Booking", result, "sales.booking.cancel", { input: parsed });
    return result;
  }
  async collectAmount(context: ServiceContext, input: BookingcollectamountInput): Promise<BookingEntity> {
    const parsed = bookingCollectamountSchema.parse(input);
     const command = parsed;
    const result = await this.repository.collectAmount(context, command as BookingcollectamountInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Booking", result, "sales.booking.collect_amount", { input: parsed });
    return result;
  }
  async createRetailCommitment(context: ServiceContext, input: BookingcreateretailcommitmentInput): Promise<BookingEntity> {
    const parsed = bookingCreateretailcommitmentSchema.parse(input);
     const command = parsed;
    const result = await this.repository.createRetailCommitment(context, command as BookingcreateretailcommitmentInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Booking", result, "sales.booking.create_retail_commitment", { input: parsed });
    return result;
  }
}
export class TargetService {
  constructor(private readonly repository: TargetRepository, private readonly publisher?: DomainEventPublisher) {}
  async setTarget(context: ServiceContext, input: TargetsettargetInput): Promise<TargetEntity> {
    const parsed = targetSettargetSchema.parse(input);
     const command = parsed;
    const result = await this.repository.setTarget(context, command as TargetsettargetInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Target", result, "sales.target.set_target", { input: parsed });
    return result;
  }
  async list(context: ServiceContext, input: TargetlistInput): Promise<readonly TargetEntity[]> {
    const parsed = targetListSchema.parse(input);
     const command = parsed;
    const result = await this.repository.list(context, command as TargetlistInput);
    if (hasEntityId(result)) await publishDomainEvent(this.publisher, context, "Target", result, "sales.target.list", { input: parsed });
    return result;
  }
}
