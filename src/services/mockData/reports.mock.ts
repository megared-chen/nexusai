import type { SectionTemplate, Report } from '@/types';

export const sectionTemplates: SectionTemplate[] = [
  { id: 'tpl-header', type: 'header', name: 'Title Block', description: 'Report title and subtitle', icon: 'Heading', defaultContent: { type: 'header', text: 'Report Title', level: 1 } },
  { id: 'tpl-text', type: 'text', name: 'Text Block', description: 'Rich text content area', icon: 'Type', defaultContent: { type: 'text', html: '<p>Enter your content here...</p>' } },
  { id: 'tpl-chart', type: 'chart', name: 'Chart Section', description: 'Data visualization chart', icon: 'BarChart3', defaultContent: { type: 'chart', chartConfig: { type: 'bar', title: 'Chart Title', dataKey: 'value', xAxis: 'category', yAxis: 'value', color: '#3B82F6' }, chartType: 'bar' } },
  { id: 'tpl-table', type: 'table', name: 'Data Table', description: 'Tabular data display', icon: 'Table', defaultContent: { type: 'table', data: [], columns: ['Column 1', 'Column 2', 'Column 3'] } },
  { id: 'tpl-insight', type: 'insight', name: 'AI Insight', description: 'AI-generated insight card', icon: 'Lightbulb', defaultContent: { type: 'insight', insightId: '' } },
  { id: 'tpl-metrics', type: 'metrics', name: 'Key Metrics', description: 'KPI metric cards row', icon: 'TrendingUp', defaultContent: { type: 'metrics', metricIds: [] } },
  { id: 'tpl-divider', type: 'divider', name: 'Page Break', description: 'Section divider or page break', icon: 'Minus', defaultContent: { type: 'divider', style: 'line' } },
];

export const sampleReports: Report[] = [
  {
    id: 'rpt-001', title: 'Q1 2026 Performance Report', description: 'Comprehensive quarterly performance analysis',
    createdAt: '2026-04-02T09:00:00Z', updatedAt: '2026-05-15T14:30:00Z', status: 'published',
    author: { id: 'u-001', name: 'Sarah Chen', email: 'sarah@nexusai.com', role: 'analyst', company: 'NexusAI' },
    sections: [
      { id: 's-001', type: 'header', title: undefined, content: { type: 'header', text: 'Q1 2026 Performance Report', level: 1 }, order: 0, settings: { visible: true, locked: false } },
      { id: 's-002', type: 'text', title: 'Executive Summary', content: { type: 'text', html: '<p>This report analyzes Q1 2026 performance across all key business metrics...</p>' }, order: 1, settings: { visible: true, locked: false } },
      { id: 's-003', type: 'metrics', title: 'Key Metrics', content: { type: 'metrics', metricIds: ['analyses', 'insights', 'reports'] }, order: 2, settings: { visible: true, locked: false } },
      { id: 's-004', type: 'chart', title: 'Revenue Trend', content: { type: 'chart', chartConfig: { type: 'area', title: 'Revenue Trend', dataKey: 'value', xAxis: 'date', yAxis: 'value', color: '#3B82F6' }, chartType: 'area' }, order: 3, settings: { visible: true, locked: false } },
      { id: 's-005', type: 'divider', title: undefined, content: { type: 'divider', style: 'line' }, order: 4, settings: { visible: true, locked: false } },
      { id: 's-006', type: 'insight', title: 'Key Insights', content: { type: 'insight', insightId: 'ins-001' }, order: 5, settings: { visible: true, locked: false } },
    ],
  },
];
