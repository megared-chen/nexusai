import { forwardRef } from 'react';
import { cn } from '@/utils';
import { ChevronDown } from 'lucide-react';

interface GlassSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}

export const GlassSelect = forwardRef<HTMLSelectElement, GlassSelectProps>(
  ({ className, label, options, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && <label className="block text-sm font-medium text-nexus-muted mb-1.5">{label}</label>}
        <div className="relative">
          <select
            ref={ref}
            className={cn(
              'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-nexus-text',
              'appearance-none focus:outline-none focus:ring-2 focus:ring-nexus-primary/50',
              'transition-all duration-200', className
            )}
            {...props}
          >
            {options.map(opt => <option key={opt.value} value={opt.value} className="bg-nexus-surface">{opt.label}</option>)}
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-nexus-muted pointer-events-none" />
        </div>
      </div>
    );
  }
);
GlassSelect.displayName = 'GlassSelect';
