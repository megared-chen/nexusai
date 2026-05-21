import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui';
import { features } from '@/services/mockData/landing.mock';
import * as LucideIcons from 'lucide-react';
import { useScrollReveal } from '@/hooks';

export function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="features" className="py-24 px-4 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">Powerful Features for Data Teams</h2>
          <p className="text-nexus-muted max-w-2xl mx-auto">Everything you need to turn raw data into actionable business intelligence.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = (LucideIcons as any)[feature.icon] || LucideIcons.Zap;
            return (
              <motion.div key={feature.title}
                initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}>
                <GlassCard variant="interactive" glow="primary" className="h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-nexus-text mb-2">{feature.title}</h3>
                  <p className="text-sm text-nexus-muted leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
