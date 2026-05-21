import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDashboardStore } from '@/stores';
import { MetricCard } from '@/components/data-display';
import { ChartCard, AreaChart, BarChart, PieChart } from '@/components/charts';
import { ActivityItem } from '@/components/data-display';
import { GlassCard, SkeletonLoader } from '@/components/ui';
import { staggerContainer, staggerItem } from '@/utils/animations';

export function DashboardPage() {
  const { kpis, trendData, distribution, insightsByType, activity, loading, fetchDashboardData } = useDashboardStore();

  useEffect(() => { fetchDashboardData(); }, [fetchDashboardData]);

  if (loading === 'loading' && kpis.length === 0) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <GlassCard key={i}><SkeletonLoader className="h-20" /></GlassCard>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <GlassCard className="lg:col-span-2"><SkeletonLoader className="h-64" /></GlassCard>
          <GlassCard><SkeletonLoader className="h-64" /></GlassCard>
        </div>
      </div>
    );
  }

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((metric, i) => <MetricCard key={metric.id} metric={metric} index={i} />)}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div variants={staggerItem} className="lg:col-span-2">
          <ChartCard title="Analysis Trend" subtitle="Daily analyses over the last 30 days" height={280}>
            <AreaChart data={trendData} />
          </ChartCard>
        </motion.div>
        <motion.div variants={staggerItem}>
          <ChartCard title="Data Distribution" subtitle="By category" height={280}>
            <PieChart data={distribution} />
          </ChartCard>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div variants={staggerItem}>
          <ChartCard title="Insights by Type" subtitle="Generated this month" height={250}>
            <BarChart data={insightsByType} />
          </ChartCard>
        </motion.div>
        <motion.div variants={staggerItem}>
          <GlassCard>
            <h3 className="text-sm font-semibold text-nexus-text mb-4">Recent Activity</h3>
            <div className="space-y-0 max-h-[250px] overflow-y-auto">
              {activity.map(a => <ActivityItem key={a.id} activity={a} />)}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
