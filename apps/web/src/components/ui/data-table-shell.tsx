import { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

export function DataTableShell({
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
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="overflow-x-auto">{children}</div>
      <div className="border-t border-border/80 bg-secondary/50 px-5 py-3 text-xs text-muted-foreground">
        AG Grid enterprise table integration placeholder: virtual rows, saved views, exports, and audit
        overlays will mount here.
      </div>
    </Card>
  );
}
