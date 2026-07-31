import { describe, expect, it } from 'vitest';

import { WAVE_1_EVENT_NAMES } from '@brd-one/shared';
import { getEventRegistryEntry, WAVE_1_EVENT_REGISTRY } from '@brd-one/events';

describe('Wave 1 event registry', () => {
  it('registers every shared Wave 1 event exactly once', () => {
    expect(Object.keys(WAVE_1_EVENT_REGISTRY).sort()).toEqual([...WAVE_1_EVENT_NAMES].sort());
  });

  it('returns stable routing metadata for sales booking events', () => {
    expect(getEventRegistryEntry('BookingCreated')).toEqual({
      eventName: 'BookingCreated',
      aggregateType: 'Booking',
      schemaVersion: 1,
      topic: 'sales.bookings',
    });
  });

  it('keeps registry topics in bounded-context namespaces', () => {
    for (const entry of Object.values(WAVE_1_EVENT_REGISTRY)) {
      expect(entry.topic).toMatch(/^[a-z_]+\.[a-z_]+$/);
      expect(entry.schemaVersion).toBeGreaterThanOrEqual(1);
    }
  });
});
