import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GlassButton, GlowOrb } from '@/components/ui';
import { useScrollReveal } from '@/hooks';

export function CTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 px-4 md:px-8 relative overflow-hidden" ref={ref}>
      <GlowOrb color="primary" size={400} className="top-0 left-1/4 opacity-20" />
      <GlowOrb color="secondary" size={300} className="bottom-0 right-1/4 opacity-15" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={isVisible ? { opacity: 1, y: 0 } : {}}
        className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-nexus-text mb-6">
          Ready to Unlock Your Data Potential?
        </h2>
        <p className="text-lg text-nexus-muted mb-10">
          Join thousands of data teams who trust NexusAI to deliver actionable insights.
        </p>
        <Link to="/app/dashboard">
          <GlassButton size="lg" icon={ArrowRight} iconPosition="right">
            Start Your Free Trial
          </GlassButton>
        </Link>
      </motion.div>
    </section>
  );
}
