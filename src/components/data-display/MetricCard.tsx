import { motion } from 'framer-motion';
import { GlassCard, IconBox, AnimatedCounter } from '@/components/ui';
import { SparkLine } from '@/components/charts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatPercentage } from '@/utils';
import type { KPIMetric } from '@/types';
import * as LucideIcons from 'lucide-react';

interface MetricCardProps {
  metric: KPIMetric;
  index?: number;
}

const iconColorMap = { primary: 'primary' as const, secondary: 'secondary' as const, accent: 'accent' as const, success: 'success' as const, danger: 'danger' as const };

export function MetricCard({ metric, index = 0 }: MetricCardProps) {
  const IconComponent = (LucideIcons as any)[metric.icon] || LucideIcons.BarChart3;
  const isPositive = metric.changeDirection === 'up';
  const isNeutral = metric.changeDirection === 'neutral';
  const TrendIcon = isPositive ? TrendingUp : isNeutral ? Minus : TrendingDown;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}>
      <GlassCard variant="interactive" glow="primary">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <IconBox icon={IconComponent} color={iconColorMap[metric.iconColor]} />
            <div>
              <p className="text-xs font-medium text-nexus-muted uppercase tracking-wider">{metric.title}</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-2xl font-bold text-nexus-text">
                  <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} decimals={metric.suffix === 'TB' ? 1 : 0} compact />
                </span>
              </div>
            </div>
          </div>
          <SparkLine data={metric.sparklineData} color={isPositive ? '#10B981' : isNeutral ? '#64748B' : '#EF4444'} />
        </div>
        <div className="flex items-center gap-1.5 mt-3">
          <div className={cn('flex items-center gap-1 text-xs font-medium',
            isPositive ? 'text-nexus-success' : isNeutral ? 'text-nexus-muted' : 'text-nexus-danger')}>
            <TrendIcon size={14} />
            {formatPercentage(metric.change)}
          </div>
          <span className="text-xs text-nexus-muted">vs last period</span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
