import { defineWorkflow } from '../definition.js';

export const assetDisposalWorkflow = defineWorkflow('asset-disposal', 'Asset Disposal Approval', 1)
  .step({
    code: 'disposal_request',
    name: 'Disposal request and asset validation',
    type: 'start',
    roles: ['asset.custodian', 'asset.manager'],
    slaHours: 8,
  })
  .step({
    code: 'valuation_review',
    name: 'Valuation and book-value review',
    type: 'task',
    roles: ['asset.manager', 'finance.controller'],
    slaHours: 16,
  })
  .step({
    code: 'disposal_committee',
    name: 'Disposal committee approval',
    type: 'approval',
    roles: ['department.head', 'finance.controller', 'dealer.principal'],
    slaHours: 24,
  })
  .step({
    code: 'sale_or_writeoff',
    name: 'Sale, scrap, donation, or write-off execution',
    type: 'task',
    roles: ['asset.manager', 'accounts.executive'],
    slaHours: 24,
  })
  .step({
    code: 'asset_retired',
    name: 'Asset retired from books',
    type: 'end',
    roles: ['finance.controller', 'asset.manager'],
    final: true,
  })
  .transition({
    from: 'disposal_request',
    to: 'valuation_review',
    action: 'submit',
    roles: ['asset.custodian', 'asset.manager'],
    label: 'Submit disposal request',
  })
  .transition({
    from: 'valuation_review',
    to: 'disposal_committee',
    action: 'valuation_complete',
    roles: ['asset.manager', 'finance.controller'],
    label: 'Complete valuation',
  })
  .transition({
    from: 'disposal_committee',
    to: 'sale_or_writeoff',
    action: 'approve_disposal',
    roles: ['department.head', 'finance.controller', 'dealer.principal'],
    label: 'Approve disposal',
  })
  .transition({
    from: 'sale_or_writeoff',
    to: 'asset_retired',
    action: 'post_retirement',
    roles: ['accounts.executive', 'finance.controller'],
    label: 'Post retirement',
  })
  .transition({
    from: 'valuation_review',
    to: 'disposal_request',
    action: 'return_for_asset_details',
    roles: ['asset.manager', 'finance.controller'],
    label: 'Return for asset details',
  })
  .transition({
    from: 'disposal_committee',
    to: 'valuation_review',
    action: 'request_revaluation',
    roles: ['department.head', 'finance.controller', 'dealer.principal'],
    label: 'Request revaluation',
  })
  .transition({
    from: 'sale_or_writeoff',
    to: 'valuation_review',
    action: 'execution_variance',
    roles: ['asset.manager', 'accounts.executive'],
    label: 'Return for execution variance',
  })
  .build();
