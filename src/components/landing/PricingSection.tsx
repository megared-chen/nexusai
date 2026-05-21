import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { GlassCard, GlassButton, GradientBorder } from '@/components/ui';
import { pricingPlans } from '@/services/mockData/landing.mock';
import { useScrollReveal } from '@/hooks';
import { cn } from '@/utils';

export function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="pricing" className="py-24 px-4 md:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-nexus-text mb-4">Simple, Transparent Pricing</h2>
          <p className="text-nexus-muted max-w-xl mx-auto mb-8">Choose the plan that fits your team. All plans include a 14-day free trial.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 bg-white/5 rounded-xl border border-white/10">
            <button onClick={() => setAnnual(false)}
              className={cn('px-4 py-2 text-sm rounded-lg transition-colors', !annual ? 'bg-white/10 text-nexus-text' : 'text-nexus-muted')}>Monthly</button>
            <button onClick={() => setAnnual(true)}
              className={cn('px-4 py-2 text-sm rounded-lg transition-colors', annual ? 'bg-white/10 text-nexus-text' : 'text-nexus-muted')}>
              Annual <span className="text-xs text-nexus-success ml-1">Save 20%</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => {
            const price = annual ? Math.round(plan.price * 0.8) : plan.price;
            const card = (
              <GlassCard variant={plan.highlighted ? 'elevated' : 'default'} className="h-full relative">
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-nexus-text">{plan.name}</h3>
                <p className="text-sm text-nexus-muted mt-1 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-nexus-text">${price}</span>
                  <span className="text-sm text-nexus-muted">/month</span>
                </div>
                <GlassButton variant={plan.highlighted ? 'primary' : 'secondary'} fullWidth className="mb-6">
                  {plan.cta}
                </GlassButton>
                <ul className="space-y-3">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-nexus-muted">
                      <Check size={16} className="text-nexus-success shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );

            return (
              <motion.div key={plan.name}
                initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.5 }}>
                {plan.highlighted ? <GradientBorder>{card}</GradientBorder> : card}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
