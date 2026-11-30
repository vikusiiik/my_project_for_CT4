import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  Wrench, 
  Layers, 
  ExternalLink, 
  LogOut,
  BarChart3 
} from 'lucide-react';

export function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
      isActive
        ? 'bg-[#462446] text-white shadow-xs'
        : 'text-[#462446]/80 hover:bg-[#b05f6d]/15'
    }`;

  return (
    <header className="border-b border-[#b05f6d]/20 bg-white/95 sticky top-0 z-50 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2.5 font-black text-lg text-[#462446]">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#462446] text-[#ffc153]">
              <Layers className="h-5 w-5" />
            </div>
            <span>Мебельное Производство</span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1.5">
            {user?.role === 'admin' && (
              <>
                <NavLink to="/admin" className={linkClass}>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Администратор</span>
                </NavLink>

                <NavLink to="/analytics" className={linkClass}>
                  <BarChart3 className="h-4 w-4" />
                  <span>Аналитика</span>
                </NavLink>
              </>
            )}

            {(user?.role === 'admin' || user?.role === 'employee') && (
              <NavLink to="/workshop" className={linkClass}>
                <Wrench className="h-4 w-4" />
                <span>Цех / Мастер</span>
              </NavLink>
            )}

            <NavLink to="/" end className={linkClass}>
              <LayoutDashboard className="h-4 w-4" />
              <span>Главная</span>
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/order"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#47b39d]/40 bg-[#47b39d]/10 px-3 py-1.5 text-xs font-bold text-[#47b39d] hover:bg-[#47b39d] hover:text-white transition-all"
          >
            Клиентский портал
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          {user && (
            <div className="flex items-center gap-3 pl-3 border-l border-[#b05f6d]/20">
              <div className="text-right hidden md:block">
                <span className="block text-xs font-black text-[#462446]">
                  {user.name}
                </span>
                <span className="block text-[11px] font-semibold text-[#b05f6d]">
                  {user.role === 'admin' ? 'Администратор' : user.department || 'Мастер'}
                </span>
              </div>

              <button
                onClick={handleLogout}
                title="Выйти из системы"
                className="rounded-xl p-2 text-[#b05f6d] hover:bg-[#eb6b56]/15 hover:text-[#eb6b56] transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}