import { useState, useEffect, useRef, useCallback } from 'react';

interface UseAnimatedNumberConfig {
  duration?: number;
  decimals?: number;
}

export function useAnimatedNumber(target: number, config: UseAnimatedNumberConfig = {}): number {
  const { duration = 1000, decimals = 0 } = config;
  const [current, setCurrent] = useState(target);
  const previousRef = useRef(target);
  const rafRef = useRef<number | null>(null);

  const animate = useCallback(
    (from: number, to: number) => {
      const startTime = performance.now();
      const diff = to - from;

      const step = (timestamp: number) => {
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const value = from + diff * eased;

        setCurrent(Number(value.toFixed(decimals)));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [duration, decimals]
  );

  useEffect(() => {
    if (previousRef.current !== target) {
      animate(previousRef.current, target);
      previousRef.current = target;
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [target, animate]);

  return current;
}
