import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils';
import { LayoutDashboard, BarChart3, Lightbulb, FileText, Settings, ChevronLeft, Hexagon } from 'lucide-react';
import { useAppStore } from '@/stores';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  icon: LucideIcon;
  label: string;
  path: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app/dashboard' },
  { icon: BarChart3, label: 'Data Analysis', path: '/app/analysis' },
  { icon: Lightbulb, label: 'AI Insights', path: '/app/insights', badge: 3 },
  { icon: FileText, label: 'Report Builder', path: '/app/reports' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

export function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();

  return (
    <motion.aside
      className="hidden md:flex flex-col h-screen bg-white/5 backdrop-blur-xl border-r border-white/10 sticky top-0 z-40"
      animate={{ width: sidebarCollapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-white/10">
        <Hexagon className="text-nexus-primary shrink-0" size={28} />
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="text-lg font-bold bg-gradient-to-r from-nexus-primary to-nexus-secondary bg-clip-text text-transparent whitespace-nowrap">
              NexusAI
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(item => {
          const isActive = location.pathname === item.path;
          return (
            <button key={item.path} onClick={() => navigate(item.path)}
              className={cn(
                'relative flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive ? 'text-nexus-text bg-white/10' : 'text-nexus-muted hover:text-nexus-text hover:bg-white/5'
              )}>
              {isActive && (
                <motion.div layoutId="sidebarActive" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-nexus-primary rounded-r-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
              )}
              <item.icon size={20} className="shrink-0" />
              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }}
                    className="whitespace-nowrap overflow-hidden">
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
              {item.badge && !sidebarCollapsed && (
                <span className="ml-auto px-2 py-0.5 text-xs rounded-full bg-nexus-primary/20 text-nexus-primary">{item.badge}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-white/10">
        <button onClick={toggleSidebar}
          className="flex items-center justify-center w-full py-2 rounded-xl text-nexus-muted hover:text-nexus-text hover:bg-white/5 transition-colors">
          <motion.div animate={{ rotate: sidebarCollapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronLeft size={20} />
          </motion.div>
        </button>
      </div>
    </motion.aside>
  );
}
