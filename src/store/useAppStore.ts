import { create } from 'zustand';
import { User, UserGroup, CartItem, Product, SKU, Coupon, Address, Banner, HomeModule, Message, AdConfig } from '../types';

interface AppState {
  user: User | null;
  token: string | null;
  cart: CartItem[];
  coupons: Coupon[];
  addresses: Address[];
  homeModules: HomeModule[];
  bigBanners: Banner[];
  stripBanners: Banner[];
  categoryBanners: Banner[];
  categoryHeaderImages: Record<string, string>;
  messages: Message[];
  adConfig: AdConfig;
  hasShownPopup: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  addToCart: (product: Product, sku: SKU, quantity: number) => void;
  removeFromCart: (productId: string, skuId: string) => void;
  updateCartQuantity: (productId: string, skuId: string, quantity: number) => void;
  clearCart: () => void;
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  markMessageRead: (id: string) => void;
  setHasShownPopup: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: {
    id: '1',
    nickname: '李总',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    phone: '13800000000',
    groupId: UserGroup.SENIOR,
    groupName: '高级客户',
    allowMonthlyPayment: true,
    balance: 0,
    points: 1200,
    couponCount: 3
  },
  token: 'mock-token',
  cart: [],
  coupons: [
    {
      id: '1',
      title: '全场通用满100减10',
      description: '满100元可用，全场通用',
      type: 'amount',
      value: 10,
      minAmount: 100,
      startTime: '2026-03-01',
      endTime: '2026-04-30',
      status: 'unused'
    },
    {
      id: '2',
      title: '全场9折券',
      description: '无门槛，全场通用',
      type: 'discount',
      value: 0.9,
      minAmount: 0,
      startTime: '2026-03-01',
      endTime: '2026-04-30',
      status: 'unused'
    },
    {
      id: '3',
      title: '新人专享满50减20',
      description: '满50元可用，新人专享',
      type: 'amount',
      value: 20,
      minAmount: 50,
      startTime: '2026-03-01',
      endTime: '2026-04-30',
      status: 'unused'
    },
    {
      id: '4',
      title: '大额满减满500减100',
      description: '满500元可用，大额专享',
      type: 'amount',
      value: 100,
      minAmount: 500,
      startTime: '2026-03-01',
      endTime: '2026-04-30',
      status: 'unused'
    },
    {
      id: '5',
      title: '限时8折券',
      description: '满200元可用，限时折扣',
      type: 'discount',
      value: 0.8,
      minAmount: 200,
      startTime: '2026-03-01',
      endTime: '2026-04-30',
      status: 'unused'
    }
  ],
  addresses: [
    {
      id: '1',
      name: '李总',
      phone: '13800000000',
      area: '上海市 浦东新区',
      detail: '陆家嘴金融中心 100号',
      isDefault: true
    }
  ],
  homeModules: [
    { id: '1', type: 'big_banner', visible: true, order: 1 },
    { id: '2', type: 'strip_banner', visible: true, order: 2 },
    { id: '3', type: 'hot_sales', visible: true, order: 3 },
    { id: '5', type: 'member_benefits', visible: true, order: 4 },
    { id: '4', type: 'recommended', visible: true, order: 5 },
  ],
  bigBanners: [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1920&auto=format&fit=crop',
      title: '春季新品上市',
      subtitle: '耶加雪菲 · 茉莉花香系列',
      linkType: 'article',
      linkValue: '1'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1920&auto=format&fit=crop',
      title: '精品手冲咖啡',
      subtitle: '探索世界各地的风味',
      linkType: 'product',
      linkValue: '1'
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1920&auto=format&fit=crop',
      title: '咖啡器具大促',
      subtitle: '专业器具，在家享受美味',
      linkType: 'product',
      linkValue: '3'
    }
  ],
  stripBanners: [
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1200&auto=format&fit=crop',
      title: '咖啡知识百科',
      subtitle: '从种子到杯中的故事',
      linkType: 'article',
      linkValue: '3'
    }
  ],
  categoryBanners: [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
      title: '分类精选',
      linkType: 'none'
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
      title: '手冲器具',
      linkType: 'product',
      linkValue: '6'
    }
  ],
  categoryHeaderImages: {
    '咖啡豆': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
    '挂耳/即溶': 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop',
    '咖啡器具': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
    '周边礼赠': 'https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?q=80&w=800&auto=format&fit=crop'
  },
  messages: [
    {
      id: '1',
      title: '春季新品上市公告',
      summary: '耶加雪菲 · 茉莉花香系列正式上线，欢迎品鉴。',
      content: '亲爱的咖啡爱好者，我们很高兴地宣布，备受期待的春季新品——耶加雪菲 · 茉莉花香系列现已正式上线。这款咖啡选自埃塞俄比亚高海拔产区，经过精心烘焙，保留了迷人的茉莉花香和清新的柑橘酸质。快来开启你的春日味蕾之旅吧！',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
      createdAt: '2026-04-01 10:00',
      isRead: false
    },
    {
      id: '2',
      title: '会员系统升级通知',
      summary: '为了提供更好的服务，我们的会员系统进行了全面升级。',
      content: '尊敬的会员，为了给您提供更加便捷和个性化的服务，我们对会员系统进行了全面升级。现在，高级会员可以享受月结支付功能，并拥有专属的批发价格。此外，我们还增加了积分商城，您可以用积分兑换精美礼品。感谢您一直以来的支持！',
      createdAt: '2026-03-25 14:30',
      isRead: true
    },
    {
      id: '3',
      title: '咖啡冲煮指南',
      summary: '如何在家冲煮出一杯完美的咖啡？',
      content: '想要在家也享受到咖啡馆级别的美味吗？这篇指南将带你了解手冲咖啡的基本步骤和技巧。从磨豆的粗细到水温的控制，每一个细节都决定了最终的口感。跟随我们的步骤，你也能成为家庭咖啡大师。',
      image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1200&auto=format&fit=crop',
      createdAt: '2026-03-20 09:00',
      isRead: true
    }
  ],
  adConfig: {
    splashAd: {
      enabled: true,
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1080&auto=format&fit=crop',
      duration: 3,
      linkType: 'article',
      linkValue: '1'
    },
    popupAd: {
      enabled: true,
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop',
      width: 300,
      height: 400,
      linkType: 'product',
      linkValue: '2'
    }
  },
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  addToCart: (product, sku, quantity) => set((state) => {
    const existingIndex = state.cart.findIndex(item => item.productId === product.id && item.skuId === sku.id);
    if (existingIndex > -1) {
      const newCart = [...state.cart];
      newCart[existingIndex].quantity += quantity;
      return { cart: newCart };
    }
    return { cart: [...state.cart, { productId: product.id, skuId: sku.id, quantity, product, sku }] };
  }),
  removeFromCart: (productId, skuId) => set((state) => ({
    cart: state.cart.filter(item => !(item.productId === productId && item.skuId === skuId))
  })),
  updateCartQuantity: (productId, skuId, quantity) => set((state) => ({
    cart: state.cart.map(item => 
      (item.productId === productId && item.skuId === skuId) ? { ...item, quantity } : item
    )
  })),
  clearCart: () => set({ cart: [] }),
  addAddress: (address) => set((state) => ({
    addresses: [...state.addresses, address]
  })),
  updateAddress: (address) => set((state) => ({
    addresses: state.addresses.map(a => a.id === address.id ? address : a)
  })),
  removeAddress: (id) => set((state) => ({
    addresses: state.addresses.filter(a => a.id !== id)
  })),
  setDefaultAddress: (id) => set((state) => ({
    addresses: state.addresses.map(a => ({ ...a, isDefault: a.id === id }))
  })),
  markMessageRead: (id) => set((state) => ({
    messages: state.messages.map(m => m.id === id ? { ...m, isRead: true } : m)
  })),
  hasShownPopup: false,
  setHasShownPopup: (val) => set({ hasShownPopup: val }),
}));
