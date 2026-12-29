import { useI18n, useT } from '@konnectere/ui';
import { operationsMessages } from '../i18n/messages';
import { MetricCard, type Metric } from './Section';
import type { DashboardStats } from './types';

export function ActivityCards({ stats }: { stats: DashboardStats }) {
  const t = useT(operationsMessages.ns);
  const { formatNumber } = useI18n();
  const metric = (key: string, value: number): Metric => ({
    label: t(key),
    value: formatNumber(value),
  });
  const growth = (value: number): Metric => ({
    label: t('metric.growth'),
    value: `${value > 0 ? '+' : ''}${formatNumber(value)} %`,
  });
  const { users, professionals, services, revenue, ratings } = stats;

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
      <MetricCard
        title={t('card.users')}
        value={formatNumber(users.total)}
        metrics={[
          metric('metric.new', users.new),
          metric('metric.active', users.active),
          growth(users.growth),
        ]}
      />
      <MetricCard
        title={t('card.professionals')}
        value={formatNumber(professionals.total)}
        metrics={[
          metric('metric.new', professionals.new),
          metric('metric.verified', professionals.verified),
          growth(professionals.growth),
        ]}
      />
      <MetricCard
        title={t('card.services')}
        value={formatNumber(services.total)}
        metrics={[
          metric('metric.active', services.active),
          metric('metric.completed', services.completed),
          metric('metric.pending', services.pending),
          growth(services.growth),
        ]}
      />
      <MetricCard
        title={t('card.revenue')}
        value={formatNumber(revenue.total)}
        metrics={[
          metric('metric.period', revenue.period),
          metric('metric.average', revenue.average),
          growth(revenue.growth),
        ]}
      />
      <MetricCard
        title={t('card.ratings')}
        value={formatNumber(ratings.average, { maximumFractionDigits: 2 })}
        metrics={[metric('metric.total', ratings.total), metric('metric.period', ratings.period)]}
      />
    </div>
  );
}
