import { useState, useEffect, useCallback, useRef } from 'react';

interface UseCounterOptions {
  start?: number;
  end: number;
  duration?: number;
  decimals?: number;
  easingFn?: (t: number) => number;
  autoStart?: boolean;
  onComplete?: () => void;
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function useCounter(options: UseCounterOptions) {
  const {
    start = 0,
    end,
    duration = 2000,
    decimals = 0,
    easingFn = easeOutExpo,
    autoStart = true,
    onComplete,
  } = options;

  const [value, setValue] = useState(start);
  const [isRunning, setIsRunning] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const animate = useCallback(() => {
    if (!startTimeRef.current) {
      startTimeRef.current = performance.now();
    }

    const elapsed = performance.now() - startTimeRef.current;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easingFn(progress);
    const currentValue = start + (end - start) * easedProgress;

    setValue(Number(currentValue.toFixed(decimals)));

    if (progress < 1) {
      rafRef.current = requestAnimationFrame(animate);
    } else {
      setIsRunning(false);
      onComplete?.();
    }
  }, [start, end, duration, decimals, easingFn, onComplete]);

  const startAnimation = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    startTimeRef.current = null;
    setIsRunning(true);
    setValue(start);
    rafRef.current = requestAnimationFrame(animate);
  }, [start, animate]);

  const reset = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    startTimeRef.current = null;
    setIsRunning(false);
    setValue(start);
  }, [start]);

  useEffect(() => {
    if (autoStart) {
      startAnimation();
    }
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [autoStart, startAnimation]);

  return { value, start: startAnimation, reset, isRunning };
}
