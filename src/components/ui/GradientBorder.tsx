import { cn } from '@/utils';

interface GradientBorderProps {
  children: React.ReactNode;
  className?: string;
  gradient?: string;
}

export function GradientBorder({ children, className, gradient = 'from-nexus-primary via-nexus-secondary to-nexus-accent' }: GradientBorderProps) {
  return (
    <div className={cn('relative rounded-2xl p-[1px] bg-gradient-to-r', gradient, className)}>
      <div className="bg-nexus-bg rounded-2xl p-5">{children}</div>
    </div>
  );
}
