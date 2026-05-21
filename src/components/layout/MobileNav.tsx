import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils';
import { LayoutDashboard, BarChart3, Lightbulb, FileText, Settings } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
  { icon: BarChart3, label: 'Analysis', path: '/app/analysis' },
  { icon: Lightbulb, label: 'Insights', path: '/app/insights' },
  { icon: FileText, label: 'Reports', path: '/app/reports' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

export function MobileNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-nexus-surface/90 backdrop-blur-xl border-t border-white/10 px-2 py-1 safe-area-inset-bottom">
      <div className="flex items-center justify-around">
        {navItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button key={item.path} onClick={() => navigate(item.path)}
              className={cn('flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors',
                isActive ? 'text-nexus-primary' : 'text-nexus-muted')}>
              {isActive && <motion.div layoutId="mobileNav" className="absolute -top-1 w-8 h-0.5 bg-nexus-primary rounded-full" />}
              <item.icon size={20} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
