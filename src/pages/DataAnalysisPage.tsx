import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, BarChart3, Brain, AlertTriangle, Play, FileSpreadsheet, CheckCircle2 } from 'lucide-react';
import { GlassCard, GlassButton, GlassTabs, ProgressBar } from '@/components/ui';
import { useAnalysisStore } from '@/stores';
import { ChartCard, AreaChart } from '@/components/charts';
import { cn, formatBytes } from '@/utils';

const analysisTypes = [
  { id: 'statistical', label: 'Statistical', icon: BarChart3, desc: 'Descriptive stats, correlations' },
  { id: 'predictive', label: 'Predictive', icon: Brain, desc: 'Forecasting, trend projection' },
  { id: 'sentiment', label: 'Sentiment', icon: AlertTriangle, desc: 'NLP-based sentiment analysis' },
  { id: 'anomaly', label: 'Anomaly Detection', icon: AlertTriangle, desc: 'Detect outliers and patterns' },
];

export function DataAnalysisPage() {
  const { currentTab, setCurrentTab, dataSources, selectedDataSource, setSelectedDataSource,
    processingProgress, currentResult, startAnalysis, fetchAnalyses, analyses } = useAnalysisStore();
  const [selectedType, setSelectedType] = useState('statistical');
  useEffect(() => { fetchAnalyses(); }, [fetchAnalyses]);
  const tabs = [
    { id: 'upload', label: 'Upload & Configure' },
    { id: 'processing', label: 'Processing' },
    { id: 'results', label: 'Results' },
  ];
  return (
    <div className="space-y-6">
      <GlassTabs tabs={tabs} activeTab={currentTab} onChange={(id) => setCurrentTab(id as any)} />
      <AnimatePresence mode="wait">
        {currentTab === 'upload' && (
          <motion.div key="upload" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <GlassCard>
                <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center hover:border-nexus-primary/50 transition-colors cursor-pointer">
                  <Upload size={40} className="mx-auto text-nexus-muted mb-4" />
                  <p className="text-sm text-nexus-text font-medium mb-1">Drop your data file here</p>
                  <p className="text-xs text-nexus-muted">Supports CSV, JSON, XLSX up to 50MB</p>
                  <GlassButton variant="secondary" size="sm" className="mt-4">Browse Files</GlassButton>
                </div>
              </GlassCard>
              <GlassCard>
                <h3 className="text-sm font-semibold text-nexus-text mb-4">Analysis Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {analysisTypes.map(type => (
                    <button key={type.id} onClick={() => setSelectedType(type.id)}
                      className={cn('flex items-start gap-3 p-4 rounded-xl border transition-all text-left',
                        selectedType === type.id ? 'border-nexus-primary/50 bg-nexus-primary/5' : 'border-white/10 hover:bg-white/5')}>
                      <type.icon size={20} className={selectedType === type.id ? 'text-nexus-primary' : 'text-nexus-muted'} />
                      <div><p className="text-sm font-medium text-nexus-text">{type.label}</p><p className="text-xs text-nexus-muted mt-0.5">{type.desc}</p></div>
                    </button>
                  ))}
                </div>
              </GlassCard>
              <GlassButton icon={Play} onClick={startAnalysis} disabled={!selectedDataSource} fullWidth>Start Analysis</GlassButton>
            </div>
            <div>
              <GlassCard>
                <h3 className="text-sm font-semibold text-nexus-text mb-4">Analysis History</h3>
                <div className="space-y-2">
                  {analyses.map(a => (
                    <div key={a.id} className="p-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                      <p className="text-sm font-medium text-nexus-text">{a.name}</p>
                      <p className="text-xs text-nexus-muted mt-0.5 capitalize">{a.type}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
        {currentTab === 'processing' && (
          <motion.div key="processing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <GlassCard className="max-w-2xl mx-auto text-center py-12">
              <div className="w-20 h-20 rounded-full bg-nexus-primary/10 flex items-center justify-center mx-auto mb-6">
                <Brain size={36} className="text-nexus-primary animate-pulse" />
              </div>
              <h3 className="text-xl font-semibold text-nexus-text mb-2">Analyzing Your Data</h3>
              <p className="text-sm text-nexus-muted mb-8">AI is processing your dataset...</p>
              <ProgressBar value={processingProgress} showLabel size="md" className="max-w-md mx-auto" />
            </GlassCard>
          </motion.div>
        )}
        {currentTab === 'results' && currentResult && (
          <motion.div key="results" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
            <GlassCard>
              <h3 className="text-sm font-semibold text-nexus-text mb-4">Key Findings</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {currentResult.findings.map(f => (
                  <div key={f.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm font-medium text-nexus-text mb-1">{f.title}</p>
                    <p className="text-xs text-nexus-muted">{f.description}</p>
                    <p className="text-xs text-nexus-primary mt-2">Confidence: {f.confidence}%</p>
                  </div>
                ))}
              </div>
            </GlassCard>
            <ChartCard title="Revenue Over Time" subtitle="Trend analysis" height={300}>
              <AreaChart data={[{ date: 'Jan', value: 45000 }, { date: 'Feb', value: 52000 }, { date: 'Mar', value: 48000 }, { date: 'Apr', value: 61000 }, { date: 'May', value: 55000 }, { date: 'Jun', value: 67000 }]} />
            </ChartCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
