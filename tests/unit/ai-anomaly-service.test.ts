import { describe, expect, it } from 'vitest';

import { AnomalyDetectionService } from '../../packages/domain-ai/src/application/services/AnomalyDetectionService.js';

describe('AnomalyDetectionService', () => {
  it('detects high z-score anomalies above the configured threshold', async () => {
    const service = new AnomalyDetectionService();

    const result = await service.detect({
      threshold: 1.5,
      series: [
        { timestamp: new Date('2026-01-01T00:00:00.000Z'), value: 10 },
        { timestamp: new Date('2026-01-02T00:00:00.000Z'), value: 10 },
        { timestamp: new Date('2026-01-03T00:00:00.000Z'), value: 10 },
        { timestamp: new Date('2026-01-04T00:00:00.000Z'), value: 20 },
      ],
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.value.mean).toBe(12.5);
    expect(result.value.standardDeviation).toBeCloseTo(4.3301, 4);
    expect(result.value.anomalies).toHaveLength(1);
    expect(result.value.anomalies[0]).toMatchObject({
      value: 20,
      direction: 'high',
    });
    expect(result.value.anomalies[0]?.zScore).toBeCloseTo(1.732, 3);
  });

  it('returns no anomalies for a constant series', async () => {
    const service = new AnomalyDetectionService();

    const result = await service.detect({
      series: [
        { timestamp: new Date('2026-01-01T00:00:00.000Z'), value: 7 },
        { timestamp: new Date('2026-01-02T00:00:00.000Z'), value: 7 },
        { timestamp: new Date('2026-01-03T00:00:00.000Z'), value: 7 },
      ],
    });

    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.value.standardDeviation).toBe(0);
    expect(result.value.anomalies).toEqual([]);
  });
});
