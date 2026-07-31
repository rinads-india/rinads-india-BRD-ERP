import { Clock3 } from 'lucide-react';

export type ActivityTimelineItem = {
  time: string;
  title: string;
  actor: string;
};

export function ActivityTimeline({ items }: { items: readonly ActivityTimelineItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={`${item.time}-${item.title}`} className="relative flex gap-4">
          {index < items.length - 1 ? (
            <span className="absolute left-5 top-11 h-[calc(100%-1rem)] w-px bg-border" />
          ) : null}
          <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-2xl border border-[#B87333]/25 bg-[#B87333]/10 text-[#B87333]">
            <Clock3 className="size-4" />
          </span>
          <div className="min-w-0 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{item.time}</p>
            <p className="mt-1 font-semibold text-foreground">{item.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.actor}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
