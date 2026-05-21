import { forwardRef, useState } from 'react';
import { cn } from '@/utils';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  helperText?: string;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, label, error, icon: Icon, helperText, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-nexus-muted mb-1.5">{label}</label>}
        <div className="relative">
          {Icon && (
            <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-nexus-muted" />
          )}
          <input
            ref={ref}
            type={isPassword && showPassword ? 'text' : type}
            className={cn(
              'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-nexus-text',
              'placeholder:text-nexus-muted/50',
              'focus:outline-none focus:ring-2 focus:ring-nexus-primary/50 focus:border-nexus-primary/50',
              'transition-all duration-200',
              Icon && 'pl-10',
              isPassword && 'pr-10',
              error && 'border-nexus-danger/50 focus:ring-nexus-danger/50',
              className
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-nexus-muted hover:text-nexus-text"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
        {error && <p className="mt-1 text-xs text-nexus-danger">{error}</p>}
        {helperText && !error && <p className="mt-1 text-xs text-nexus-muted">{helperText}</p>}
      </div>
    );
  }
);

GlassInput.displayName = 'GlassInput';
