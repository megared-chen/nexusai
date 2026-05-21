import { cn } from '@/utils';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export function SkeletonLoader({ className, variant = 'text' }: SkeletonLoaderProps) {
  const base = 'bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%] animate-shimmer';
  const variantClass = { text: 'rounded-md h-4', circular: 'rounded-full', rectangular: 'rounded-xl' };
  return <div className={cn(base, variantClass[variant], className)} />;
}
