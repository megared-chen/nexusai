import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { chartTheme } from './chartTheme';

interface BarChartProps {
  data: { name?: string; type?: string; count: number; color?: string }[];
  dataKey?: string;
  showGrid?: boolean;
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-nexus-surface/95 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 shadow-glass">
      <p className="text-xs text-nexus-muted">{label}</p>
      <p className="text-sm font-semibold text-nexus-text">{payload[0].value}</p>
    </div>
  );
}

export function BarChart({ data, dataKey = 'count', showGrid = true }: BarChartProps) {
  const normalizedData = data.map(d => ({ ...d, name: d.name || d.type || '' }));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsBarChart data={normalizedData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        {showGrid && <CartesianGrid stroke={chartTheme.colors.grid} strokeDasharray="3 3" />}
        <XAxis dataKey="name" tick={{ fill: chartTheme.colors.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: chartTheme.colors.axis, fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey={dataKey} radius={[6, 6, 0, 0]} isAnimationActive={true} animationDuration={1200}>
          {normalizedData.map((entry, index) => (
            <Cell key={index} fill={entry.color || chartTheme.colors.primary} fillOpacity={0.8} />
          ))}
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}
