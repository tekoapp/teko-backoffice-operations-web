import { useQuery } from '@tanstack/react-query';
import { getHttpClient } from '../api/client';
import type { DashboardStats, PanelCounters, PaymentSummary, PaymentTrends } from './types';

// Sin reintento automático: el estado de error ofrece reintentar y un 403 no cambia al repetirlo.
function usePanelQuery<T>(resource: string) {
  return useQuery({
    queryKey: ['operations', 'panel', resource],
    queryFn: ({ signal }) => getHttpClient().get<T>(`/panel/${resource}`, { signal }),
    retry: false,
  });
}

export const useDashboardStats = () => usePanelQuery<DashboardStats>('dashboard');
export const usePanelCounters = () => usePanelQuery<PanelCounters>('counters');
export const usePaymentSummary = () => usePanelQuery<PaymentSummary>('payments-summary');
export const usePaymentTrends = () => usePanelQuery<PaymentTrends>('payments-trends');
