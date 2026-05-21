import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { GlassButton, GlowOrb } from '@/components/ui';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-nexus-bg flex items-center justify-center relative overflow-hidden">
      <GlowOrb color="primary" size={400} className="top-1/4 left-1/4 opacity-20" />
      <GlowOrb color="secondary" size={300} className="bottom-1/4 right-1/4 opacity-15" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center relative z-10">
        <h1 className="text-8xl font-bold bg-gradient-to-r from-nexus-primary to-nexus-secondary bg-clip-text text-transparent mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-nexus-text mb-2">Page Not Found</h2>
        <p className="text-nexus-muted mb-8">The page you are looking for does not exist.</p>
        <div className="flex items-center justify-center gap-3">
          <Link to="/"><GlassButton variant="secondary" icon={Home}>Go Home</GlassButton></Link>
          <Link to="/app/dashboard"><GlassButton icon={ArrowLeft}>Dashboard</GlassButton></Link>
        </div>
      </motion.div>
    </div>
  );
}
