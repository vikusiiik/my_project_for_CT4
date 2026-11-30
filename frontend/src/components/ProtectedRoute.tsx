import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import type { UserRole } from '../types';
import { ShieldAlert } from 'lucide-react';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuthStore();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center dark:border-rose-900/50 dark:bg-rose-950/20 my-10 max-w-lg mx-auto">
        <ShieldAlert className="mx-auto h-12 w-12 text-rose-500 mb-3" />
        <h2 className="text-lg font-bold text-rose-900 dark:text-rose-200">
          Доступ ограничен
        </h2>
        <p className="mt-2 text-sm text-rose-700 dark:text-rose-400">
          У вашей учетной записи ({user.role === 'employee' ? 'Мастер цеха' : 'Администратор'}) нет прав для просмотра этого раздела.
        </p>
      </div>
    );
  }

  return <Outlet />;
}