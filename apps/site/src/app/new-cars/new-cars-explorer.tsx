'use client';

import { useMemo, useState } from 'react';
import { CarTile } from '@/components/car-tile';
import { carModels } from '@/lib/models';
import { cn } from '@/lib/utils';

const filters = ['All', 'ARENA', 'NEXA', 'Hatchback', 'Sedan', 'MUV', 'SUV', 'Van'] as const;

export function NewCarsExplorer() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return carModels;
    return carModels.filter((model) => model.vertical === active || model.bodyType === active);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-bold transition',
              active === filter
                ? 'border-arena-red bg-arena-red text-white'
                : 'border-border bg-white text-navy/70 hover:border-arena-red/40',
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((model) => (
          <CarTile key={model.name} model={model} />
        ))}
      </div>
    </div>
  );
}
