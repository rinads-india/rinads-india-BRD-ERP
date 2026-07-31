import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

export function WorkshopTable({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-border/80 px-5 py-4">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B87333]">Workshop OS</p>
        <h2 className="mt-2 font-display text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </Card>
  );
}
