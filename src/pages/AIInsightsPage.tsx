import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight } from 'lucide-react';
import { GlassCard, StatusBadge, ProgressBar } from '@/components/ui';
import { InsightCard, AnomalyAlert } from '@/components/data-display';
import { useInsightsStore } from '@/stores';
import { staggerContainer, staggerItem } from '@/utils/animations';
import { cn } from '@/utils';
import type { InsightType, InsightSeverity } from '@/types';

const typeFilters: { id: InsightType; label: string }[] = [
  { id: 'trend', label: 'Trends' }, { id: 'anomaly', label: 'Anomalies' },
  { id: 'prediction', label: 'Predictions' }, { id: 'recommendation', label: 'Recommendations' },
];
const severityFilters: { id: InsightSeverity; label: string }[] = [
  { id: 'low', label: 'Low' }, { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' }, { id: 'critical', label: 'Critical' },
];

export function AIInsightsPage() {
  const { insights, anomalies, filters, setFilters, selectedInsightId, selectInsight, detailPanelOpen,
    dismissInsight, acknowledgeAnomaly, fetchInsights, getFilteredInsights } = useInsightsStore();
  const [searchInput, setSearchInput] = useState('');
  useEffect(() => { fetchInsights(); }, [fetchInsights]);
  const filteredInsights = getFilteredInsights();
  const selectedInsight = insights.find(i => i.id === selectedInsightId);
  const unacknowledgedAnomalies = anomalies.filter(a => !a.acknowledged);
  const toggleType = (type: InsightType) => {
    const types = filters.types.includes(type) ? filters.types.filter(t => t !== type) : [...filters.types, type];
    setFilters({ types });
  };
  const toggleSeverity = (sev: InsightSeverity) => {
    const severities = filters.severities.includes(sev) ? filters.severities.filter(s => s !== sev) : [...filters.severities, sev];
    setFilters({ severities });
  };
  return (
    <div className="space-y-6">
      {unacknowledgedAnomalies.length > 0 && (
        <div className="space-y-3">
          {unacknowledgedAnomalies.map(a => <AnomalyAlert key={a.id} anomaly={a} onAcknowledge={acknowledgeAnomaly} />)}
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Insights', count: insights.length, color: 'text-nexus-primary' },
          { label: 'High Severity', count: insights.filter(i => i.severity === 'high' || i.severity === 'critical').length, color: 'text-nexus-danger' },
          { label: 'Trends', count: insights.filter(i => i.type === 'trend').length, color: 'text-nexus-success' },
          { label: 'Anomalies', count: anomalies.filter(a => !a.acknowledged).length, color: 'text-nexus-accent' },
        ].map(s => (
          <GlassCard key={s.label} padding="sm">
            <p className="text-xs text-nexus-muted">{s.label}</p>
            <p className={cn('text-2xl font-bold mt-1', s.color)}>{s.count}</p>
          </GlassCard>
        ))}
      </div>
      <GlassCard padding="sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-nexus-muted" />
            <input type="text" placeholder="Search insights..." value={searchInput}
              onChange={e => { setSearchInput(e.target.value); setFilters({ searchQuery: e.target.value }); }}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-nexus-text placeholder:text-nexus-muted/50 focus:outline-none focus:ring-2 focus:ring-nexus-primary/50" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {typeFilters.map(f => (
              <button key={f.id} onClick={() => toggleType(f.id)}
                className={cn('px-3 py-1.5 text-xs rounded-lg border transition-colors',
                  filters.types.includes(f.id) ? 'border-nexus-primary/50 bg-nexus-primary/10 text-nexus-primary' : 'border-white/10 text-nexus-muted hover:text-nexus-text')}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>
      <div className="flex gap-6">
        <motion.div variants={staggerContainer} initial="initial" animate="animate"
          className={cn('flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4', detailPanelOpen && 'lg:grid-cols-1')}>
          {filteredInsights.map((insight, i) => (
            <motion.div key={insight.id} variants={staggerItem}>
              <InsightCard insight={insight} onExpand={selectInsight} onDismiss={dismissInsight} index={i} />
            </motion.div>
          ))}
          {filteredInsights.length === 0 && (
            <GlassCard className="col-span-2 text-center py-12">
              <p className="text-nexus-muted">No insights match your filters.</p>
            </GlassCard>
          )}
        </motion.div>
        <AnimatePresence>
          {detailPanelOpen && selectedInsight && (
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
              className="hidden lg:block w-[380px] shrink-0">
              <GlassCard className="sticky top-20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-nexus-text">Insight Details</h3>
                  <button onClick={() => selectInsight(null)} className="p-1 rounded-lg hover:bg-white/10 text-nexus-muted"><X size={16} /></button>
                </div>
                <StatusBadge status={selectedInsight.severity === 'critical' ? 'error' : selectedInsight.severity === 'high' ? 'warning' : 'info'} label={selectedInsight.severity} size="sm" />
                <h4 className="text-base font-semibold text-nexus-text mt-3 mb-2">{selectedInsight.title}</h4>
                <p className="text-xs text-nexus-muted mb-4">{selectedInsight.detailedDescription}</p>
                <div className="space-y-3 mb-4">
                  <div><span className="text-xs text-nexus-muted">Confidence</span><ProgressBar value={selectedInsight.confidence} showLabel size="sm" /></div>
                  <div><span className="text-xs text-nexus-muted">Impact</span><p className="text-sm text-nexus-text mt-0.5">{selectedInsight.impact}</p></div>
                </div>
                <div>
                  <h5 className="text-xs font-semibold text-nexus-muted mb-2">Recommendations</h5>
                  <ul className="space-y-2">
                    {selectedInsight.recommendations.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-nexus-muted"><ChevronRight size={12} className="text-nexus-primary shrink-0 mt-0.5" />{r}</li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
