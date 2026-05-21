import type { Insight, Anomaly, TrendDetection } from '@/types';

export const mockInsights: Insight[] = [
  {
    id: 'ins-001', type: 'trend', severity: 'high',
    title: 'Revenue Growth Acceleration Detected',
    description: 'Monthly recurring revenue growth rate increased by 23% over the last quarter.',
    detailedDescription: 'Our AI analysis identified a significant acceleration in MRR growth, driven by enterprise client acquisitions.',
    confidence: 94, impact: 'Projected 15% increase in annual revenue',
    category: 'Financial', dataPoints: 2847, detectedAt: '2026-05-20T14:30:00Z',
    source: 'Financial Dashboard Integration', relatedMetrics: ['MRR', 'ARR', 'Customer LTV'],
    recommendations: ['Increase marketing budget by 10%', 'Focus on retention programs', 'Expand to adjacent markets'],
    chartData: [
      { date: '2026-01', value: 120000 }, { date: '2026-02', value: 132000 },
      { date: '2026-03', value: 145000 }, { date: '2026-04', value: 158000 },
      { date: '2026-05', value: 178000 },
    ],
  },
  {
    id: 'ins-002', type: 'anomaly', severity: 'critical',
    title: 'Unusual Spike in API Error Rates',
    description: 'API error rates increased by 340% in the last 6 hours.',
    detailedDescription: 'A sudden spike in API error rates detected, primarily affecting the data endpoint.',
    confidence: 98, impact: 'Potential service degradation affecting 15,000 active users',
    category: 'Technical', dataPoints: 1250, detectedAt: '2026-05-21T06:15:00Z',
    source: 'System Monitoring', relatedMetrics: ['Error Rate', 'Response Time', 'Throughput'],
    recommendations: ['Scale database connection pool', 'Enable circuit breaker', 'Notify affected customers'],
    chartData: [
      { date: '00:00', value: 0.5 }, { date: '02:00', value: 0.8 },
      { date: '04:00', value: 1.2 }, { date: '06:00', value: 4.5 },
      { date: '08:00', value: 3.8 },
    ],
  },
  {
    id: 'ins-003', type: 'prediction', severity: 'medium',
    title: 'Customer Churn Risk - Enterprise Segment',
    description: '12% of enterprise customers show high churn probability in next 30 days.',
    detailedDescription: 'ML models identified 47 enterprise accounts with churn probability exceeding 70%.',
    confidence: 87, impact: 'Potential revenue loss of $2.4M if no intervention',
    category: 'Customer', dataPoints: 3200, detectedAt: '2026-05-19T09:00:00Z',
    source: 'Customer Analytics Pipeline', relatedMetrics: ['Login Frequency', 'API Usage', 'Support Tickets'],
    recommendations: ['Launch retention campaign', 'Schedule executive reviews', 'Offer custom pricing'],
  },
  {
    id: 'ins-004', type: 'recommendation', severity: 'medium',
    title: 'Optimize Marketing Channel Allocation',
    description: 'Reallocating 20% of paid search budget to content could improve CAC by 35%.',
    detailedDescription: 'Content marketing delivers customers with 40% higher LTV and 35% lower cost.',
    confidence: 82, impact: 'Estimated $180K annual savings',
    category: 'Marketing', dataPoints: 1890, detectedAt: '2026-05-18T11:30:00Z',
    source: 'Marketing Analytics', relatedMetrics: ['CAC', 'LTV', 'Channel ROI'],
    recommendations: ['Shift budget to content', 'Invest in SEO blog content', 'Develop case studies'],
  },
  {
    id: 'ins-005', type: 'trend', severity: 'low',
    title: 'Mobile Usage Increasing',
    description: 'Mobile platform usage grew 28% month-over-month.',
    detailedDescription: 'Consistent upward trend in mobile usage, now 42% of total interactions.',
    confidence: 91, impact: 'Mobile-first strategy may be warranted',
    category: 'Product', dataPoints: 4500, detectedAt: '2026-05-17T16:00:00Z',
    source: 'Product Analytics', relatedMetrics: ['Mobile DAU', 'Session Duration', 'Feature Usage'],
    recommendations: ['Prioritize mobile UX', 'Conduct mobile user research', 'Consider PWA development'],
  },
  {
    id: 'ins-006', type: 'anomaly', severity: 'high',
    title: 'Inventory Imbalance Detected',
    description: 'Warehouse B showing 45% overstock while Warehouse A at 15% below optimal.',
    detailedDescription: 'Significant inventory imbalance caused by demand pattern shifts.',
    confidence: 89, impact: 'Estimated $45K in excess carrying costs per month',
    category: 'Operations', dataPoints: 2100, detectedAt: '2026-05-16T13:45:00Z',
    source: 'Supply Chain Analytics', relatedMetrics: ['Stock Levels', 'Carrying Costs', 'Fill Rate'],
    recommendations: ['Initiate inter-warehouse transfer', 'Adjust reorder points', 'Review safety stock'],
  },
];

export const mockAnomalies: Anomaly[] = [
  { id: 'anom-001', metric: 'API Response Time', expected: 120, actual: 340, deviation: 183.3, severity: 'critical', detectedAt: '2026-05-21T06:15:00Z', description: 'API response time spiked to 340ms.', acknowledged: false },
  { id: 'anom-002', metric: 'Error Rate', expected: 0.5, actual: 2.3, deviation: 360, severity: 'critical', detectedAt: '2026-05-21T06:20:00Z', description: 'Error rate increased to 2.3%.', acknowledged: false },
  { id: 'anom-003', metric: 'Daily Active Users', expected: 15000, actual: 11200, deviation: -25.3, severity: 'warning', detectedAt: '2026-05-20T23:59:00Z', description: 'DAU dropped to 11,200.', acknowledged: true },
  { id: 'anom-004', metric: 'Conversion Rate', expected: 3.2, actual: 1.8, deviation: -43.75, severity: 'warning', detectedAt: '2026-05-20T18:00:00Z', description: 'Conversion rate dropped to 1.8%.', acknowledged: false },
];

export const mockTrends: TrendDetection[] = [
  { id: 'trend-001', metric: 'Monthly Recurring Revenue', direction: 'increasing', strength: 85, period: 'Last 6 months', description: 'Consistent upward trend with 15% MoM growth', confidence: 94 },
  { id: 'trend-002', metric: 'Customer Acquisition Cost', direction: 'decreasing', strength: 72, period: 'Last 3 months', description: 'CAC decreasing due to improved efficiency', confidence: 87 },
  { id: 'trend-003', metric: 'Support Ticket Volume', direction: 'increasing', strength: 68, period: 'Last 2 months', description: 'Gradual increase in support tickets', confidence: 79 },
  { id: 'trend-004', metric: 'Feature Adoption Rate', direction: 'stable', strength: 45, period: 'Last 3 months', description: 'Feature adoption plateauing at 62%', confidence: 82 },
];
