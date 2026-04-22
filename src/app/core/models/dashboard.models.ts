export interface KpiMetric {
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface ModuleStat {
  module: string;
  endpoint: string;
  count: number;
  status: 'healthy' | 'warning' | 'error';
}

export interface ActivityItem {
  title: string;
  description: string;
  timestamp: string;
  severity: 'info' | 'success' | 'warning' | 'critical';
}

export interface DashboardSnapshot {
  kpis: KpiMetric[];
  modules: ModuleStat[];
  activity: ActivityItem[];
}
