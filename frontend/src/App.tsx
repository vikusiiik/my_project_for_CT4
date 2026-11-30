import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { DataPage } from './pages/DataPage';
import { SettingsPage } from './pages/SettingsPage';
import { ClientOrderPortal } from './pages/ClientOrderPortal';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { EmployeeWorkspacePage } from './pages/EmployeeWorkspacePage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { LoginPage } from './pages/LoginPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

function InternalLayout() {
  return (
    <div className="min-h-screen bg-[#ccbdbd] text-[#462446] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Публичная страница входа */}
          <Route path="/login" element={<LoginPage />} />

          {/* Публичный клиентский портал */}
          <Route path="/order" element={<ClientOrderPortal />} />

          {/* Внутренние разделы с авторизацией */}
          <Route element={<ProtectedRoute />}>
            <Route element={<InternalLayout />}>
              <Route path="/" element={<HomePage />} />

              {/* Маршруты ТОЛЬКО для Администратора */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
              </Route>

              {/* Маршрут для Администратора и Мастеров */}
              <Route element={<ProtectedRoute allowedRoles={['admin', 'employee']} />}>
                <Route path="/workshop" element={<EmployeeWorkspacePage />} />
              </Route>

              <Route path="/data" element={<DataPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* Редирект по умолчанию */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}