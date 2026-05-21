import { useIntersectionObserver } from './useIntersectionObserver';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
}

export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -50px 0px', triggerOnce = true, delay = 0 } = options;

  const [ref, isVisible] = useIntersectionObserver({
    threshold,
    rootMargin,
    triggerOnce,
  });

  return { ref, isVisible, delay };
}
