import { create } from 'zustand';
import type { UserAccount } from '../types';
import { MOCK_USERS } from '../mocks/mockUsers';

interface AuthState {
  user: UserAccount | null;
  login: (login: string, pass: string) => boolean;
  loginAs: (user: UserAccount) => void;
  logout: () => void;
}

const STORAGE_KEY = 'furniture_factory_auth_user';

export const useAuthStore = create<AuthState>((set) => ({
  user: (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })(),

  login: (loginInput: string, passInput: string) => {
    const found = MOCK_USERS.find(
      (u) => u.login.toLowerCase() === loginInput.trim().toLowerCase() && u.password === passInput
    );
    if (found) {
      const { password, ...safeUser } = found;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
      set({ user: safeUser as UserAccount });
      return true;
    }
    return false;
  },

  loginAs: (user: UserAccount) => {
    const { password, ...safeUser } = user;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safeUser));
    set({ user: safeUser as UserAccount });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ user: null });
  },
}));