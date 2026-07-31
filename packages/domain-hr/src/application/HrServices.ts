import type { AggregateId, Uuid } from '@brd-one/shared';
import { createUuid, EVENT_NAMES } from '@brd-one/shared';

import type { DomainEntity } from '../domain/models.js';
import type {
  AttendanceRepository,
  DomainEventPublisher,
  EmployeeRepository,
  LeaveRepository,
  PayrollRepository,
  PerformanceRepository,
  RecruitmentRepository,
  ServiceContext,
} from '../domain/ports.js';
import {
  appraisalFinalizeSchema,
  type AppraisalFinalizeInput,
  attendanceRegularizeSchema,
  type AttendanceRegularizeInput,
  candidateHireSchema,
  type CandidateHireInput,
  employeeOnboardSchema,
  type EmployeeOnboardInput,
  leaveApproveSchema,
  type LeaveApproveInput,
  leaveRequestSchema,
  type LeaveRequestInput,
  payrollRunCompleteSchema,
  type PayrollRunCompleteInput,
} from './schemas.js';

const eventPayload = (value: unknown): unknown => {
  if (typeof value === 'bigint') return value.toString();
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(eventPayload);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, eventPayload(nestedValue)]),
    );
  }
  return value;
};

const publishDomainEvent = async (
  publisher: DomainEventPublisher | undefined,
  context: ServiceContext,
  aggregateType: string,
  entity: DomainEntity,
  eventName: string,
  payload: Record<string, unknown>,
): Promise<void> => {
  if (!publisher) return;

  await publisher.publish({
    eventId: createUuid(),
    eventName,
    aggregateType,
    aggregateId: entity.id as Uuid as AggregateId,
    tenantId: context.tenantId,
    branchId: context.branchId ?? null,
    occurredAt: new Date(),
    actorId: context.actorId ?? null,
    correlationId: context.correlationId ?? createUuid(),
    causationId: null,
    payload: eventPayload(payload) as Record<string, unknown>,
    schemaVersion: 1,
  });
};

export class EmployeeService {
  constructor(
    private readonly repository: EmployeeRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async onboard(context: ServiceContext, input: EmployeeOnboardInput) {
    const parsed = employeeOnboardSchema.parse(input);
    const employee = await this.repository.onboard(context, parsed);
    await publishDomainEvent(this.publisher, context, 'Employee', employee, EVENT_NAMES.EMPLOYEE_ONBOARDED, {
      employeeId: employee.id,
      input: parsed,
    });
    return employee;
  }
}

export class AttendanceService {
  constructor(
    private readonly repository: AttendanceRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async regularize(context: ServiceContext, input: AttendanceRegularizeInput) {
    const parsed = attendanceRegularizeSchema.parse(input);
    const attendance = await this.repository.regularize(context, parsed);
    await publishDomainEvent(this.publisher, context, 'Attendance', attendance, 'AttendanceRegularized', {
      attendanceId: attendance.id,
      input: parsed,
    });
    return attendance;
  }
}

export class LeaveService {
  constructor(
    private readonly repository: LeaveRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async request(context: ServiceContext, input: LeaveRequestInput) {
    const parsed = leaveRequestSchema.parse(input);
    const leaveRequest = await this.repository.request(context, parsed);
    await publishDomainEvent(this.publisher, context, 'LeaveRequest', leaveRequest, EVENT_NAMES.LEAVE_REQUESTED, {
      leaveRequestId: leaveRequest.id,
      input: parsed,
    });
    return leaveRequest;
  }

  async approve(context: ServiceContext, input: LeaveApproveInput) {
    const parsed = leaveApproveSchema.parse(input);
    const leaveRequest = await this.repository.approve(context, parsed);
    await publishDomainEvent(this.publisher, context, 'LeaveRequest', leaveRequest, EVENT_NAMES.LEAVE_APPROVED, {
      leaveRequestId: leaveRequest.id,
      input: parsed,
    });
    return leaveRequest;
  }
}

export class PayrollService {
  constructor(
    private readonly repository: PayrollRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async completeRun(context: ServiceContext, input: PayrollRunCompleteInput) {
    const parsed = payrollRunCompleteSchema.parse(input);
    const payrollRun = await this.repository.completeRun(context, parsed);
    await publishDomainEvent(this.publisher, context, 'PayrollRun', payrollRun, EVENT_NAMES.PAYROLL_RUN_COMPLETED, {
      payrollRunId: payrollRun.id,
      input: parsed,
    });
    return payrollRun;
  }
}

export class RecruitmentService {
  constructor(
    private readonly repository: RecruitmentRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async hire(context: ServiceContext, input: CandidateHireInput) {
    const parsed = candidateHireSchema.parse(input);
    const candidate = await this.repository.hire(context, parsed);
    await publishDomainEvent(this.publisher, context, 'Candidate', candidate, EVENT_NAMES.CANDIDATE_HIRED, {
      candidateId: candidate.id,
      input: parsed,
    });
    return candidate;
  }
}

export class PerformanceService {
  constructor(
    private readonly repository: PerformanceRepository,
    private readonly publisher?: DomainEventPublisher,
  ) {}

  async finalizeAppraisal(context: ServiceContext, input: AppraisalFinalizeInput) {
    const parsed = appraisalFinalizeSchema.parse(input);
    const appraisal = await this.repository.finalizeAppraisal(context, parsed);
    await publishDomainEvent(this.publisher, context, 'Appraisal', appraisal, 'AppraisalFinalized', {
      appraisalId: appraisal.id,
      input: parsed,
    });
    return appraisal;
  }
}
