import type { BranchId, TenantId, Uuid } from "@brd-one/shared";
export type DomainEntity = { readonly id: Uuid; readonly tenantId: TenantId; readonly branchId: BranchId | null; readonly createdAt: Date; readonly updatedAt: Date };
export type QuotationEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type TestDriveEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type ExchangeEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type BookingEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };
export type TargetEntity = DomainEntity & { readonly status: string; readonly code: string | null; readonly attributes: Record<string, unknown>; };

export type MoneyAmount = { readonly currency: "INR"; readonly paise: bigint };
export type Customer360Profile = { readonly customerId: Uuid; readonly sections: Record<string, unknown>; readonly generatedAt: Date };
export type AgingReport = { readonly asOf: Date; readonly buckets: readonly { readonly label: string; readonly count: number; readonly vins: readonly string[] }[] };
export type AllocationPrioritySuggestion = { readonly requestId: Uuid; readonly priorityScore: number; readonly reasons: readonly string[] };

export type BookingPipelineStageCode =
  | "booking_verification"
  | "clearance_allocation"
  | "invoicing_accounts"
  | "insurance_rto"
  | "fitment_pdi"
  | "delivery"
  | "closed_won";

export type BookingPipelineAction = "advance" | "reopen" | "block";
export type BookingPipelineStatus = "complete" | "in_progress" | "pending" | "approved";
export type BookingPipelineStageStatus = "complete" | "current" | "pending";

export type BookingPipelineActor = {
  readonly id: string;
  readonly name: string;
  readonly role?: string;
};

export type BookingPipelineStage = {
  readonly code: BookingPipelineStageCode;
  readonly label: string;
  readonly status: BookingPipelineStatus;
  readonly owner: string;
  readonly eta: string;
  readonly summary: string;
};

export type BookingPipelineGhlStage = {
  readonly code: BookingPipelineStageCode;
  readonly label: string;
  readonly department: string;
  readonly slaHours: number;
  readonly routeSegment: string;
  readonly status: BookingPipelineStageStatus;
  readonly owner: string;
  readonly startedAt?: string;
  readonly completedAt?: string;
  readonly dueAt?: string;
  readonly blockers?: readonly string[];
};

export type BookingPipelineListItem = {
  readonly id: string;
  readonly customer: string;
  readonly phone: string;
  readonly vehicle: string;
  readonly branch: string;
  readonly amount: number;
  readonly bookingDate: string;
  readonly expectedDelivery: string;
  readonly executive: string;
  readonly currentStage: BookingPipelineStageCode;
  readonly stageLabel: string;
  readonly status: BookingPipelineStatus;
  readonly tatDays: number;
  readonly sla: string;
  readonly ageHours: number;
  readonly slaRisk: string;
};

export type BookingPipelineActivity = {
  readonly time: string;
  readonly title: string;
  readonly actor: string;
};

export type BookingPipelineBooking = {
  readonly id: string;
  readonly customer: {
    readonly name: string;
    readonly phone: string;
    readonly email: string;
    readonly address: string;
    readonly pan: string;
    readonly aadhaarStatus: string;
  };
  readonly vehicle: {
    readonly model: string;
    readonly variant: string;
    readonly color: string;
    readonly preferred: string;
    readonly vin: string;
    readonly engine: string;
  };
  readonly bookingDate: string;
  readonly expectedDelivery: string;
  readonly amount: number;
  readonly bookingAmount: number;
  readonly executive: string;
  readonly branch: string;
  readonly currentStage: BookingPipelineStageCode;
  readonly status: string;
  readonly sla: string;
  readonly tatDays: number;
  readonly stages: readonly BookingPipelineStage[];
  readonly ghlStages?: readonly BookingPipelineGhlStage[];
  readonly kycChecklist: readonly { readonly label: string; readonly status: BookingPipelineStatus }[];
  readonly documentsUploaded: readonly string[];
  readonly clearanceItems: readonly {
    readonly title: string;
    readonly owner: string;
    readonly status: BookingPipelineStatus;
    readonly progress: number;
    readonly note: string;
  }[];
  readonly invoiceLines: readonly { readonly item: string; readonly amount: number }[];
  readonly ledger: {
    readonly receipts: number;
    readonly pending: number;
    readonly gst: number;
    readonly tcs: number;
    readonly status: string;
  };
  readonly insuranceRto: {
    readonly insurer: string;
    readonly policy: string;
    readonly rto: string;
    readonly roadTax: number;
    readonly hsrpProgress: number;
  };
  readonly accessories: readonly { readonly item: string; readonly technician: string; readonly status: string }[];
  readonly pdiChecklist: readonly string[];
  readonly deliveryChecklist: readonly string[];
  readonly documentsVault: readonly string[];
  readonly activities: readonly BookingPipelineActivity[];
  readonly lifecycleTimeline: readonly BookingPipelineActivity[];
  readonly closedWon: {
    readonly nps: number;
    readonly revenue: number;
    readonly grossProfit: number;
    readonly firstServiceDue: string;
    readonly insuranceRenewal: string;
  };
};

export type BookingPipelineDetail = {
  readonly bookingId: string;
  readonly currentStage: BookingPipelineStageCode;
  readonly ghlStages: readonly BookingPipelineGhlStage[];
  readonly [key: string]: unknown;
};

export type BookingPipelineRecord = {
  readonly booking: BookingPipelineBooking;
  readonly detail: BookingPipelineDetail;
};

export type BookingPipelineFilters = {
  readonly stage?: BookingPipelineStageCode;
  readonly status?: BookingPipelineStatus;
  readonly branch?: string;
  readonly query?: string;
};

export type BookingPipelineStageWorkspace = {
  readonly booking: BookingPipelineBooking;
  readonly stage: BookingPipelineGhlStage | BookingPipelineStage;
  readonly detail: BookingPipelineDetail;
};

