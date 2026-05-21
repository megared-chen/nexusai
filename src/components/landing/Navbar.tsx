import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils';
import { Hexagon, Menu, X } from 'lucide-react';
import { GlassButton } from '@/components/ui';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-nexus-bg/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent')}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <Hexagon className="text-nexus-primary" size={28} />
          <span className="text-lg font-bold bg-gradient-to-r from-nexus-primary to-nexus-secondary bg-clip-text text-transparent">NexusAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.href}
              className="text-sm text-nexus-muted hover:text-nexus-text transition-colors">{link.label}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link to="/app/dashboard">
            <GlassButton variant="ghost" size="sm">Sign In</GlassButton>
          </Link>
          <Link to="/app/dashboard">
            <GlassButton size="sm">Get Started</GlassButton>
          </Link>
        </div>

        <button className="md:hidden p-2 text-nexus-muted" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-nexus-surface/95 backdrop-blur-xl border-b border-white/10 overflow-hidden">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map(link => (
                <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  className="block py-2 text-sm text-nexus-muted hover:text-nexus-text">{link.label}</a>
              ))}
              <div className="pt-3 border-t border-white/10 flex gap-3">
                <Link to="/app/dashboard" className="flex-1"><GlassButton variant="secondary" fullWidth size="sm">Sign In</GlassButton></Link>
                <Link to="/app/dashboard" className="flex-1"><GlassButton fullWidth size="sm">Get Started</GlassButton></Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
