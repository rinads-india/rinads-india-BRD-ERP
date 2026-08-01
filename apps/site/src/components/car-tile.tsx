import { Car, CarFront } from 'lucide-react';
import type { CarModel } from '@/lib/models';
import { cn } from '@/lib/utils';
import { LinkButton } from '@/components/ui/button';

export function CarTile({ model }: { model: CarModel }) {
  const isNexa = model.vertical === 'NEXA';
  return (
    <div className="group flex flex-col rounded-3xl border border-border bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-lifted">
      <div
        className={cn(
          'flex h-32 items-center justify-center rounded-2xl',
          isNexa ? 'bg-nexa-blue/8' : 'bg-arena-red/8',
        )}
      >
        {model.bodyType === 'Van' ? (
          <Car className={cn('size-16', isNexa ? 'text-nexa-blue' : 'text-arena-red')} strokeWidth={1.25} />
        ) : (
          <CarFront className={cn('size-16', isNexa ? 'text-nexa-blue' : 'text-arena-red')} strokeWidth={1.25} />
        )}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.14em]',
            isNexa ? 'bg-nexa-blue/10 text-nexa-blue' : 'bg-arena-red/10 text-arena-red',
          )}
        >
          {isNexa ? 'NEXA' : 'ARENA'}
        </span>
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.1em] text-muted-foreground">
          {model.bodyType}
        </span>
      </div>
      <h3 className="mt-3 font-display text-xl font-bold text-navy">{model.name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{model.tagline}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        Ex-showroom, from <span className="font-extrabold text-navy">{model.priceFrom}</span>
      </p>
      <div className="mt-5 flex gap-2">
        <LinkButton href="/finance-insurance" variant="outline" size="sm" className="flex-1 justify-center">
          EMI Calc
        </LinkButton>
        <LinkButton href="/contact" variant="primary" size="sm" className="flex-1 justify-center">
          Book Now
        </LinkButton>
      </div>
    </div>
  );
}
