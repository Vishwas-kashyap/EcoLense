import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AppProvider, AppLayout } from './core';
import DashboardPage from './Dashboard';
import { LandingPage, AboutPage, ActivityPage, AnalyticsPage, InsightsPage, LocationsPage, ProfilePage, NotFoundPage } from './Pages';

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { 
    element: <AppLayout />, 
    children: [
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/activity', element: <ActivityPage /> },
      { path: '/analytics', element: <AnalyticsPage /> },
      { path: '/insights', element: <InsightsPage /> },
      { path: '/locations', element: <LocationsPage /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ]
  }
]);

export function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}
