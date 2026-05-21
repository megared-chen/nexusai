export const colors = {
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  secondary: '#8B5CF6',
  secondaryLight: '#A78BFA',
  accent: '#F59E0B',
  accentLight: '#FBBF24',
  success: '#10B981',
  successLight: '#34D399',
  danger: '#EF4444',
  dangerLight: '#F87171',
  warning: '#F59E0B',
  info: '#3B82F6',
  muted: '#64748B',
  text: '#E2E8F0',
  bg: '#0B0F1A',
  surface: '#111827',
  border: 'rgba(255, 255, 255, 0.08)',
} as const;

export const chartColors = [
  '#3B82F6',
  '#8B5CF6',
  '#F59E0B',
  '#10B981',
  '#EF4444',
  '#EC4899',
  '#06B6D4',
  '#84CC16',
] as const;

export function getStatusColor(status: 'success' | 'warning' | 'error' | 'info' | 'neutral') {
  const map = {
    success: { bg: 'rgba(16, 185, 129, 0.1)', text: '#34D399', border: 'rgba(16, 185, 129, 0.3)' },
    warning: { bg: 'rgba(245, 158, 11, 0.1)', text: '#FBBF24', border: 'rgba(245, 158, 11, 0.3)' },
    error: { bg: 'rgba(239, 68, 68, 0.1)', text: '#F87171', border: 'rgba(239, 68, 68, 0.3)' },
    info: { bg: 'rgba(59, 130, 246, 0.1)', text: '#60A5FA', border: 'rgba(59, 130, 246, 0.3)' },
    neutral: { bg: 'rgba(100, 116, 139, 0.1)', text: '#94A3B8', border: 'rgba(100, 116, 139, 0.3)' },
  };
  return map[status];
}

export function getSeverityColor(severity: 'low' | 'medium' | 'high' | 'critical') {
  const map = {
    low: { bg: 'rgba(16, 185, 129, 0.1)', text: '#34D399', border: 'rgba(16, 185, 129, 0.3)' },
    medium: { bg: 'rgba(245, 158, 11, 0.1)', text: '#FBBF24', border: 'rgba(245, 158, 11, 0.3)' },
    high: { bg: 'rgba(239, 68, 68, 0.1)', text: '#F87171', border: 'rgba(239, 68, 68, 0.3)' },
    critical: { bg: 'rgba(239, 68, 68, 0.2)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.5)' },
  };
  return map[severity];
}
