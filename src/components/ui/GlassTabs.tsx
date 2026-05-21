import { cn } from '@/utils';
import { motion } from 'framer-motion';

interface Tab { id: string; label: string; icon?: React.ReactNode; }
interface GlassTabsProps { tabs: Tab[]; activeTab: string; onChange: (id: string) => void; className?: string; }

export function GlassTabs({ tabs, activeTab, onChange, className }: GlassTabsProps) {
  return (
    <div className={cn('flex gap-1 p-1 bg-white/5 rounded-xl border border-white/10', className)}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)}
          className={cn('relative px-4 py-2 text-sm font-medium rounded-lg transition-colors',
            activeTab === tab.id ? 'text-nexus-text' : 'text-nexus-muted hover:text-nexus-text')}>
          {activeTab === tab.id && (
            <motion.div layoutId="activeTab" className="absolute inset-0 bg-white/10 rounded-lg"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
          )}
          <span className="relative z-10 flex items-center gap-2">{tab.icon}{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
