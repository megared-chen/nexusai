import { useRef } from 'react';
import { useCounter, useScrollReveal } from '@/hooks';
import { cn, formatCompact } from '@/utils';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  compact?: boolean;
}

export function AnimatedCounter({ value, duration = 2000, prefix = '', suffix = '', decimals = 0, className, compact }: AnimatedCounterProps) {
  const { ref, isVisible } = useScrollReveal({ triggerOnce: true });
  const started = useRef(false);
  if (isVisible && !started.current) started.current = true;

  const { value: displayValue } = useCounter({
    start: 0,
    end: started.current ? value : 0,
    duration,
    decimals,
    autoStart: isVisible && !started.current,
    onComplete: () => {},
  });

  const formatted = compact
    ? formatCompact(displayValue)
    : displayValue.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}{formatted}{suffix}
    </span>
  );
}
