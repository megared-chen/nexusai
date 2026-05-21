import { create } from 'zustand';
import type { TimeRange, LoadingState, KPIMetric, ChartDataPoint, ActivityEntry } from '@/types';
import { kpiMetrics, analysisTrendData, categoryDistribution, insightsByType, recentActivity } from '@/services/mockData';
import { mockFetch } from '@/services/api';

interface DashboardState {
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  kpis: KPIMetric[];
  trendData: ChartDataPoint[];
  distribution: typeof categoryDistribution;
  insightsByType: typeof insightsByType;
  activity: ActivityEntry[];
  loading: LoadingState;
  fetchDashboardData: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  timeRange: '30d',
  setTimeRange: (range) => set({ timeRange: range }),
  kpis: [],
  trendData: [],
  distribution: [],
  insightsByType: [],
  activity: [],
  loading: 'idle',
  fetchDashboardData: async () => {
    set({ loading: 'loading' });
    try {
      const [kpis, trendData, activity] = await Promise.all([
        mockFetch(kpiMetrics, 600),
        mockFetch(analysisTrendData, 400),
        mockFetch(recentActivity, 500),
      ]);
      set({
        kpis,
        trendData,
        distribution: categoryDistribution,
        insightsByType,
        activity,
        loading: 'success',
      });
    } catch {
      set({ loading: 'error' });
    }
  },
}));
