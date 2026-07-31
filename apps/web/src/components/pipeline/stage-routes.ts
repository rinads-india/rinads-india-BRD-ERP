import type { PipelineStageCode } from '@/lib/fixtures/booking-pipeline';

export const pipelineStageOrder: PipelineStageCode[] = [
  'booking_verification',
  'clearance_allocation',
  'invoicing_accounts',
  'insurance_rto',
  'fitment_pdi',
  'delivery',
  'closed_won',
];

export const pipelineStageRouteSegments: Record<PipelineStageCode, string> = {
  booking_verification: 'verification',
  clearance_allocation: 'clearance',
  invoicing_accounts: 'invoicing',
  insurance_rto: 'insurance-rto',
  fitment_pdi: 'fitment-pdi',
  delivery: 'delivery',
  closed_won: 'closed-won',
};

export function bookingStageHref(bookingId: string, code: PipelineStageCode) {
  return `/sales/bookings/${bookingId}/${pipelineStageRouteSegments[code]}`;
}
