import { motion } from 'framer-motion';
import { cn } from '@/utils';
import { AlertTriangle, Check } from 'lucide-react';
import type { Anomaly } from '@/types';

interface AnomalyAlertProps {
  anomaly: Anomaly;
  onAcknowledge?: (id: string) => void;
}

export function AnomalyAlert({ anomaly, onAcknowledge }: AnomalyAlertProps) {
  const isCritical = anomaly.severity === 'critical';

  return (
    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
      className={cn('flex items-center gap-4 p-4 rounded-xl border',
        isCritical ? 'bg-nexus-danger/5 border-nexus-danger/20' : 'bg-nexus-accent/5 border-nexus-accent/20',
        anomaly.acknowledged && 'opacity-60'
      )}>
      <div className={cn('p-2 rounded-lg shrink-0',
        isCritical ? 'bg-nexus-danger/10 text-nexus-danger' : 'bg-nexus-accent/10 text-nexus-accent')}>
        <AlertTriangle size={18} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-semibold text-nexus-text">{anomaly.metric}</h4>
          <span className={cn('text-xs font-medium px-1.5 py-0.5 rounded',
            isCritical ? 'bg-nexus-danger/20 text-nexus-danger' : 'bg-nexus-accent/20 text-nexus-accent')}>
            {anomaly.deviation > 0 ? '+' : ''}{anomaly.deviation.toFixed(1)}%
          </span>
        </div>
        <p className="text-xs text-nexus-muted mt-0.5">{anomaly.description}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-nexus-muted">
          <span>Expected: {anomaly.expected}</span>
          <span>Actual: {anomaly.actual}</span>
        </div>
      </div>
      {!anomaly.acknowledged && onAcknowledge && (
        <button onClick={() => onAcknowledge(anomaly.id)}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-nexus-muted hover:text-nexus-text transition-colors">
          <Check size={14} /> Acknowledge
        </button>
      )}
    </motion.div>
  );
}
