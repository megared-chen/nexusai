import { cn } from '@/utils';

interface GlowOrbProps {
  color?: 'primary' | 'secondary' | 'accent';
  size?: number;
  className?: string;
}

const colorMap = {
  primary: 'bg-nexus-primary/20',
  secondary: 'bg-nexus-secondary/20',
  accent: 'bg-nexus-accent/20',
};

export function GlowOrb({ color = 'primary', size = 300, className }: GlowOrbProps) {
  return (
    <div className={cn('absolute rounded-full blur-3xl animate-float pointer-events-none', colorMap[color], className)}
      style={{ width: size, height: size }} />
  );
}
