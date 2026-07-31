import { create } from 'zustand';

type AuthUser = {
  id: string;
  name: string;
  role: string;
  branch: string;
};

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: {
    id: 'usr_001',
    name: 'Ananya Menon',
    role: 'Dealer Principal',
    branch: 'NEXA Thrissur',
  },
  setUser: (user) => set({ user }),
}));
