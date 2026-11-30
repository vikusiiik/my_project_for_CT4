import { create } from 'zustand';

export type UserRole = 'Гость' | 'Клиент' | 'Официант' | 'Администратор';

interface AuthState {
  role: UserRole;
  token: string | null;
  setRole: (role: UserRole) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  role: 'Администратор', // Временно для быстрой отладки экранов
  token: null,
  setRole: (role) => set({ role }),
  logout: () => set({ role: 'Гость', token: null }),
}));