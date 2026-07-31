import type { EventBus } from '@brd-one/events';
import type { TenantContext, UserId, Uuid } from '@brd-one/shared';

import type {
  AppraisalFinalizeInput,
  AttendanceRegularizeInput,
  CandidateHireInput,
  EmployeeOnboardInput,
  LeaveApproveInput,
  LeaveRequestInput,
  PayrollRunCompleteInput,
} from '../application/schemas.js';
import type {
  AttendanceEntity,
  CandidateEntity,
  EmployeeEntity,
  LeaveRequestEntity,
  PayrollRunEntity,
  PerformanceEntity,
} from './models.js';

export type DomainEventPublisher = Pick<EventBus, 'publish'>;
export type ServiceContext = TenantContext & {
  readonly actorId?: UserId;
  readonly correlationId?: Uuid;
};

export interface EmployeeRepository {
  onboard(context: ServiceContext, input: EmployeeOnboardInput): Promise<EmployeeEntity>;
}

export interface AttendanceRepository {
  regularize(context: ServiceContext, input: AttendanceRegularizeInput): Promise<AttendanceEntity>;
}

export interface LeaveRepository {
  request(context: ServiceContext, input: LeaveRequestInput): Promise<LeaveRequestEntity>;
  approve(context: ServiceContext, input: LeaveApproveInput): Promise<LeaveRequestEntity>;
}

export interface PayrollRepository {
  completeRun(context: ServiceContext, input: PayrollRunCompleteInput): Promise<PayrollRunEntity>;
}

export interface RecruitmentRepository {
  hire(context: ServiceContext, input: CandidateHireInput): Promise<CandidateEntity>;
}

export interface PerformanceRepository {
  finalizeAppraisal(context: ServiceContext, input: AppraisalFinalizeInput): Promise<PerformanceEntity>;
}
