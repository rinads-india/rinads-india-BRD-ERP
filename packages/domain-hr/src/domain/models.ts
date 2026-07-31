import type { BranchId, TenantId, Uuid } from '@brd-one/shared';

export type DomainEntity = {
  readonly id: Uuid;
  readonly tenantId: TenantId;
  readonly branchId: BranchId | null;
  readonly createdAt: Date;
  readonly updatedAt: Date;
};

export type EmployeeEntity = DomainEntity & {
  readonly employeeCode: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type AttendanceEntity = DomainEntity & {
  readonly employeeId: Uuid;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type LeaveRequestEntity = DomainEntity & {
  readonly employeeId: Uuid;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type PayrollRunEntity = DomainEntity & {
  readonly runNumber: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type CandidateEntity = DomainEntity & {
  readonly candidateNumber: string;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};

export type PerformanceEntity = DomainEntity & {
  readonly employeeId: Uuid;
  readonly status: string;
  readonly attributes: Record<string, unknown>;
};
