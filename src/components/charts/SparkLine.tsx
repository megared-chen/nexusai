import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparkLineProps {
  data: number[];
  color?: string;
  height?: number;
}

export function SparkLine({ data, color = '#3B82F6', height = 32 }: SparkLineProps) {
  const chartData = data.map((value, index) => ({ value, index }));
  return (
    <div style={{ height, width: 80 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <Line type="monotone" dataKey="value" stroke={color} strokeWidth={1.5} dot={false}
            isAnimationActive={true} animationDuration={1000} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
