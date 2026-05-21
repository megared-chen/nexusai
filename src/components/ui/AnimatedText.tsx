import { motion } from 'framer-motion';
import { cn } from '@/utils';

interface AnimatedTextProps {
  text: string;
  variant?: 'fade-words' | 'slide-up' | 'gradient';
  className?: string;
  delay?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function AnimatedText({ text, variant = 'fade-words', className, delay = 0, tag: Tag = 'span' }: AnimatedTextProps) {
  if (variant === 'gradient') {
    return (
      <Tag className={cn(
        'bg-gradient-to-r from-nexus-primary via-nexus-secondary to-nexus-accent bg-[length:200%_auto] animate-gradient-shift bg-clip-text text-transparent',
        className
      )}>{text}</Tag>
    );
  }

  const words = text.split(' ');
  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span key={i} className="inline-block"
          initial={{ opacity: 0, y: variant === 'slide-up' ? 20 : 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + i * 0.08, duration: 0.5 }}>
          {word}{i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
