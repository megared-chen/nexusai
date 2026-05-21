import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils';

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  variant?: 'default' | 'elevated' | 'flat' | 'interactive';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  glow?: 'none' | 'primary' | 'secondary' | 'accent';
  border?: boolean;
}

const paddingMap = { none: '', sm: 'p-3', md: 'p-5', lg: 'p-7' };

const variantMap = {
  default: 'bg-white/5 backdrop-blur-xl',
  elevated: 'bg-white/8 backdrop-blur-2xl shadow-glass',
  flat: 'bg-white/3',
  interactive: 'bg-white/5 backdrop-blur-xl hover:bg-white/8 cursor-pointer',
};

const glowMap = {
  none: '',
  primary: 'hover:shadow-glow-primary',
  secondary: 'hover:shadow-glow-secondary',
  accent: 'hover:shadow-glow-accent',
};

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', padding = 'md', glow = 'none', border = true, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-300',
          variantMap[variant],
          paddingMap[padding],
          glowMap[glow],
          border && 'border border-white/10',
          className
        )}
        whileHover={variant === 'interactive' ? { scale: 1.01 } : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
