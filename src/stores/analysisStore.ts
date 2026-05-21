import { create } from 'zustand';
import type { AnalysisConfig, AnalysisResult, DataSource, LoadingState } from '@/types';
import { sampleDataSources, analysisHistory, sampleAnalysisResult } from '@/services/mockData';
import { mockFetch } from '@/services/api';

type TabState = 'upload' | 'processing' | 'results';

interface AnalysisState {
  analyses: AnalysisConfig[];
  currentAnalysis: AnalysisConfig | null;
  currentResult: AnalysisResult | null;
  currentTab: TabState;
  dataSources: DataSource[];
  selectedDataSource: DataSource | null;
  processingProgress: number;
  loading: LoadingState;
  setCurrentAnalysis: (id: string) => void;
  setSelectedDataSource: (ds: DataSource) => void;
  setCurrentTab: (tab: TabState) => void;
  startAnalysis: () => Promise<void>;
  fetchAnalyses: () => Promise<void>;
  resetWorkspace: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  analyses: [],
  currentAnalysis: null,
  currentResult: null,
  currentTab: 'upload',
  dataSources: [],
  selectedDataSource: null,
  processingProgress: 0,
  loading: 'idle',
  setCurrentAnalysis: (id) => {
    const analysis = get().analyses.find(a => a.id === id) || null;
    set({ currentAnalysis: analysis });
  },
  setSelectedDataSource: (ds) => set({ selectedDataSource: ds }),
  setCurrentTab: (tab) => set({ currentTab: tab }),
  startAnalysis: async () => {
    set({ currentTab: 'processing', processingProgress: 0, loading: 'loading' });
    // Simulate processing steps
    for (let i = 1; i <= 20; i++) {
      await new Promise(r => setTimeout(r, 250));
      set({ processingProgress: Math.round((i / 20) * 100) });
    }
    const result = await mockFetch(sampleAnalysisResult, 300);
    set({ currentResult: result, currentTab: 'results', loading: 'success' });
  },
  fetchAnalyses: async () => {
    set({ loading: 'loading' });
    try {
      const [analyses, dataSources] = await Promise.all([
        mockFetch(analysisHistory, 500),
        mockFetch(sampleDataSources, 400),
      ]);
      set({ analyses, dataSources, loading: 'success' });
    } catch {
      set({ loading: 'error' });
    }
  },
  resetWorkspace: () => set({ currentAnalysis: null, currentResult: null, currentTab: 'upload', processingProgress: 0, selectedDataSource: null }),
}));
