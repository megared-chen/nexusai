import { create } from 'zustand';
import type { Notification } from '@/types';

interface AppState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;

  currentRoute: string;
  setCurrentRoute: (route: string) => void;

  searchQuery: string;
  setSearchQuery: (query: string) => void;

  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

  currentRoute: '/app/dashboard',
  setCurrentRoute: (route) => set({ currentRoute: route }),

  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  notifications: [
    { id: 'n-1', title: 'New Insight Available', message: 'Revenue growth trend detected in Q1 data', type: 'info', read: false, timestamp: '2026-05-21T08:30:00Z' },
    { id: 'n-2', title: 'Anomaly Detected', message: 'API response time spike detected', type: 'warning', read: false, timestamp: '2026-05-21T06:15:00Z' },
    { id: 'n-3', title: 'Report Ready', message: 'Q1 Performance Report has been generated', type: 'success', read: true, timestamp: '2026-05-20T14:00:00Z' },
  ],
  addNotification: (notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
  })),
  clearNotifications: () => set({ notifications: [] }),
}));
