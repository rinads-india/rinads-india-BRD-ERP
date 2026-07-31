import { defineWorkflow } from '../definition.js';

export const prApprovalWorkflow = defineWorkflow(
  'procurement-pr-approval',
  'Purchase Requisition Approval',
  1,
)
  .step({
    code: 'draft_requisition',
    name: 'Draft requisition',
    type: 'start',
    roles: ['requester', 'department.user'],
    slaHours: 8,
  })
  .step({
    code: 'budget_review',
    name: 'Budget and cost-center review',
    type: 'task',
    roles: ['department.head', 'budget.owner'],
    slaHours: 8,
  })
  .step({
    code: 'procurement_review',
    name: 'Procurement policy and sourcing review',
    type: 'task',
    roles: ['procurement.buyer', 'procurement.manager'],
    slaHours: 12,
  })
  .step({
    code: 'financial_approval',
    name: 'Financial approval',
    type: 'approval',
    roles: ['finance.controller', 'dealer.principal'],
    slaHours: 12,
  })
  .step({
    code: 'approved_for_sourcing',
    name: 'Approved for sourcing',
    type: 'end',
    roles: ['procurement.buyer'],
    final: true,
  })
  .transition({
    from: 'draft_requisition',
    to: 'budget_review',
    action: 'submit',
    roles: ['requester'],
    label: 'Submit requisition',
  })
  .transition({
    from: 'budget_review',
    to: 'procurement_review',
    action: 'budget_accept',
    roles: ['department.head', 'budget.owner'],
    label: 'Budget accepted',
  })
  .transition({
    from: 'procurement_review',
    to: 'financial_approval',
    action: 'policy_accept',
    roles: ['procurement.buyer', 'procurement.manager'],
    label: 'Procurement review complete',
  })
  .transition({
    from: 'financial_approval',
    to: 'approved_for_sourcing',
    action: 'approve',
    roles: ['finance.controller', 'dealer.principal'],
    label: 'Approve requisition',
  })
  .transition({
    from: 'budget_review',
    to: 'draft_requisition',
    action: 'return_for_budget_details',
    roles: ['department.head', 'budget.owner'],
    label: 'Return for budget details',
  })
  .transition({
    from: 'procurement_review',
    to: 'draft_requisition',
    action: 'return_for_specification',
    roles: ['procurement.buyer', 'procurement.manager'],
    label: 'Return for specification changes',
  })
  .transition({
    from: 'financial_approval',
    to: 'procurement_review',
    action: 'return_for_commercial_review',
    roles: ['finance.controller', 'dealer.principal'],
    label: 'Return for commercial review',
  })
  .build();
