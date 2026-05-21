import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { MobileNav } from './MobileNav';
import { PageTransition } from './PageTransition';

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  '/app/dashboard': { title: 'Dashboard', subtitle: 'Overview of your data intelligence' },
  '/app/analysis': { title: 'Data Analysis', subtitle: 'Upload, configure, and analyze your data' },
  '/app/insights': { title: 'AI Insights', subtitle: 'AI-generated insights and anomaly detection' },
  '/app/reports': { title: 'Report Builder', subtitle: 'Create and export professional reports' },
  '/app/settings': { title: 'Settings', subtitle: 'Manage your account and preferences' },
};

export function AppShell() {
  const location = useLocation();
  const routeInfo = routeTitles[location.pathname] || { title: 'NexusAI', subtitle: '' };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={routeInfo.title} subtitle={routeInfo.subtitle} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
