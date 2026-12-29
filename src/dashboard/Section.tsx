import { Card, CardContent, CardHeader, CardTitle } from '@konnectere/ui';
import { useId, type ReactNode } from 'react';

export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export interface Metric {
  label: string;
  value: string;
}

export function MetricCard({
  title,
  value,
  metrics = [],
  footer,
}: {
  title: string;
  value: string;
  metrics?: Metric[];
  footer?: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
        {metrics.length > 0 && (
          <dl className="text-sm">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex justify-between gap-2">
                <dt className="text-muted-foreground">{metric.label}</dt>
                <dd className="tabular-nums">{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {footer}
      </CardContent>
    </Card>
  );
}
