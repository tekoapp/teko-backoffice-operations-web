import { RequirePermission, usePermission } from '@konnectere/auth-web';
import { PageHeader, useI18n, useT } from '@konnectere/ui';
import { operationsMessages } from '../i18n/messages';
import { PAGE_PERMISSION, PAYMENTS_AUDIT_PERMISSION } from '../permissions';
import { ActivityCards } from './ActivityCards';
import { useDashboardStats, usePanelCounters } from './api';
import { Payments } from './Payments';
import { QueryState } from './QueryState';
import { QueueCounters } from './QueueCounters';
import { Section } from './Section';
import { TIME_ZONE } from './time-zone';

function Content() {
  const t = useT(operationsMessages.ns);
  const { formatDate } = useI18n();
  const canAuditPayments = usePermission(PAYMENTS_AUDIT_PERMISSION);
  const stats = useDashboardStats();
  const counters = usePanelCounters();
  const period = stats.data?.period;
  const day = (value: string) => formatDate(value, { dateStyle: 'medium', timeZone: TIME_ZONE });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={t('page.title')}
        description={
          period
            ? t('page.period', { from: day(period.startDate), to: day(period.endDate) })
            : t('page.description')
        }
      />
      <Section title={t('section.queues')}>
        <QueryState query={counters}>{(data) => <QueueCounters counters={data} />}</QueryState>
      </Section>
      <Section title={t('section.activity')}>
        <QueryState query={stats}>{(data) => <ActivityCards stats={data} />}</QueryState>
      </Section>
      {canAuditPayments && <Payments />}
    </div>
  );
}

/** Panel de operación: colas pendientes, actividad y, con permiso de auditoría, los pagos. */
export function DashboardPage() {
  return (
    <RequirePermission permission={PAGE_PERMISSION}>
      <Content />
    </RequirePermission>
  );
}
