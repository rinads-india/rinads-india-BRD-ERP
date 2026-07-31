import { defineWorkflow } from '../definition.js';

export const workshopJobCardWorkflow = defineWorkflow('workshop-job-card', 'Workshop Job Card', 1)
  .step({
    code: 'appointment_intake',
    name: 'Appointment intake & vehicle receiving',
    type: 'start',
    roles: ['service.advisor', 'workshop.front_office'],
    slaHours: 1,
  })
  .step({
    code: 'diagnosis_estimate',
    name: 'Diagnosis and estimate approval',
    type: 'task',
    roles: ['service.advisor', 'diagnostic.technician', 'workshop.manager'],
    slaHours: 2,
  })
  .step({
    code: 'parts_reservation',
    name: 'Parts reservation and issue',
    type: 'task',
    roles: ['parts.executive', 'parts.manager'],
    slaHours: 1,
  })
  .step({
    code: 'bay_execution',
    name: 'Bay execution',
    type: 'task',
    roles: ['technician', 'floor.supervisor'],
    slaHours: 6,
  })
  .step({
    code: 'quality_gate',
    name: 'Quality inspection, wash, and road test',
    type: 'approval',
    roles: ['quality.inspector', 'floor.supervisor'],
    slaHours: 2,
  })
  .step({
    code: 'invoice_delivery',
    name: 'Invoice settlement and vehicle delivery',
    type: 'task',
    roles: ['billing.executive', 'service.advisor', 'cashier'],
    slaHours: 2,
  })
  .step({
    code: 'service_completed',
    name: 'Service completed',
    type: 'end',
    roles: ['service.manager', 'customer.care'],
    slaHours: 24,
    final: true,
  })
  .transition({
    from: 'appointment_intake',
    to: 'diagnosis_estimate',
    action: 'open_job_card',
    roles: ['service.advisor', 'workshop.front_office'],
    label: 'Open job card',
  })
  .transition({
    from: 'diagnosis_estimate',
    to: 'parts_reservation',
    action: 'approve_estimate',
    roles: ['service.advisor', 'workshop.manager'],
    label: 'Approve estimate',
  })
  .transition({
    from: 'parts_reservation',
    to: 'bay_execution',
    action: 'issue_parts',
    roles: ['parts.executive', 'parts.manager'],
    label: 'Issue reserved parts',
  })
  .transition({
    from: 'bay_execution',
    to: 'quality_gate',
    action: 'complete_work',
    roles: ['technician', 'floor.supervisor'],
    label: 'Complete workshop work',
  })
  .transition({
    from: 'quality_gate',
    to: 'invoice_delivery',
    action: 'quality_pass',
    roles: ['quality.inspector', 'floor.supervisor'],
    label: 'Quality gate passed',
  })
  .transition({
    from: 'invoice_delivery',
    to: 'service_completed',
    action: 'deliver_vehicle',
    roles: ['service.advisor', 'billing.executive', 'cashier'],
    label: 'Deliver vehicle',
  })
  .transition({
    from: 'diagnosis_estimate',
    to: 'appointment_intake',
    action: 'reopen_intake',
    roles: ['service.advisor', 'workshop.manager'],
    label: 'Reopen intake details',
  })
  .transition({
    from: 'parts_reservation',
    to: 'diagnosis_estimate',
    action: 'parts_unavailable',
    roles: ['parts.executive', 'service.advisor'],
    label: 'Return for estimate revision',
  })
  .transition({
    from: 'quality_gate',
    to: 'bay_execution',
    action: 'rework_required',
    roles: ['quality.inspector', 'floor.supervisor'],
    label: 'Send for rework',
  })
  .transition({
    from: 'invoice_delivery',
    to: 'quality_gate',
    action: 'delivery_hold',
    roles: ['service.advisor', 'service.manager'],
    label: 'Hold delivery for quality concern',
  })
  .transition({
    from: 'diagnosis_estimate',
    to: 'diagnosis_estimate',
    action: 'sla_escalate',
    roles: ['workshop.manager', 'service.manager'],
    label: 'Escalate diagnosis SLA',
  })
  .transition({
    from: 'bay_execution',
    to: 'bay_execution',
    action: 'sla_escalate',
    roles: ['floor.supervisor', 'workshop.manager'],
    label: 'Escalate bay execution SLA',
  })
  .build();
