import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout';
import { SkeletonLoader, GlassCard } from '@/components/ui';

const LandingPage = lazy(() => import('@/pages/LandingPage').then(m => ({ default: m.LandingPage })));
const DashboardPage = lazy(() => import('@/pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const DataAnalysisPage = lazy(() => import('@/pages/DataAnalysisPage').then(m => ({ default: m.DataAnalysisPage })));
const AIInsightsPage = lazy(() => import('@/pages/AIInsightsPage').then(m => ({ default: m.AIInsightsPage })));
const ReportBuilderPage = lazy(() => import('@/pages/ReportBuilderPage').then(m => ({ default: m.ReportBuilderPage })));
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then(m => ({ default: m.SettingsPage })));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="space-y-3 w-64">
        <SkeletonLoader className="h-4 w-full" />
        <SkeletonLoader className="h-4 w-3/4" />
        <SkeletonLoader className="h-32 w-full" />
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={<LoadingFallback />}><LandingPage /></Suspense>,
  },
  {
    path: '/app',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/app/dashboard" replace /> },
      { path: 'dashboard', element: <Suspense fallback={<LoadingFallback />}><DashboardPage /></Suspense> },
      { path: 'analysis', element: <Suspense fallback={<LoadingFallback />}><DataAnalysisPage /></Suspense> },
      { path: 'insights', element: <Suspense fallback={<LoadingFallback />}><AIInsightsPage /></Suspense> },
      { path: 'reports', element: <Suspense fallback={<LoadingFallback />}><ReportBuilderPage /></Suspense> },
      { path: 'settings', element: <Suspense fallback={<LoadingFallback />}><SettingsPage /></Suspense> },
    ],
  },
  { path: '*', element: <Suspense fallback={<LoadingFallback />}><NotFoundPage /></Suspense> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
