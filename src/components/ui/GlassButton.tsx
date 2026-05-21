import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils';
import { Loader2, type LucideIcon } from 'lucide-react';

interface GlassButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const variantMap = {
  primary: 'bg-gradient-to-r from-nexus-primary to-nexus-secondary text-white hover:opacity-90',
  secondary: 'bg-white/10 text-nexus-text hover:bg-white/15 border border-white/10',
  ghost: 'bg-transparent text-nexus-muted hover:text-nexus-text hover:bg-white/5',
  danger: 'bg-nexus-danger/20 text-nexus-danger-light hover:bg-nexus-danger/30 border border-nexus-danger/30',
};

const sizeMap = {
  sm: 'px-3 py-1.5 text-sm rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
};

const iconSizeMap = { sm: 14, md: 16, lg: 18 };

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant = 'primary', size = 'md', icon: Icon, iconPosition = 'left', loading, fullWidth, children, disabled, onClick, type = 'button' }, ref) => {
    return (
      <motion.button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-nexus-primary/50',
          variantMap[variant],
          sizeMap[size],
          fullWidth && 'w-full',
          (disabled || loading) && 'opacity-50 cursor-not-allowed',
          className
        )}
        whileHover={disabled || loading ? undefined : { scale: 1.02 }}
        whileTap={disabled || loading ? undefined : { scale: 0.98 }}
        onClick={disabled || loading ? undefined : onClick}
      >
        {loading && <Loader2 size={iconSizeMap[size]} className="animate-spin" />}
        {!loading && Icon && iconPosition === 'left' && <Icon size={iconSizeMap[size]} />}
        {children}
        {!loading && Icon && iconPosition === 'right' && <Icon size={iconSizeMap[size]} />}
      </motion.button>
    );
  }
);

GlassButton.displayName = 'GlassButton';
