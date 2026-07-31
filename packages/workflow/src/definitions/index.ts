export * from "./booking-approval.js";
export * from "./booking-delivery-pipeline.js";
export * from "./complaint-escalation.js";
export * from "./delivery-handover.js";
export * from "./discount-approval.js";
export * from "./lead-assignment.js";
export * from "./loan-approval.js";
export * from "./vehicle-allocation.js";
export * from "./workshop-job-card.js";
export * from "./workshop-warranty-claim.js";

import { bookingApprovalWorkflow } from "./booking-approval.js";
import { bookingDeliveryPipelineWorkflow } from "./booking-delivery-pipeline.js";
import { complaintEscalationWorkflow } from "./complaint-escalation.js";
import { deliveryHandoverWorkflow } from "./delivery-handover.js";
import { discountApprovalWorkflow } from "./discount-approval.js";
import { leadAssignmentWorkflow } from "./lead-assignment.js";
import { loanApprovalWorkflow } from "./loan-approval.js";
import { vehicleAllocationWorkflow } from "./vehicle-allocation.js";
import { workshopJobCardWorkflow } from "./workshop-job-card.js";
import { workshopWarrantyClaimWorkflow } from "./workshop-warranty-claim.js";

export const wave1WorkflowDefinitions = [
  leadAssignmentWorkflow,
  bookingApprovalWorkflow,
  bookingDeliveryPipelineWorkflow,
  loanApprovalWorkflow,
  discountApprovalWorkflow,
  vehicleAllocationWorkflow,
  complaintEscalationWorkflow,
  deliveryHandoverWorkflow,
] as const;

export const wave2WorkflowDefinitions = [
  workshopJobCardWorkflow,
  workshopWarrantyClaimWorkflow,
] as const;

export const workflowDefinitions = [
  ...wave1WorkflowDefinitions,
  ...wave2WorkflowDefinitions,
] as const;
