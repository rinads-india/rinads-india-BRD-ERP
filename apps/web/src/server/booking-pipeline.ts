import type {
  BookingPipelineAction,
  BookingPipelineActor,
  BookingPipelineBooking,
  BookingPipelineFilters,
  BookingPipelineListItem,
  BookingPipelineStageCode,
  BookingPipelineStageWorkspace,
} from '@brd-one/domain-sales';
import { contextFromAuth, getCompositionRoot } from '@/server/composition-root';

const serverContext = () =>
  contextFromAuth({
    subject: '00000000-0000-4000-8000-000000000101',
    tenantId: '00000000-0000-4000-8000-000000000001',
    scopes: ['sales:write'],
    roles: ['sales.admin'],
    branchIds: ['00000000-0000-4000-8000-000000000201'],
  });

export function listPipelineBookings(
  filters: BookingPipelineFilters = {},
): Promise<readonly BookingPipelineListItem[]> {
  return getCompositionRoot().listPipelineBookings(serverContext(), filters);
}

export function getPipelineBooking(id: string): Promise<BookingPipelineBooking | null> {
  return getCompositionRoot().getPipelineBooking(serverContext(), id);
}

export function advancePipelineStage(
  bookingId: string,
  action: BookingPipelineAction,
  actor: BookingPipelineActor,
): Promise<BookingPipelineBooking> {
  return getCompositionRoot().advancePipelineStage(serverContext(), bookingId, action, actor);
}

export function getStageWorkspace(
  bookingId: string,
  stageCode: BookingPipelineStageCode,
): Promise<BookingPipelineStageWorkspace | null> {
  return getCompositionRoot().getPipelineStageWorkspace(serverContext(), bookingId, stageCode);
}

export function bookingSummary(booking: BookingPipelineBooking) {
  return {
    customer: booking.customer.name,
    vehicle: `${booking.vehicle.model} ${booking.vehicle.variant}`,
    amount: booking.amount,
    date: booking.expectedDelivery,
    executive: booking.executive,
  };
}
