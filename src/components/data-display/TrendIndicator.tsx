import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils';

interface TrendIndicatorProps {
  value: number;
  direction: 'up' | 'down' | 'neutral';
  className?: string;
}

export function TrendIndicator({ value, direction, className }: TrendIndicatorProps) {
  const Icon = direction === 'up' ? TrendingUp : direction === 'down' ? TrendingDown : Minus;
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium',
      direction === 'up' && 'text-nexus-success',
      direction === 'down' && 'text-nexus-danger',
      direction === 'neutral' && 'text-nexus-muted',
      className
    )}>
      <Icon size={14} />
      {value > 0 ? '+' : ''}{value.toFixed(1)}%
    </span>
  );
}
