import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils';
import { Search, Bell, Menu, X } from 'lucide-react';
import { useAppStore } from '@/stores';
import { formatRelativeTime } from '@/utils/formatters';

interface TopBarProps {
  title: string;
  subtitle?: string;
}

export function TopBar({ title, subtitle }: TopBarProps) {
  const { notifications, markNotificationRead, searchQuery, setSearchQuery } = useAppStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 md:px-6 bg-nexus-bg/80 backdrop-blur-xl border-b border-white/10">
      {/* Left: Title */}
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded-lg hover:bg-white/5 text-nexus-muted">
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-lg font-semibold text-nexus-text">{title}</h1>
          {subtitle && <p className="text-xs text-nexus-muted">{subtitle}</p>}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden md:flex relative">
          <AnimatePresence>
            {showSearch && (
              <motion.input initial={{ width: 0, opacity: 0 }} animate={{ width: 240, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-nexus-text placeholder:text-nexus-muted/50 focus:outline-none focus:ring-2 focus:ring-nexus-primary/50"
                placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} autoFocus />
            )}
          </AnimatePresence>
          <button onClick={() => setShowSearch(!showSearch)} className="p-2 rounded-xl hover:bg-white/5 text-nexus-muted hover:text-nexus-text transition-colors">
            {showSearch ? <X size={20} /> : <Search size={20} />}
          </button>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl hover:bg-white/5 text-nexus-muted hover:text-nexus-text transition-colors relative">
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 flex items-center justify-center text-[10px] rounded-full bg-nexus-danger text-white">{unreadCount}</span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-12 w-80 bg-nexus-surface border border-white/10 rounded-2xl shadow-glass-lg overflow-hidden">
                <div className="p-4 border-b border-white/10">
                  <h3 className="text-sm font-semibold text-nexus-text">Notifications</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <button key={n.id} onClick={() => markNotificationRead(n.id)}
                      className={cn('w-full p-4 text-left hover:bg-white/5 transition-colors border-b border-white/5',
                        !n.read && 'bg-white/[0.02]')}>
                      <div className="flex items-start gap-3">
                        <div className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0',
                          n.type === 'info' && 'bg-nexus-primary',
                          n.type === 'success' && 'bg-nexus-success',
                          n.type === 'warning' && 'bg-nexus-accent',
                          n.type === 'error' && 'bg-nexus-danger'
                        )} />
                        <div>
                          <p className="text-sm font-medium text-nexus-text">{n.title}</p>
                          <p className="text-xs text-nexus-muted mt-0.5">{n.message}</p>
                          <p className="text-xs text-nexus-muted/60 mt-1">{formatRelativeTime(n.timestamp)}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nexus-primary to-nexus-secondary flex items-center justify-center text-white text-xs font-bold">
          SC
        </div>
      </div>
    </header>
  );
}
