import type {
  DashboardStats,
  PanelCounters,
  PaymentSummary,
  PaymentTrends,
} from '../dashboard/types';

export const dashboardStats: DashboardStats = {
  users: { total: 1200, new: 35, active: 640, growth: 4.5 },
  professionals: { total: 210, new: 8, verified: 150, growth: -2 },
  services: { total: 980, active: 41, completed: 870, pending: 27, growth: 0 },
  revenue: { total: 85_000_000, period: 12_500_000, average: 96_000, growth: 3 },
  ratings: { average: 4.6, total: 530, period: 48, distribution: { '5': 400 } },
  period: { startDate: '2026-12-01T03:00:00.000Z', endDate: '2026-12-29T02:59:59.000Z' },
};

export const paymentSummary: PaymentSummary = {
  totalPayments: 320,
  successfulPayments: 300,
  failedPayments: 12,
  pendingPayments: 8,
  totalAmount: 45_000_000,
  successRate: 93.75,
  averageAmount: 150_000,
};

export const paymentTrends: PaymentTrends = {
  days: 30,
  trends: [
    { date: '2026-12-27', count: 10, amount: 1_000_000 },
    { date: '2026-12-28', count: 20, amount: 4_000_000 },
  ],
};

export const counters: PanelCounters = { refundRequestsPending: 3, disputesOpen: 1 };
