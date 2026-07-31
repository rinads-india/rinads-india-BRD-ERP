import type { BookingPipelineBooking } from '@brd-one/domain-sales';
import { bookingStageHref, pipelineStageOrder } from '@/components/pipeline/stage-routes';
import { bookingSummary as buildBookingSummary } from '@/server/booking-pipeline';

export const bookingSummary = buildBookingSummary;

export function stageHref(bookingId: string, stageNumber: number) {
  return bookingStageHref(bookingId, pipelineStageOrder[stageNumber - 1]);
}

export function stageNavigation(booking: BookingPipelineBooking, stageNumber: number) {
  return {
    previousHref: stageNumber > 1 ? stageHref(booking.id, stageNumber - 1) : undefined,
    nextHref: stageNumber < pipelineStageOrder.length ? stageHref(booking.id, stageNumber + 1) : '/sales/bookings',
  };
}
