import { create } from 'zustand';
import { Product } from '../types';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity: number, selectedSize: string, selectedColor: string) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (product, quantity, selectedSize, selectedColor) => {
    const { items } = get();
    const existingItemIndex = items.findIndex(
      item => 
        item.product.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
    );

    if (existingItemIndex > -1) {
      // 如果商品已存在，更新数量
      const updatedItems = [...items];
      updatedItems[existingItemIndex].quantity += quantity;
      set({ items: updatedItems });
    } else {
      // 添加新商品
      const newItem: CartItem = {
        id: `${product.id}-${selectedSize}-${selectedColor}-${Date.now()}`,
        product,
        quantity,
        selectedSize,
        selectedColor,
      };
      set({ items: [...items, newItem] });
    }
  },

  removeItem: (id) => {
    const { items } = get();
    set({ items: items.filter(item => item.id !== id) });
  },

  updateQuantity: (id, quantity) => {
    const { items } = get();
    if (quantity <= 0) {
      set({ items: items.filter(item => item.id !== id) });
    } else {
      const updatedItems = items.map(item =>
        item.id === id ? { ...item, quantity } : item
      );
      set({ items: updatedItems });
    }
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotalItems: () => {
    const { items } = get();
    return items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    const { items } = get();
    return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  },

  toggleCart: () => {
    set(state => ({ isOpen: !state.isOpen }));
  },

  openCart: () => {
    set({ isOpen: true });
  },

  closeCart: () => {
    set({ isOpen: false });
  },
}));