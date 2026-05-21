import { PieChart as RechartsPieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { chartTheme } from './chartTheme';

interface PieChartProps {
  data: { name: string; value: number; color: string }[];
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-nexus-surface/95 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 shadow-glass">
      <p className="text-xs text-nexus-muted">{payload[0].name}</p>
      <p className="text-sm font-semibold text-nexus-text">{payload[0].value}%</p>
    </div>
  );
}

function CustomLegend({ payload }: any) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-2">
      {payload?.map((entry: any, index: number) => (
        <div key={index} className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-xs text-nexus-muted">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function PieChart({ data }: PieChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsPieChart>
        <Pie data={data} cx="50%" cy="45%" innerRadius="55%" outerRadius="80%"
          paddingAngle={3} dataKey="value" isAnimationActive={true} animationDuration={1200}>
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} stroke="transparent" />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend content={<CustomLegend />} />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
}
