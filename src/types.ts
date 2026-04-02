export enum UserGroup {
  JUNIOR = 'junior',
  INTERMEDIATE = 'intermediate',
  SENIOR = 'senior'
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  phone: string;
  groupId: UserGroup;
  groupName: string;
  allowMonthlyPayment: boolean;
  balance: number;
  points: number;
  couponCount: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  images: string[];
  basePrice: number;
  price: number; // User-specific price
  originalPrice: number;
  sales: number;
  stock: number;
  category: string;
  subCategory: string;
  skus: SKU[];
  tags?: string[];
}

export interface SKU {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  skuId: string;
  quantity: number;
  product: Product;
  sku: SKU;
}

export enum OrderStatus {
  PENDING_PAYMENT = 'pending_payment',
  PENDING_SHIPMENT = 'pending_shipment',
  PENDING_RECEIPT = 'pending_receipt',
  COMPLETED = 'completed',
  AFTER_SALE = 'after_sale',
  PENDING_MONTHLY = 'pending_monthly'
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  payType: 'cash' | 'monthly';
  createdAt: string;
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  type: 'discount' | 'amount';
  value: number; // 0.9 for 90% off, 10 for 10 yuan off
  minAmount: number;
  startTime: string;
  endTime: string;
  status: 'unused' | 'used' | 'expired';
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  area: string;
  detail: string;
  isDefault: boolean;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle?: string;
  linkType: 'product' | 'article' | 'miniprogram' | 'none';
  linkValue?: string;
}

export interface HomeModule {
  id: string;
  type: 'big_banner' | 'strip_banner' | 'hot_sales' | 'recommended' | 'member_benefits';
  visible: boolean;
  order: number;
}

export interface Message {
  id: string;
  title: string;
  summary: string;
  content: string;
  image?: string;
  createdAt: string;
  isRead: boolean;
}

export interface AdConfig {
  splashAd?: {
    enabled: boolean;
    image: string;
    duration: number;
    linkType: 'product' | 'article' | 'none';
    linkValue?: string;
  };
  popupAd?: {
    enabled: boolean;
    image: string;
    width: number;
    height: number;
    linkType: 'product' | 'article' | 'none';
    linkValue?: string;
  };
}
