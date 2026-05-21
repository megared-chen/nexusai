export interface KPIMetric {
  id: string;
  title: string;
  value: number;
  previousValue: number;
  prefix?: string;
  suffix?: string;
  change: number;
  changeDirection: 'up' | 'down' | 'neutral';
  icon: string;
  iconColor: 'primary' | 'secondary' | 'accent' | 'success' | 'danger';
  sparklineData: number[];
}

export interface ChartDataPoint {
  date: string;
  value: number;
  category?: string;
  label?: string;
}

export interface ActivityEntry {
  id: string;
  type: 'analysis' | 'insight' | 'report' | 'upload' | 'export';
  title: string;
  description: string;
  timestamp: string;
  status: 'completed' | 'in-progress' | 'failed';
  metadata?: Record<string, unknown>;
}
