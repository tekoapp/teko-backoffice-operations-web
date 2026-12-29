export interface UserStats {
  total: number;
  new: number;
  active: number;
  growth: number;
}

export interface ProfessionalStats {
  total: number;
  new: number;
  verified: number;
  growth: number;
}

export interface ServiceStats {
  total: number;
  active: number;
  completed: number;
  pending: number;
  growth: number;
}

export interface RevenueStats {
  total: number;
  period: number;
  average: number;
  growth: number;
}

export interface RatingStats {
  average: number;
  total: number;
  period: number;
  distribution: Record<string, number>;
}

/** `GET /panel/dashboard`. */
export interface DashboardStats {
  users: UserStats;
  professionals: ProfessionalStats;
  services: ServiceStats;
  revenue: RevenueStats;
  ratings: RatingStats;
  period: { startDate: string; endDate: string };
}

/** `GET /panel/payments-summary`. */
export interface PaymentSummary {
  totalPayments: number;
  successfulPayments: number;
  failedPayments: number;
  pendingPayments: number;
  totalAmount: number;
  successRate: number;
  averageAmount: number;
}

/** `GET /panel/payments-trends`. */
export interface PaymentTrends {
  trends: { date: string; count: number; amount: number }[];
  days: number;
}

/** `GET /panel/counters`: solo vienen las colas que la sesión puede ver. */
export interface PanelCounters {
  refundRequestsPending?: number;
  disputesOpen?: number;
  manualRefundsPending?: number;
  documentsPending?: number;
  portfolioPending?: number;
}
