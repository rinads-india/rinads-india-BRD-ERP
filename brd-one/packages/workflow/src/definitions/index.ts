export * from "./booking-approval.js";
export * from "./complaint-escalation.js";
export * from "./delivery-handover.js";
export * from "./discount-approval.js";
export * from "./lead-assignment.js";
export * from "./loan-approval.js";
export * from "./vehicle-allocation.js";

import { bookingApprovalWorkflow } from "./booking-approval.js";
import { complaintEscalationWorkflow } from "./complaint-escalation.js";
import { deliveryHandoverWorkflow } from "./delivery-handover.js";
import { discountApprovalWorkflow } from "./discount-approval.js";
import { leadAssignmentWorkflow } from "./lead-assignment.js";
import { loanApprovalWorkflow } from "./loan-approval.js";
import { vehicleAllocationWorkflow } from "./vehicle-allocation.js";

export const wave1WorkflowDefinitions = [
  leadAssignmentWorkflow,
  bookingApprovalWorkflow,
  loanApprovalWorkflow,
  discountApprovalWorkflow,
  vehicleAllocationWorkflow,
  complaintEscalationWorkflow,
  deliveryHandoverWorkflow,
] as const;
