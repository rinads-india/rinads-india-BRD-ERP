import { BOOKING_PIPELINE_STAGES, OPTIMIZED_PROCESS_ACTIVITIES } from '@brd-one/shared';

import { defineWorkflow } from '../definition.js';

export const BOOKING_PIPELINE_META = {
  id: 'booking-delivery-pipeline',
  name: 'Booking Delivery Pipeline',
  dealership: {
    group: 'BRD Group',
    brand: 'Maruti Suzuki NEXA',
    branch: 'NEXA Thrissur',
  },
  optimization: {
    fromSteps: 38,
    toActivities: 12,
    crmStages: 7,
  },
  stages: BOOKING_PIPELINE_STAGES.map((stage) => ({
    ...stage,
    activities: OPTIMIZED_PROCESS_ACTIVITIES.filter(
      (activity) => activity.stageCode === stage.code,
    ),
  })),
} as const;

export const bookingDeliveryPipelineWorkflow = defineWorkflow(
  'booking-delivery-pipeline',
  'Booking Delivery Pipeline',
)
  .step({
    code: 'booking_verification',
    name: 'Booking verification',
    type: 'start',
    roles: ['sales.consultant', 'call_center.agent'],
    slaHours: 2,
  })
  .step({
    code: 'clearance_allocation',
    name: 'Clearance & allocation',
    type: 'task',
    roles: ['branch.coordinator', 'true_value.evaluator', 'finance.officer', 'isl.coordinator'],
    slaHours: 4,
  })
  .step({
    code: 'invoicing_accounts',
    name: 'Invoicing & accounts',
    type: 'task',
    roles: ['billing.executive', 'accounts.executive'],
    slaHours: 2,
  })
  .step({
    code: 'insurance_rto',
    name: 'Insurance & RTO',
    type: 'task',
    roles: ['insurance.executive', 'registration.executive'],
    slaHours: 24,
  })
  .step({
    code: 'fitment_pdi',
    name: 'Fitment & PDI',
    type: 'task',
    roles: ['accessories.executive', 'pdi.inspector'],
    slaHours: 4,
  })
  .step({
    code: 'delivery',
    name: 'Delivery',
    type: 'task',
    roles: ['delivery.coordinator', 'sales.consultant'],
    slaHours: 2,
  })
  .step({
    code: 'closed_won',
    name: 'Closed won',
    type: 'end',
    roles: ['crm.manager', 'management'],
    slaHours: 48,
    final: true,
  })
  .transition({
    from: 'booking_verification',
    to: 'clearance_allocation',
    action: 'advance',
    roles: ['sales.consultant', 'call_center.agent', 'branch.coordinator'],
    label: 'Advance to clearance & allocation',
  })
  .transition({
    from: 'clearance_allocation',
    to: 'invoicing_accounts',
    action: 'advance',
    roles: ['branch.coordinator', 'billing.executive', 'accounts.executive'],
    label: 'Advance to invoicing & accounts',
  })
  .transition({
    from: 'invoicing_accounts',
    to: 'insurance_rto',
    action: 'advance',
    roles: [
      'billing.executive',
      'accounts.executive',
      'insurance.executive',
      'registration.executive',
    ],
    label: 'Advance to insurance & RTO',
  })
  .transition({
    from: 'insurance_rto',
    to: 'fitment_pdi',
    action: 'advance',
    roles: [
      'insurance.executive',
      'registration.executive',
      'accessories.executive',
      'pdi.inspector',
    ],
    label: 'Advance to fitment & PDI',
  })
  .transition({
    from: 'fitment_pdi',
    to: 'delivery',
    action: 'advance',
    roles: ['accessories.executive', 'pdi.inspector', 'delivery.coordinator'],
    label: 'Advance to delivery',
  })
  .transition({
    from: 'delivery',
    to: 'closed_won',
    action: 'advance',
    roles: ['delivery.coordinator', 'sales.consultant', 'crm.manager'],
    label: 'Advance to closed won',
  })
  .transition({
    from: 'clearance_allocation',
    to: 'booking_verification',
    action: 'reopen',
    roles: ['branch.coordinator', 'sales.consultant', 'call_center.agent'],
    label: 'Reopen booking verification',
  })
  .transition({
    from: 'invoicing_accounts',
    to: 'clearance_allocation',
    action: 'reopen',
    roles: ['billing.executive', 'accounts.executive', 'branch.coordinator'],
    label: 'Reopen clearance & allocation',
  })
  .transition({
    from: 'insurance_rto',
    to: 'invoicing_accounts',
    action: 'reopen',
    roles: [
      'insurance.executive',
      'registration.executive',
      'billing.executive',
      'accounts.executive',
    ],
    label: 'Reopen invoicing & accounts',
  })
  .transition({
    from: 'fitment_pdi',
    to: 'insurance_rto',
    action: 'reopen',
    roles: [
      'accessories.executive',
      'pdi.inspector',
      'insurance.executive',
      'registration.executive',
    ],
    label: 'Reopen insurance & RTO',
  })
  .transition({
    from: 'delivery',
    to: 'fitment_pdi',
    action: 'reopen',
    roles: ['delivery.coordinator', 'accessories.executive', 'pdi.inspector'],
    label: 'Reopen fitment & PDI',
  })
  .transition({
    from: 'closed_won',
    to: 'delivery',
    action: 'reopen',
    roles: ['crm.manager', 'management', 'delivery.coordinator'],
    label: 'Reopen delivery',
  })
  .transition({
    from: 'booking_verification',
    to: 'booking_verification',
    action: 'block',
    roles: ['sales.consultant', 'call_center.agent', 'crm.manager'],
    label: 'Block booking verification',
  })
  .transition({
    from: 'clearance_allocation',
    to: 'clearance_allocation',
    action: 'block',
    roles: [
      'branch.coordinator',
      'true_value.evaluator',
      'finance.officer',
      'isl.coordinator',
      'crm.manager',
    ],
    label: 'Block clearance & allocation',
  })
  .transition({
    from: 'invoicing_accounts',
    to: 'invoicing_accounts',
    action: 'block',
    roles: ['billing.executive', 'accounts.executive', 'crm.manager'],
    label: 'Block invoicing & accounts',
  })
  .transition({
    from: 'insurance_rto',
    to: 'insurance_rto',
    action: 'block',
    roles: ['insurance.executive', 'registration.executive', 'crm.manager'],
    label: 'Block insurance & RTO',
  })
  .transition({
    from: 'fitment_pdi',
    to: 'fitment_pdi',
    action: 'block',
    roles: ['accessories.executive', 'pdi.inspector', 'crm.manager'],
    label: 'Block fitment & PDI',
  })
  .transition({
    from: 'delivery',
    to: 'delivery',
    action: 'block',
    roles: ['delivery.coordinator', 'sales.consultant', 'crm.manager'],
    label: 'Block delivery',
  })
  .build();
