import { defineWorkflow } from '../definition.js';

export const workshopWarrantyClaimWorkflow = defineWorkflow(
  'workshop-warranty-claim',
  'Workshop Warranty Claim',
  1,
)
  .step({
    code: 'claim_capture',
    name: 'Claim capture and evidence pack',
    type: 'start',
    roles: ['warranty.executive', 'service.advisor'],
    slaHours: 4,
  })
  .step({
    code: 'technical_validation',
    name: 'Technical validation',
    type: 'task',
    roles: ['warranty.manager', 'diagnostic.technician', 'workshop.manager'],
    slaHours: 8,
  })
  .step({
    code: 'oem_submission',
    name: 'OEM submission',
    type: 'system',
    roles: ['warranty.executive'],
    slaHours: 4,
  })
  .step({
    code: 'oem_adjudication',
    name: 'OEM adjudication follow-up',
    type: 'approval',
    roles: ['warranty.executive', 'warranty.manager'],
    slaHours: 72,
  })
  .step({
    code: 'parts_recovery',
    name: 'Failed parts recovery',
    type: 'task',
    roles: ['parts.executive', 'warranty.executive'],
    slaHours: 24,
  })
  .step({
    code: 'claim_settlement',
    name: 'Claim settlement and ledger posting',
    type: 'task',
    roles: ['warranty.manager', 'accounts.executive'],
    slaHours: 24,
  })
  .step({
    code: 'claim_closed',
    name: 'Warranty claim closed',
    type: 'end',
    roles: ['service.manager', 'accounts.manager'],
    slaHours: 120,
    final: true,
  })
  .transition({
    from: 'claim_capture',
    to: 'technical_validation',
    action: 'submit_for_validation',
    roles: ['warranty.executive', 'service.advisor'],
    label: 'Submit for technical validation',
  })
  .transition({
    from: 'technical_validation',
    to: 'oem_submission',
    action: 'validate',
    roles: ['warranty.manager', 'workshop.manager'],
    label: 'Validate claim',
  })
  .transition({
    from: 'oem_submission',
    to: 'oem_adjudication',
    action: 'submit_to_oem',
    roles: ['warranty.executive'],
    label: 'Submit to OEM',
  })
  .transition({
    from: 'oem_adjudication',
    to: 'parts_recovery',
    action: 'oem_approved',
    roles: ['warranty.executive', 'warranty.manager'],
    label: 'OEM approved',
  })
  .transition({
    from: 'parts_recovery',
    to: 'claim_settlement',
    action: 'recover_parts',
    roles: ['parts.executive', 'warranty.executive'],
    label: 'Recover failed parts',
  })
  .transition({
    from: 'claim_settlement',
    to: 'claim_closed',
    action: 'settle',
    roles: ['warranty.manager', 'accounts.executive'],
    label: 'Settle claim',
  })
  .transition({
    from: 'technical_validation',
    to: 'claim_capture',
    action: 'evidence_required',
    roles: ['warranty.manager', 'warranty.executive'],
    label: 'Request more evidence',
  })
  .transition({
    from: 'oem_submission',
    to: 'technical_validation',
    action: 'submission_rejected',
    roles: ['warranty.executive', 'warranty.manager'],
    label: 'Correct rejected OEM submission',
  })
  .transition({
    from: 'oem_adjudication',
    to: 'claim_closed',
    action: 'oem_rejected',
    roles: ['warranty.manager'],
    label: 'Close as OEM rejected',
  })
  .transition({
    from: 'parts_recovery',
    to: 'parts_recovery',
    action: 'sla_escalate',
    roles: ['warranty.manager', 'parts.manager'],
    label: 'Escalate parts recovery SLA',
  })
  .transition({
    from: 'oem_adjudication',
    to: 'oem_adjudication',
    action: 'sla_escalate',
    roles: ['warranty.manager', 'service.manager'],
    label: 'Escalate OEM adjudication SLA',
  })
  .build();
