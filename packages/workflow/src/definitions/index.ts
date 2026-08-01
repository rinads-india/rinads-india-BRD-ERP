export * from './ai-model-promotion.js';
export * from './booking-approval.js';
export * from './booking-delivery-pipeline.js';
export * from './campaign-approval.js';
export * from './complaint-escalation.js';
export * from './delivery-handover.js';
export * from './discount-approval.js';
export * from './lead-assignment.js';
export * from './leave-approval.js';
export * from './loan-approval.js';
export * from './payroll-run.js';
export * from './vehicle-allocation.js';
export * from './workshop-job-card.js';
export * from './workshop-warranty-claim.js';
export * from './pr-approval.js';
export * from './po-approval.js';
export * from './asset-disposal.js';

import { assetDisposalWorkflow } from './asset-disposal.js';
import { aiModelPromotionWorkflow } from './ai-model-promotion.js';
import { bookingApprovalWorkflow } from './booking-approval.js';
import { bookingDeliveryPipelineWorkflow } from './booking-delivery-pipeline.js';
import { campaignApprovalWorkflow } from './campaign-approval.js';
import { complaintEscalationWorkflow } from './complaint-escalation.js';
import { deliveryHandoverWorkflow } from './delivery-handover.js';
import { discountApprovalWorkflow } from './discount-approval.js';
import { leadAssignmentWorkflow } from './lead-assignment.js';
import { leaveApprovalWorkflow } from './leave-approval.js';
import { loanApprovalWorkflow } from './loan-approval.js';
import { payrollRunWorkflow } from './payroll-run.js';
import { poApprovalWorkflow } from './po-approval.js';
import { prApprovalWorkflow } from './pr-approval.js';
import { vehicleAllocationWorkflow } from './vehicle-allocation.js';
import { workshopJobCardWorkflow } from './workshop-job-card.js';
import { workshopWarrantyClaimWorkflow } from './workshop-warranty-claim.js';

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

export const wave3WorkflowDefinitions = [
  prApprovalWorkflow,
  poApprovalWorkflow,
  assetDisposalWorkflow,
  campaignApprovalWorkflow,
  leaveApprovalWorkflow,
  payrollRunWorkflow,
] as const;

export const aiWorkflowDefinitions = [aiModelPromotionWorkflow] as const;

export const workflowDefinitions = [
  ...wave1WorkflowDefinitions,
  ...wave2WorkflowDefinitions,
  ...wave3WorkflowDefinitions,
  ...aiWorkflowDefinitions,
] as const;
