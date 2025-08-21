import { create } from 'zustand';
import { CartItem, User, Product } from '@/types';

// 购物车状态接口
interface CartState {
  items: CartItem[];
  addItem: (product: Product, sizeId: string, colorId: string, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// 用户状态接口
interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

// 购物车状态管理
export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  /**
   * 添加商品到购物车
   * @param product 商品信息
   * @param sizeId 尺码ID
   * @param colorId 颜色ID
   * @param quantity 数量，默认为1
   */
  addItem: (product: Product, sizeId: string, colorId: string, quantity = 1) => {
    const { items } = get();
    const existingItem = items.find(
      item => item.productId === product.id && item.sizeId === sizeId && item.colorId === colorId
    );
    
    if (existingItem) {
      // 如果商品已存在，增加数量
      set({
        items: items.map(item =>
          item.id === existingItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      });
    } else {
      // 添加新商品
      const newItem: CartItem = {
        id: `${product.id}-${sizeId}-${colorId}-${Date.now()}`,
        productId: product.id,
        product,
        sizeId,
        colorId,
        quantity,
        addedAt: new Date().toISOString()
      };
      set({ items: [...items, newItem] });
    }
  },
  
  /**
   * 从购物车移除商品
   * @param itemId 购物车项目ID
   */
  removeItem: (itemId: string) => {
    set(state => ({
      items: state.items.filter(item => item.id !== itemId)
    }));
  },
  
  /**
   * 更新购物车商品数量
   * @param itemId 购物车项目ID
   * @param quantity 新数量
   */
  updateQuantity: (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }
    
    set(state => ({
      items: state.items.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      )
    }));
  },
  
  /**
   * 清空购物车
   */
  clearCart: () => {
    set({ items: [] });
  },
  
  /**
   * 获取购物车商品总数量
   * @returns 总数量
   */
  getTotalItems: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.quantity, 0);
  },
  
  /**
   * 获取购物车总价格
   * @returns 总价格
   */
  getTotalPrice: () => {
    const { items } = get();
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
}));

// 用户状态管理
export const useUserStore = create<UserState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  /**
   * 用户登录
   * @param user 用户信息
   */
  login: (user: User) => {
    set({ user, isAuthenticated: true });
  },
  
  /**
   * 用户登出
   */
  logout: () => {
    set({ user: null, isAuthenticated: false });
  }
}));

// UI状态接口
interface UIState {
  isMobileMenuOpen: boolean;
  isCartOpen: boolean;
  toggleMobileMenu: () => void;
  toggleCart: () => void;
  closeMobileMenu: () => void;
  closeCart: () => void;
}

// UI状态管理
export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  isCartOpen: false,
  
  /**
   * 切换移动端菜单状态
   */
  toggleMobileMenu: () => {
    set(state => ({ isMobileMenuOpen: !state.isMobileMenuOpen }));
  },
  
  /**
   * 切换购物车侧边栏状态
   */
  toggleCart: () => {
    set(state => ({ isCartOpen: !state.isCartOpen }));
  },
  
  /**
   * 关闭移动端菜单
   */
  closeMobileMenu: () => {
    set({ isMobileMenuOpen: false });
  },
  
  /**
   * 关闭购物车侧边栏
   */
  closeCart: () => {
    set({ isCartOpen: false });
  }
}));