import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui';
import { Quote } from 'lucide-react';
import { testimonials } from '@/services/mockData/landing.mock';
import { useScrollReveal } from '@/hooks';

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="testimonials" className="py-24 px-4 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">Trusted by Data Teams Worldwide</h2>
          <p className="text-nexus-muted max-w-xl mx-auto">See what our customers have to say about NexusAI.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div key={t.id}
              initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}>
              <GlassCard className="h-full flex flex-col">
                <Quote size={24} className="text-nexus-primary/30 mb-4" />
                <p className="text-sm text-nexus-muted leading-relaxed flex-1">{t.quote}</p>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-nexus-primary to-nexus-secondary flex items-center justify-center text-white text-xs font-bold">
                    {t.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-nexus-text">{t.author}</p>
                    <p className="text-xs text-nexus-muted">{t.role} at {t.company}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
