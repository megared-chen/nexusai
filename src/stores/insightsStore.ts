import { create } from 'zustand';
import type { InsightType, InsightSeverity, Insight, Anomaly, TrendDetection, DateRange, LoadingState } from '@/types';
import { mockInsights, mockAnomalies, mockTrends } from '@/services/mockData';
import { mockFetch } from '@/services/api';

interface InsightsState {
  insights: Insight[];
  anomalies: Anomaly[];
  trends: TrendDetection[];
  filters: {
    types: InsightType[];
    severities: InsightSeverity[];
    searchQuery: string;
    dateRange: DateRange | null;
  };
  selectedInsightId: string | null;
  detailPanelOpen: boolean;
  loading: LoadingState;
  setFilters: (filters: Partial<InsightsState['filters']>) => void;
  selectInsight: (id: string | null) => void;
  dismissInsight: (id: string) => void;
  acknowledgeAnomaly: (id: string) => void;
  fetchInsights: () => Promise<void>;
  getFilteredInsights: () => Insight[];
}

export const useInsightsStore = create<InsightsState>((set, get) => ({
  insights: [],
  anomalies: [],
  trends: [],
  filters: { types: [], severities: [], searchQuery: '', dateRange: null },
  selectedInsightId: null,
  detailPanelOpen: false,
  loading: 'idle',
  setFilters: (newFilters) => set((state) => ({ filters: { ...state.filters, ...newFilters } })),
  selectInsight: (id) => set({ selectedInsightId: id, detailPanelOpen: id !== null }),
  dismissInsight: (id) => set((state) => ({ insights: state.insights.filter(i => i.id !== id) })),
  acknowledgeAnomaly: (id) => set((state) => ({
    anomalies: state.anomalies.map(a => a.id === id ? { ...a, acknowledged: true } : a),
  })),
  fetchInsights: async () => {
    set({ loading: 'loading' });
    try {
      const [insights, anomalies, trends] = await Promise.all([
        mockFetch(mockInsights, 600),
        mockFetch(mockAnomalies, 400),
        mockFetch(mockTrends, 500),
      ]);
      set({ insights, anomalies, trends, loading: 'success' });
    } catch {
      set({ loading: 'error' });
    }
  },
  getFilteredInsights: () => {
    const { insights, filters } = get();
    return insights.filter(insight => {
      if (filters.types.length > 0 && !filters.types.includes(insight.type)) return false;
      if (filters.severities.length > 0 && !filters.severities.includes(insight.severity)) return false;
      if (filters.searchQuery) {
        const q = filters.searchQuery.toLowerCase();
        if (!insight.title.toLowerCase().includes(q) && !insight.description.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  },
}));
