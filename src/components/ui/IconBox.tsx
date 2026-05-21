import { cn } from '@/utils';
import type { LucideIcon } from 'lucide-react';

interface IconBoxProps {
  icon: LucideIcon;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const colorMap = {
  primary: 'bg-nexus-primary/10 text-nexus-primary',
  secondary: 'bg-nexus-secondary/10 text-nexus-secondary',
  accent: 'bg-nexus-accent/10 text-nexus-accent',
  success: 'bg-nexus-success/10 text-nexus-success',
  danger: 'bg-nexus-danger/10 text-nexus-danger',
};

const sizeMap = { sm: 'w-9 h-9', md: 'w-11 h-11', lg: 'w-14 h-14' };
const iconSizeMap = { sm: 16, md: 20, lg: 24 };

export function IconBox({ icon: Icon, color = 'primary', size = 'md', className }: IconBoxProps) {
  return (
    <div className={cn('flex items-center justify-center rounded-xl', colorMap[color], sizeMap[size], className)}>
      <Icon size={iconSizeMap[size]} />
    </div>
  );
}
