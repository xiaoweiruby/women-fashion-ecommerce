import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * 用户信息接口
 */
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

/**
 * 用户状态接口
 */
interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

/**
 * 用户状态管理store
 * 管理用户登录状态和用户信息，使用持久化存储
 */
export const useUserStore = create<UserState>()(persist(
  (set) => ({
    user: null,
    isAuthenticated: false,
    
    login: (user: User) => set({ user, isAuthenticated: true }),
    logout: () => set({ user: null, isAuthenticated: false }),
    updateUser: (userData: Partial<User>) => set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null
    })),
  }),
  {
    name: 'user-storage',
  }
));