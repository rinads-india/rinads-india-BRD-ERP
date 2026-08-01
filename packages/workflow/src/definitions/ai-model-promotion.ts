import { defineWorkflow } from '../definition.js';

export const aiModelPromotionWorkflow = defineWorkflow(
  'ai-model-promotion',
  'AI Model Promotion',
)
  .step({ code: 'draft', name: 'Draft model candidate', type: 'start', roles: ['ai.engineer'], slaHours: 24 })
  .step({
    code: 'evaluate',
    name: 'Evaluate model quality and safety',
    type: 'task',
    roles: ['ai.engineer', 'data.scientist'],
    slaHours: 24,
  })
  .step({
    code: 'approve',
    name: 'Approve production promotion',
    type: 'approval',
    roles: ['ai.governance', 'technology.manager'],
    slaHours: 8,
  })
  .step({
    code: 'production',
    name: 'Production model active',
    type: 'end',
    roles: ['ai.engineer', 'technology.manager'],
    final: true,
  })
  .transition({
    from: 'draft',
    to: 'evaluate',
    action: 'submit_for_evaluation',
    roles: ['ai.engineer'],
    label: 'Submit for evaluation',
  })
  .transition({
    from: 'evaluate',
    to: 'draft',
    action: 'request_changes',
    roles: ['ai.governance', 'data.scientist'],
    label: 'Request changes',
  })
  .transition({
    from: 'evaluate',
    to: 'approve',
    action: 'submit_for_approval',
    roles: ['data.scientist', 'ai.engineer'],
    label: 'Submit for approval',
  })
  .transition({
    from: 'approve',
    to: 'evaluate',
    action: 'reject',
    roles: ['ai.governance', 'technology.manager'],
    label: 'Reject',
  })
  .transition({
    from: 'approve',
    to: 'production',
    action: 'promote',
    roles: ['ai.governance', 'technology.manager'],
    label: 'Promote to production',
  })
  .build();
