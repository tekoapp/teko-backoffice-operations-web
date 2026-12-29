import { EmptyState, useI18n, useT } from '@konnectere/ui';
import { operationsMessages } from '../i18n/messages';
import { usePaymentSummary, usePaymentTrends } from './api';
import { QueryState } from './QueryState';
import { MetricCard, Section } from './Section';
import type { PaymentSummary, PaymentTrends } from './types';

function Summary({ summary }: { summary: PaymentSummary }) {
  const t = useT(operationsMessages.ns);
  const { formatNumber } = useI18n();

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <MetricCard
        title={t('payments.total')}
        value={formatNumber(summary.totalPayments)}
        metrics={[
          { label: t('payments.successful'), value: formatNumber(summary.successfulPayments) },
          { label: t('payments.pending'), value: formatNumber(summary.pendingPayments) },
          { label: t('payments.failed'), value: formatNumber(summary.failedPayments) },
        ]}
      />
      <MetricCard title={t('payments.amount')} value={formatNumber(summary.totalAmount)} />
      <MetricCard title={t('payments.average')} value={formatNumber(summary.averageAmount)} />
      <MetricCard
        title={t('payments.successRate')}
        value={`${formatNumber(summary.successRate, { maximumFractionDigits: 2 })} %`}
      />
    </div>
  );
}

/** Tabla con una barra proporcional al monto: el dato se lee sin depender del color ni del gráfico. */
function Trends({ trends }: Pick<PaymentTrends, 'trends'>) {
  const t = useT(operationsMessages.ns);
  const { formatDate, formatNumber } = useI18n();
  if (trends.length === 0) return <EmptyState title={t('trends.empty')} />;
  const max = Math.max(...trends.map((item) => item.amount), 1);

  return (
    <div className="overflow-x-auto rounded-md border">
      <table className="w-full text-sm">
        <caption className="sr-only">{t('trends.title')}</caption>
        <thead className="border-b bg-muted/50 text-left">
          <tr>
            <th scope="col" className="p-2">
              {t('trends.date')}
            </th>
            <th scope="col" className="p-2 text-right">
              {t('trends.count')}
            </th>
            <th scope="col" className="p-2 text-right">
              {t('trends.amount')}
            </th>
            <td aria-hidden className="w-1/2" />
          </tr>
        </thead>
        <tbody>
          {trends.map((item) => (
            <tr key={item.date} className="border-b last:border-0">
              <th scope="row" className="p-2 text-left font-normal">
                {/* La fecha viene sin hora: se formatea en UTC para no correrla un día. */}
                {formatDate(item.date, { dateStyle: 'medium', timeZone: 'UTC' })}
              </th>
              <td className="p-2 text-right tabular-nums">{formatNumber(item.count)}</td>
              <td className="p-2 text-right tabular-nums">{formatNumber(item.amount)}</td>
              <td aria-hidden className="p-2">
                <div
                  className="h-2 rounded bg-primary"
                  style={{ width: `${(item.amount / max) * 100}%` }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Payments() {
  const t = useT(operationsMessages.ns);
  const summary = usePaymentSummary();
  const trends = usePaymentTrends();

  return (
    <Section title={t('section.payments')}>
      <QueryState query={summary}>{(data) => <Summary summary={data} />}</QueryState>
      <QueryState query={trends}>{(data) => <Trends trends={data.trends} />}</QueryState>
    </Section>
  );
}
