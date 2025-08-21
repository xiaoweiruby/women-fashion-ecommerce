import { create } from 'zustand';

/**
 * UI状态接口
 */
interface UIState {
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  toggleCart: () => void;
  toggleMobileMenu: () => void;
  closeCart: () => void;
  closeMobileMenu: () => void;
}

/**
 * UI状态管理store
 * 管理购物车侧边栏、移动端菜单等UI状态
 */
export const useUIStore = create<UIState>((set) => ({
  isCartOpen: false,
  isMobileMenuOpen: false,
  
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeCart: () => set({ isCartOpen: false }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}));