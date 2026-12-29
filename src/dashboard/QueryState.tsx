import { ProblemError } from '@konnectere/contracts';
import { ErrorState, Skeleton, useT } from '@konnectere/ui';
import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { operationsMessages } from '../i18n/messages';

/** Carga, 403 y error con reintento de un bloque del panel; cada bloque falla por separado. */
export function QueryState<T>({
  query,
  children,
}: {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
}) {
  const t = useT(operationsMessages.ns);
  if (query.isPending) {
    return (
      <div role="status" aria-label={t('state.loading')}>
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }
  if (query.isError) {
    const forbidden = query.error instanceof ProblemError && query.error.status === 403;
    return forbidden ? (
      <ErrorState title={t('state.forbidden')} description={t('state.forbiddenHint')} />
    ) : (
      <ErrorState onRetry={() => void query.refetch()} />
    );
  }
  return children(query.data);
}
