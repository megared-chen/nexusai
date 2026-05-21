import { GlassCard } from '@/components/ui';
import { SkeletonLoader } from '@/components/ui';
import { cn } from '@/utils';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  loading?: boolean;
  className?: string;
  height?: number;
}

export function ChartCard({ title, subtitle, children, actions, loading, className, height = 300 }: ChartCardProps) {
  return (
    <GlassCard className={cn('overflow-hidden', className)} padding="none">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-nexus-text">{title}</h3>
          {subtitle && <p className="text-xs text-nexus-muted mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      <div className="px-5 pb-5" style={{ height }}>
        {loading ? (
          <div className="space-y-3 pt-4">
            <SkeletonLoader className="h-4 w-3/4" />
            <SkeletonLoader className="h-4 w-1/2" />
            <SkeletonLoader className="h-32 w-full" />
          </div>
        ) : children}
      </div>
    </GlassCard>
  );
}
