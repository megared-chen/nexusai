import { AreaChart as RechartsAreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { chartTheme } from './chartTheme';
import type { ChartDataPoint } from '@/types';

interface AreaChartProps {
  data: ChartDataPoint[];
  dataKey?: string;
  color?: string;
  showGrid?: boolean;
  height?: number;
  className?: string;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-nexus-surface/95 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 shadow-glass">
      <p className="text-xs text-nexus-muted">{label}</p>
      <p className="text-sm font-semibold text-nexus-text">{payload[0].value.toLocaleString()}</p>
    </div>
  );
}

export function AreaChart({ data, dataKey = 'value', color = chartTheme.colors.primary, showGrid = true }: AreaChartProps) {
  const gradientId = `area-gradient-${color.replace('#', '')}`;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsAreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        {showGrid && <CartesianGrid stroke={chartTheme.colors.grid} strokeDasharray="3 3" />}
        <XAxis dataKey="date" tick={{ fill: chartTheme.colors.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: chartTheme.colors.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} fill={`url(#${gradientId})`}
          isAnimationActive={true} animationDuration={1500} animationEasing="ease-out" />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
}
