import { defineWorkflow } from '../definition.js';

export const poApprovalWorkflow = defineWorkflow(
  'procurement-po-approval',
  'Purchase Order Approval',
  1,
)
  .step({
    code: 'po_draft',
    name: 'PO draft and commercial validation',
    type: 'start',
    roles: ['procurement.buyer'],
    slaHours: 8,
  })
  .step({
    code: 'vendor_compliance_check',
    name: 'Vendor compliance and contract check',
    type: 'task',
    roles: ['procurement.manager', 'compliance.officer'],
    slaHours: 8,
  })
  .step({
    code: 'budget_commitment',
    name: 'Budget commitment and tax review',
    type: 'task',
    roles: ['finance.controller', 'accounts.payable'],
    slaHours: 8,
  })
  .step({
    code: 'management_approval',
    name: 'Management approval',
    type: 'approval',
    roles: ['department.head', 'dealer.principal'],
    slaHours: 12,
  })
  .step({
    code: 'released_to_vendor',
    name: 'Released to vendor',
    type: 'end',
    roles: ['procurement.buyer'],
    final: true,
  })
  .transition({
    from: 'po_draft',
    to: 'vendor_compliance_check',
    action: 'submit',
    roles: ['procurement.buyer'],
    label: 'Submit PO',
  })
  .transition({
    from: 'vendor_compliance_check',
    to: 'budget_commitment',
    action: 'compliance_clear',
    roles: ['procurement.manager', 'compliance.officer'],
    label: 'Compliance cleared',
  })
  .transition({
    from: 'budget_commitment',
    to: 'management_approval',
    action: 'commit_budget',
    roles: ['finance.controller', 'accounts.payable'],
    label: 'Commit budget',
  })
  .transition({
    from: 'management_approval',
    to: 'released_to_vendor',
    action: 'approve_release',
    roles: ['department.head', 'dealer.principal'],
    label: 'Approve and release',
  })
  .transition({
    from: 'vendor_compliance_check',
    to: 'po_draft',
    action: 'return_for_vendor_clearance',
    roles: ['procurement.manager', 'compliance.officer'],
    label: 'Return for vendor clearance',
  })
  .transition({
    from: 'budget_commitment',
    to: 'po_draft',
    action: 'return_for_budget_revision',
    roles: ['finance.controller', 'accounts.payable'],
    label: 'Return for budget revision',
  })
  .transition({
    from: 'management_approval',
    to: 'budget_commitment',
    action: 'return_for_finance_review',
    roles: ['department.head', 'dealer.principal'],
    label: 'Return for finance review',
  })
  .build();
