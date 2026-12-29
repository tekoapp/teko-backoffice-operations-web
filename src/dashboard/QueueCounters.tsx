import { EmptyState, useI18n, useT } from '@konnectere/ui';
import { Link } from 'react-router';
import { operationsMessages } from '../i18n/messages';
import { MetricCard } from './Section';
import type { PanelCounters } from './types';

/** Colas en el orden en que se muestran; `to` apunta al módulo que las resuelve. */
const QUEUES: { key: keyof PanelCounters; to?: string }[] = [
  { key: 'refundRequestsPending', to: '/finance' },
  { key: 'manualRefundsPending' },
  { key: 'disputesOpen' },
  { key: 'documentsPending' },
  { key: 'portfolioPending' },
];

export function QueueCounters({ counters }: { counters: PanelCounters }) {
  const t = useT(operationsMessages.ns);
  const { formatNumber } = useI18n();
  const visible = QUEUES.filter(({ key }) => counters[key] !== undefined);

  if (visible.length === 0) return <EmptyState title={t('queues.empty')} />;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      {visible.map(({ key, to }) => (
        <MetricCard
          key={key}
          title={t(`queue.${key}`)}
          value={formatNumber(counters[key] ?? 0)}
          footer={
            to && (
              <Link to={to} className="text-sm font-medium text-primary underline">
                {t(`queue.${key}.link`)}
              </Link>
            )
          }
        />
      ))}
    </div>
  );
}
