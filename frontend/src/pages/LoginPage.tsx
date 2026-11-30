import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import {
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Factory,
} from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const success = login(username, password);

    if (!success) {
      setError('Неверный логин или пароль.');
      return;
    }

    const currentUser = useAuthStore.getState().user;

    navigate(
      currentUser?.role === 'admin' ? '/admin' : '/workshop',
      { replace: true },
    );
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#faf7f9] px-4 py-12 font-sans sm:px-6 lg:px-8">
      {/* Название системы */}
      <div className="mx-auto w-full max-w-5xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#462446] text-[#ffc153] shadow-xl">
          <Factory className="h-9 w-9" aria-hidden="true" />
        </div>

        <h1
          className="mt-5 text-[48px] leading-[1.1] font-black tracking-tight sm:text-[72px] lg:text-[90px]"
          style={{ color: '#462446' }}
        >
          Мебельный код
        </h1>

        <p className="mt-4 text-xs font-semibold text-[#b05f6d] sm:text-sm">
          Единая система управления заказами и цехами
        </p>
      </div>

      {/* Форма авторизации */}
      <div className="mx-auto mt-8 w-full max-w-md">
        <div className="rounded-3xl border border-[#b05f6d]/20 bg-white p-6 shadow-xl sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-[#eb6b56]/30 bg-[#eb6b56]/10 p-3 text-xs font-semibold text-[#462446]"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#eb6b56]"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="login"
                className="block text-xs font-bold text-[#462446]"
              >
                Логин
              </label>

              <div className="relative mt-1.5">
                <User
                  className="absolute top-3 left-3.5 h-4 w-4 text-[#b05f6d]"
                  aria-hidden="true"
                />

                <input
                  id="login"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Введите логин"
                  className="w-full rounded-xl border border-[#b05f6d]/30 bg-white py-2.5 pr-3 pl-10 text-sm text-[#462446] placeholder:text-[#877373] focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-bold text-[#462446]"
              >
                Пароль
              </label>

              <div className="relative mt-1.5">
                <Lock
                  className="absolute top-3 left-3.5 h-4 w-4 text-[#b05f6d]"
                  aria-hidden="true"
                />

                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Введите пароль"
                  className="w-full rounded-xl border border-[#b05f6d]/30 bg-white py-2.5 pr-3 pl-10 text-sm text-[#462446] placeholder:text-[#877373] focus:border-[#462446] focus:ring-2 focus:ring-[#ffc153]/50 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#462446] px-4 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#b05f6d] active:scale-95"
            >
              <span>Войти в систему</span>
              <ArrowRight
                className="h-4 w-4 text-[#ffc153]"
                aria-hidden="true"
              />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}