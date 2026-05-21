import type { ChartDataPoint } from './dashboard.types';

export type InsightType = 'trend' | 'anomaly' | 'prediction' | 'recommendation';
export type InsightSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Insight {
  id: string;
  type: InsightType;
  severity: InsightSeverity;
  title: string;
  description: string;
  detailedDescription: string;
  confidence: number;
  impact: string;
  category: string;
  dataPoints: number;
  detectedAt: string;
  source: string;
  relatedMetrics: string[];
  recommendations: string[];
  chartData?: ChartDataPoint[];
}

export interface Anomaly {
  id: string;
  metric: string;
  expected: number;
  actual: number;
  deviation: number;
  severity: 'warning' | 'critical';
  detectedAt: string;
  description: string;
  acknowledged: boolean;
}

export interface TrendDetection {
  id: string;
  metric: string;
  direction: 'increasing' | 'decreasing' | 'stable';
  strength: number;
  period: string;
  description: string;
  confidence: number;
}
