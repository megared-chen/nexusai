import { motion } from 'framer-motion';
import { cn } from '@/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

const sizeMap = { sm: 'h-1.5', md: 'h-2.5' };

export function ProgressBar({ value, max = 100, color = '#3B82F6', showLabel, size = 'md', className }: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between mb-1 text-xs text-nexus-muted">
          <span>Progress</span><span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn('w-full bg-white/10 rounded-full overflow-hidden', sizeMap[size])}>
        <motion.div className="h-full rounded-full" style={{ backgroundColor: color }}
          initial={{ width: 0 }} animate={{ width: percentage + '%' }}
          transition={{ duration: 1, ease: 'easeOut' }} />
      </div>
    </div>
  );
}
