import { bookingStageHref, pipelineStageOrder } from '@/components/pipeline/stage-routes';
import { pipelineBooking } from '@/lib/fixtures/booking-pipeline';

export const bookingSummary = {
  customer: pipelineBooking.customer.name,
  vehicle: `${pipelineBooking.vehicle.model} ${pipelineBooking.vehicle.variant}`,
  amount: pipelineBooking.amount,
  date: pipelineBooking.expectedDelivery,
  executive: pipelineBooking.executive,
};

export function stageHref(stageNumber: number) {
  return bookingStageHref(pipelineBooking.id, pipelineStageOrder[stageNumber - 1]);
}

export function stageNavigation(stageNumber: number) {
  return {
    previousHref: stageNumber > 1 ? stageHref(stageNumber - 1) : undefined,
    nextHref: stageNumber < pipelineStageOrder.length ? stageHref(stageNumber + 1) : '/sales/bookings',
  };
}
