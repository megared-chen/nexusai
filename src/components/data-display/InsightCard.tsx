import { motion } from 'framer-motion';
import { GlassCard, StatusBadge, ProgressBar } from '@/components/ui';
import { TrendingUp, AlertTriangle, Brain, Lightbulb, X } from 'lucide-react';
import { cn, formatRelativeTime } from '@/utils';
import { getSeverityColor } from '@/utils/colors';
import type { Insight } from '@/types';

interface InsightCardProps {
  insight: Insight;
  onExpand?: (id: string) => void;
  onDismiss?: (id: string) => void;
  index?: number;
}

const typeIcons = { trend: TrendingUp, anomaly: AlertTriangle, prediction: Brain, recommendation: Lightbulb };
const typeLabels = { trend: 'Trend', anomaly: 'Anomaly', prediction: 'Prediction', recommendation: 'Recommendation' };
const severityLabels = { low: 'Low', medium: 'Medium', high: 'High', critical: 'Critical' };

export function InsightCard({ insight, onExpand, onDismiss, index = 0 }: InsightCardProps) {
  const TypeIcon = typeIcons[insight.type];
  const sevColors = getSeverityColor(insight.severity);

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}>
      <GlassCard variant="interactive" className="group relative" onClick={() => onExpand?.(insight.id)}>
        {/* Dismiss button */}
        {onDismiss && (
          <button onClick={e => { e.stopPropagation(); onDismiss(insight.id); }}
            className="absolute top-3 right-3 p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/10 text-nexus-muted transition-all">
            <X size={14} />
          </button>
        )}

        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg" style={{ backgroundColor: sevColors.bg, color: sevColors.text }}>
            <TypeIcon size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <StatusBadge status={insight.severity === 'critical' ? 'error' : insight.severity === 'high' ? 'warning' : 'info'}
                label={severityLabels[insight.severity]} size="sm" />
              <span className="text-xs text-nexus-muted">{typeLabels[insight.type]}</span>
            </div>
            <h3 className="text-sm font-semibold text-nexus-text mb-1 line-clamp-1">{insight.title}</h3>
            <p className="text-xs text-nexus-muted line-clamp-2">{insight.description}</p>

            <div className="flex items-center gap-4 mt-3">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-nexus-muted">Confidence</span>
                  <span className="text-xs font-medium text-nexus-text">{insight.confidence}%</span>
                </div>
                <ProgressBar value={insight.confidence} color={sevColors.text} size="sm" />
              </div>
              <div className="text-right">
                <p className="text-xs text-nexus-muted">{insight.dataPoints.toLocaleString()} data points</p>
                <p className="text-xs text-nexus-muted/60">{formatRelativeTime(insight.detectedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
