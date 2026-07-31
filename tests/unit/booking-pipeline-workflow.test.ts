import { describe, expect, it } from 'vitest';

import {
  BOOKING_PIPELINE_META,
  bookingDeliveryPipelineWorkflow,
} from '../../packages/workflow/src/definitions/booking-delivery-pipeline.js';

const pipelineStages = [
  'booking_verification',
  'clearance_allocation',
  'invoicing_accounts',
  'insurance_rto',
  'fitment_pdi',
  'delivery',
  'closed_won',
] as const;

describe('booking delivery pipeline workflow', () => {
  it('builds the seven-stage booking delivery pipeline', () => {
    expect(bookingDeliveryPipelineWorkflow.id).toBe('booking-delivery-pipeline');
    expect(Object.keys(bookingDeliveryPipelineWorkflow.steps)).toHaveLength(7);
    expect(bookingDeliveryPipelineWorkflow.initialStep).toBe('booking_verification');
  });

  it('marks closed_won as the final CRM stage', () => {
    expect(bookingDeliveryPipelineWorkflow.steps.closed_won).toMatchObject({
      code: 'closed_won',
      type: 'end',
      final: true,
      slaHours: 48,
    });
  });

  it('allows advance transitions through the pipeline in order', () => {
    for (let index = 0; index < pipelineStages.length - 1; index += 1) {
      expect(bookingDeliveryPipelineWorkflow.transitions).toContainEqual(
        expect.objectContaining({
          from: pipelineStages[index],
          to: pipelineStages[index + 1],
          action: 'advance',
        }),
      );
    }
  });

  it('documents twelve optimized activities nested in seven CRM stages', () => {
    expect(BOOKING_PIPELINE_META.optimization).toMatchObject({
      fromSteps: 38,
      toActivities: 12,
      crmStages: 7,
    });
    expect(BOOKING_PIPELINE_META.stages).toHaveLength(7);
    expect(BOOKING_PIPELINE_META.stages.flatMap((stage) => stage.activities)).toHaveLength(12);
  });
});
