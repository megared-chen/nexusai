import { cn } from '@/utils';
import { getStatusColor } from '@/utils/colors';

interface StatusBadgeProps {
  status: 'success' | 'warning' | 'error' | 'info' | 'neutral';
  label: string;
  pulse?: boolean;
  size?: 'sm' | 'md';
}

const sizeMap = { sm: 'px-2 py-0.5 text-xs', md: 'px-2.5 py-1 text-sm' };

export function StatusBadge({ status, label, pulse, size = 'sm' }: StatusBadgeProps) {
  const colors = getStatusColor(status);
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium', sizeMap[size])}
      style={{ backgroundColor: colors.bg, color: colors.text, borderWidth: 1, borderColor: colors.border }}>
      {pulse && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: colors.text }} />}
      {label}
    </span>
  );
}
