import type { AnalysisConfig, DataSource, AnalysisResult } from '@/types';

export const sampleDataSources: DataSource[] = [
  {
    id: 'ds-001', name: 'Q1_Sales_Data.csv', type: 'csv', size: 2456000, rowCount: 45000, columnCount: 12,
    columns: [
      { name: 'date', type: 'date', nullCount: 0, uniqueCount: 90 },
      { name: 'revenue', type: 'number', nullCount: 12, uniqueCount: 12500 },
      { name: 'region', type: 'string', nullCount: 0, uniqueCount: 5 },
      { name: 'product_category', type: 'string', nullCount: 3, uniqueCount: 8 },
      { name: 'customer_id', type: 'string', nullCount: 0, uniqueCount: 8500 },
      { name: 'quantity', type: 'number', nullCount: 0, uniqueCount: 150 },
    ],
    preview: [
      { date: '2026-01-02', revenue: 1250.00, region: 'North', product_category: 'Electronics', customer_id: 'C001', quantity: 3 },
      { date: '2026-01-02', revenue: 890.50, region: 'South', product_category: 'Clothing', customer_id: 'C002', quantity: 5 },
      { date: '2026-01-03', revenue: 2100.00, region: 'East', product_category: 'Electronics', customer_id: 'C003', quantity: 2 },
    ],
  },
  {
    id: 'ds-002', name: 'Customer_Reviews.json', type: 'json', size: 1890000, rowCount: 12500, columnCount: 8,
    columns: [
      { name: 'review_id', type: 'string', nullCount: 0, uniqueCount: 12500 },
      { name: 'rating', type: 'number', nullCount: 0, uniqueCount: 5 },
      { name: 'text', type: 'string', nullCount: 45, uniqueCount: 11200 },
      { name: 'date', type: 'date', nullCount: 0, uniqueCount: 365 },
      { name: 'product_id', type: 'string', nullCount: 0, uniqueCount: 250 },
      { name: 'verified', type: 'boolean', nullCount: 0, uniqueCount: 2 },
    ],
    preview: [
      { review_id: 'R001', rating: 5, text: 'Excellent product, highly recommend!', date: '2026-03-15', product_id: 'P100', verified: true },
      { review_id: 'R002', rating: 3, text: 'Average quality, expected better.', date: '2026-03-16', product_id: 'P101', verified: true },
    ],
  },
];

export const analysisHistory: AnalysisConfig[] = [
  { id: 'an-001', name: 'Q1 Revenue Breakdown', type: 'statistical', dataSource: sampleDataSources[0], parameters: { confidence: 0.95, method: 'regression' }, createdAt: '2026-05-15T10:00:00Z' },
  { id: 'an-002', name: 'Customer Sentiment Analysis', type: 'sentiment', dataSource: sampleDataSources[1], parameters: { model: 'advanced', language: 'en' }, createdAt: '2026-05-14T14:30:00Z' },
  { id: 'an-003', name: 'Sales Forecast Q2', type: 'predictive', dataSource: sampleDataSources[0], parameters: { horizon: 90, intervals: true }, createdAt: '2026-05-13T09:00:00Z' },
  { id: 'an-004', name: 'Fraud Detection Scan', type: 'anomaly', dataSource: sampleDataSources[0], parameters: { sensitivity: 'high', threshold: 2.5 }, createdAt: '2026-05-12T16:00:00Z' },
];

export const sampleAnalysisResult: AnalysisResult = {
  id: 'result-001', configId: 'an-001', status: 'completed', progress: 100,
  findings: [
    { id: 'f-001', title: 'Revenue Growth Trend', description: 'Revenue shows a consistent upward trend of 15% month-over-month.', confidence: 94, category: 'Trend', data: { slope: 0.15, r_squared: 0.89 } },
    { id: 'f-002', title: 'Regional Disparity', description: 'North region outperforms South by 45% in average revenue per transaction.', confidence: 91, category: 'Comparison', data: { north_avg: 1850, south_avg: 1275 } },
    { id: 'f-003', title: 'Seasonal Pattern', description: 'Electronics category peaks during weekends with 60% higher sales.', confidence: 87, category: 'Pattern', data: { weekday_avg: 1200, weekend_avg: 1920 } },
  ],
  charts: [
    { type: 'line', title: 'Revenue Over Time', dataKey: 'revenue', xAxis: 'date', yAxis: 'revenue', color: '#3B82F6' },
    { type: 'bar', title: 'Revenue by Region', dataKey: 'revenue', xAxis: 'region', yAxis: 'revenue', color: '#8B5CF6' },
    { type: 'pie', title: 'Category Distribution', dataKey: 'count', xAxis: 'category', yAxis: 'count', color: '#F59E0B' },
  ],
  statistics: { mean: 1450, median: 1200, std_dev: 580, min: 50, max: 8500, total: 65250000 },
  completedAt: '2026-05-15T10:05:30Z',
};

export const processingSteps = [
  { id: 'step-1', label: 'Uploading Data', duration: 2000 },
  { id: 'step-2', label: 'Validating Schema', duration: 1500 },
  { id: 'step-3', label: 'Preprocessing', duration: 3000 },
  { id: 'step-4', label: 'Running Analysis', duration: 5000 },
  { id: 'step-5', label: 'Generating Insights', duration: 2000 },
  { id: 'step-6', label: 'Building Visualizations', duration: 1500 },
];
