import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { GlassButton, AnimatedText, ParticleField, GlowOrb } from '@/components/ui';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <ParticleField count={40} />
      <GlowOrb color="primary" size={500} className="top-20 -left-40 opacity-30" />
      <GlowOrb color="secondary" size={400} className="bottom-20 -right-40 opacity-20" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-nexus-success animate-pulse" />
          <span className="text-xs text-nexus-muted">Now with GPT-4 powered analysis</span>
        </motion.div>

        {/* Headline */}
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          <span className="text-nexus-text">Transform Data Into </span>
          <AnimatedText text="Actionable Intelligence" variant="gradient" tag="span" className="text-4xl md:text-6xl lg:text-7xl font-bold" />
        </motion.h1>

        {/* Subtitle */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-nexus-muted max-w-2xl mx-auto mb-10">
          NexusAI uses advanced machine learning to analyze your data, detect patterns, and generate insights that drive smarter business decisions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/app/dashboard">
            <GlassButton size="lg" icon={ArrowRight} iconPosition="right">
              Start Analyzing Free
            </GlassButton>
          </Link>
          <GlassButton variant="secondary" size="lg" icon={Play}>
            Watch Demo
          </GlassButton>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="flex items-center justify-center gap-8 md:gap-16 mt-16">
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '50M+', label: 'Data Points Analyzed' },
            { value: '99.9%', label: 'Uptime' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-nexus-text">{stat.value}</p>
              <p className="text-xs text-nexus-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-nexus-bg to-transparent" />
    </section>
  );
}
