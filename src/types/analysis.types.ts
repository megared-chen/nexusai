export type AnalysisType = 'statistical' | 'predictive' | 'sentiment' | 'anomaly';
export type AnalysisStatus = 'draft' | 'configuring' | 'processing' | 'completed' | 'failed';

export interface AnalysisConfig {
  id: string;
  name: string;
  type: AnalysisType;
  dataSource: DataSource;
  parameters: Record<string, unknown>;
  createdAt: string;
}

export interface DataSource {
  id: string;
  name: string;
  type: 'csv' | 'json' | 'xlsx';
  size: number;
  rowCount: number;
  columnCount: number;
  columns: DataColumn[];
  preview: Record<string, unknown>[];
}

export interface DataColumn {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean';
  nullCount: number;
  uniqueCount: number;
}

export interface AnalysisResult {
  id: string;
  configId: string;
  status: AnalysisStatus;
  progress: number;
  findings: Finding[];
  charts: ChartConfig[];
  statistics: Record<string, number>;
  completedAt?: string;
}

export interface Finding {
  id: string;
  title: string;
  description: string;
  confidence: number;
  category: string;
  data: Record<string, unknown>;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'area' | 'pie' | 'scatter';
  title: string;
  dataKey: string;
  xAxis: string;
  yAxis: string;
  color: string;
}
