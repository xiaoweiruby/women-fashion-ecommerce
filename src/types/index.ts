// 商品相关类型定义
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  description: string;
  rating: number;
  reviews?: number;
  reviewCount: number;
  inStock: boolean;
  stock: number;
  isNew?: boolean;
  isHot?: boolean;
  colors: Color[];
  sizes: Size[];
  tags?: string[];
  createdAt: string;
}

// 尺码类型
export interface Size {
  id: string;
  name: string; // XS, S, M, L, XL
}

// 颜色类型
export interface Color {
  id: string;
  name: string;
  hex: string; // 颜色代码
}

// 用户类型
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  addresses: Address[];
  createdAt: string;
}

// 地址类型
export interface Address {
  id: string;
  name: string; // 收货人姓名
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string; // 详细地址
  isDefault: boolean;
}

// 购物车项目类型
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  sizeId: string;
  colorId: string;
  quantity: number;
  addedAt: string;
}

// 订单类型
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
  updatedAt: string;
}

// 订单项目类型
export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  sizeId: string;
  colorId: string;
  quantity: number;
  price: number; // 下单时的价格
}

// 订单状态枚举
export enum OrderStatus {
  PENDING = 'pending', // 待付款
  PAID = 'paid', // 已付款
  SHIPPED = 'shipped', // 已发货
  DELIVERED = 'delivered', // 已送达
  CANCELLED = 'cancelled', // 已取消
}

// 支付方式枚举
export enum PaymentMethod {
  WECHAT = 'wechat', // 微信支付
  ALIPAY = 'alipay', // 支付宝
  CREDIT_CARD = 'credit_card', // 信用卡
}

// 商品评价类型
export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number; // 1-5星
  content: string;
  images?: string[];
  createdAt: string;
  user: {
    name: string;
    avatar?: string;
  };
}

// 轮播图类型
export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  buttonText?: string;
  buttonLink?: string;
  link?: string; // 点击跳转链接
  isActive: boolean;
}

// 商品分类类型
export interface Category {
  id: string;
  name: string;
  image?: string;
  parentId?: string; // 父分类ID
  children?: Category[];
}

// API响应类型
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

// 分页类型
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// 分页响应类型
export interface PaginatedResponse<T> {
  items: T[];
  pagination: Pagination;
}