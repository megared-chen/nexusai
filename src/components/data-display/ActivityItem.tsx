import { BarChart3, Lightbulb, FileText, Upload, Download } from 'lucide-react';
import { StatusBadge } from '@/components/ui';
import { cn, formatRelativeTime } from '@/utils';
import type { ActivityEntry } from '@/types';

interface ActivityItemProps {
  activity: ActivityEntry;
}

const typeIcons = { analysis: BarChart3, insight: Lightbulb, report: FileText, upload: Upload, export: Download };
const statusMap = { completed: 'success' as const, 'in-progress': 'info' as const, failed: 'error' as const };

export function ActivityItem({ activity }: ActivityItemProps) {
  const Icon = typeIcons[activity.type];

  return (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
      <div className="p-2 rounded-lg bg-white/5 text-nexus-muted shrink-0">
        <Icon size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-nexus-text">{activity.title}</h4>
        <p className="text-xs text-nexus-muted mt-0.5">{activity.description}</p>
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        <StatusBadge status={statusMap[activity.status]} label={activity.status === 'in-progress' ? 'In Progress' : activity.status.charAt(0).toUpperCase() + activity.status.slice(1)} size="sm" />
        <span className="text-xs text-nexus-muted/60">{formatRelativeTime(activity.timestamp)}</span>
      </div>
    </div>
  );
}
