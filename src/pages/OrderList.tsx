import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ShoppingBag, Clock, CheckCircle2, Truck, RotateCcw, CreditCard, Calendar, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { OrderStatus } from '../types';
import { formatPrice, cn } from '../lib/utils';

const TABS = [
  { name: '全部', status: 'all' },
  { name: '待付款', status: OrderStatus.PENDING_PAYMENT },
  { name: '待发货', status: OrderStatus.PENDING_SHIPMENT },
  { name: '待收货', status: OrderStatus.PENDING_RECEIPT },
  { name: '已完成', status: OrderStatus.COMPLETED },
];

const MOCK_ORDERS = [
  {
    id: 'ORD10086',
    status: OrderStatus.PENDING_PAYMENT,
    payType: 'cash',
    totalAmount: 156.00,
    createdAt: '2026-04-01 10:30',
    items: [
      { name: '埃塞俄比亚 耶加雪菲', sku: '250g', quantity: 2, price: 78.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10087',
    status: OrderStatus.PENDING_SHIPMENT,
    payType: 'monthly',
    totalAmount: 296.00,
    createdAt: '2026-03-31 15:20',
    items: [
      { name: '意式拼配 经典深烘', sku: '1kg', quantity: 2, price: 148.00, image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10091',
    status: OrderStatus.PENDING_PAYMENT,
    payType: 'cash',
    totalAmount: 354.00,
    createdAt: '2026-04-01 11:45',
    items: [
      { name: '肯尼亚 AA 级', sku: '250g', quantity: 1, price: 98.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop' },
      { name: '意式拼配 经典深烘', sku: '500g', quantity: 2, price: 128.00, image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10088',
    status: OrderStatus.PENDING_SHIPMENT,
    payType: 'cash',
    totalAmount: 128.00,
    createdAt: '2026-03-30 09:15',
    items: [
      { name: '手摇 磨豆机', sku: '银色', quantity: 1, price: 128.00, image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10089',
    status: OrderStatus.PENDING_RECEIPT,
    payType: 'monthly',
    totalAmount: 68.00,
    createdAt: '2026-03-28 16:45',
    items: [
      { name: '法压壶 600ml', sku: '黑色', quantity: 1, price: 68.00, image: 'https://images.unsplash.com/photo-1544787210-2827443cb39b?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10090',
    status: OrderStatus.COMPLETED,
    payType: 'cash',
    totalAmount: 100.00,
    createdAt: '2026-03-25 10:00',
    items: [
      { name: '咖啡 徽章套装', sku: '一套4枚', quantity: 4, price: 25.00, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop' }
    ]
  }
];

export default function OrderList() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppStore();
  const [activeTab, setActiveTab] = useState(location.state?.status || 'all');
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [payType, setPayType] = useState<'cash' | 'monthly'>('cash');

  const filteredOrders = activeTab === 'all' 
    ? MOCK_ORDERS 
    : MOCK_ORDERS.filter(o => o.status === activeTab);

  const getStatusLabel = (status: string, payType: string) => {
    if (status === OrderStatus.PENDING_MONTHLY) return '待月结';
    if (status === OrderStatus.PENDING_PAYMENT) return '待付款';
    if (status === OrderStatus.PENDING_SHIPMENT) return '待发货';
    if (status === OrderStatus.PENDING_RECEIPT) return '待收货';
    if (status === OrderStatus.COMPLETED) return '已完成';
    return '未知状态';
  };

  const handlePay = (orderId: string) => {
    setSelectedOrderId(orderId);
    setShowPayModal(true);
  };

  const confirmPay = () => {
    alert(payType === 'cash' ? '正在跳转微信支付...' : '已确认月结支付');
    setShowPayModal(false);
    setTimeout(() => {
      alert('支付成功');
      navigate('/order-list', { replace: true });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-coffee-light pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md">
        <div className="px-4 py-4 flex items-center">
          <button onClick={() => navigate('/profile')} className="p-2 -ml-2">
            <ChevronLeft size={24} />
          </button>
          <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">我的订单</h1>
        </div>
        <div className="flex justify-around border-b border-coffee-primary/5">
          {TABS.map((tab) => (
            <button
              key={tab.status}
              onClick={() => setActiveTab(tab.status)}
              className={cn(
                "py-3 text-xs transition-all relative",
                activeTab === tab.status ? "text-coffee-primary font-bold" : "text-coffee-dark/40"
              )}
            >
              {tab.name}
              {activeTab === tab.status && (
                <motion.div layoutId="orderTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-coffee-primary" />
              )}
            </button>
          ))}
        </div>
      </header>

      {/* List */}
      <div className="px-4 mt-4 space-y-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-coffee-primary/5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-coffee-dark/40 font-mono">{order.id}</span>
                  <div className={cn(
                    "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider",
                    order.payType === 'monthly' ? "bg-coffee-accent/10 text-coffee-accent" : "bg-blue-50 text-blue-500"
                  )}>
                    {order.payType === 'monthly' ? '月结' : '现金'}
                  </div>
                </div>
                <span className={cn(
                  "text-[10px] font-bold",
                  order.status === OrderStatus.PENDING_PAYMENT ? "text-red-500" : "text-coffee-primary"
                )}>
                  {getStatusLabel(order.status, order.payType)}
                </span>
              </div>

              <div className="space-y-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1 flex flex-col justify-between py-0.5">
                      <h4 className="text-xs font-medium line-clamp-1">{item.name}</h4>
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] text-coffee-dark/40">规格: {item.sku} x{item.quantity}</span>
                        <span className="text-sm font-serif font-bold">¥{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-coffee-primary/5 flex justify-between items-center">
                <span className="text-[10px] text-coffee-dark/20">{order.createdAt}</span>
                <div className="flex gap-2">
                  {order.status === OrderStatus.PENDING_PAYMENT && (
                    <button 
                      onClick={() => handlePay(order.id)}
                      className="px-4 py-1.5 bg-coffee-primary text-white rounded-full text-[10px] font-bold shadow-md shadow-coffee-primary/10"
                    >
                      去支付
                    </button>
                  )}
                  <button 
                    onClick={() => navigate(`/order-detail/${order.id}`)}
                    className="px-4 py-1.5 bg-coffee-light text-coffee-dark/60 rounded-full text-[10px] font-bold border border-coffee-primary/5"
                  >
                    查看详情
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <ShoppingBag size={48} />
            <p className="text-xs mt-4">暂无订单</p>
          </div>
        )}
      </div>

      {/* Payment Selection Modal */}
      <AnimatePresence>
        {showPayModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPayModal(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] p-8 safe-area-bottom"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">选择支付方式</h3>
                <button onClick={() => setShowPayModal(false)} className="text-coffee-dark/20">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-3 mb-8">
                <button 
                  onClick={() => setPayType('cash')}
                  className={cn(
                    "w-full flex items-center justify-between p-4 rounded-2xl border transition-all",
                    payType === 'cash' ? "border-coffee-primary bg-coffee-primary/5" : "border-transparent bg-coffee-light"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard size={20} className={payType === 'cash' ? "text-coffee-primary" : "text-coffee-dark/40"} />
                    <span className={cn("text-sm font-medium", payType === 'cash' ? "text-coffee-primary" : "text-coffee-dark/60")}>微信支付</span>
                  </div>
                  {payType === 'cash' && <CheckCircle2 size={18} className="text-coffee-primary" />}
                </button>

                {user?.allowMonthlyPayment && (
                  <button 
                    onClick={() => setPayType('monthly')}
                    className={cn(
                      "w-full flex items-center justify-between p-4 rounded-2xl border transition-all",
                      payType === 'monthly' ? "border-coffee-primary bg-coffee-primary/5" : "border-transparent bg-coffee-light"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Calendar size={20} className={payType === 'monthly' ? "text-coffee-primary" : "text-coffee-dark/40"} />
                      <div className="text-left">
                        <span className={cn("text-sm font-medium block", payType === 'monthly' ? "text-coffee-primary" : "text-coffee-dark/60")}>月结支付</span>
                        <span className="text-[10px] text-coffee-dark/40">高级客户专享权益</span>
                      </div>
                    </div>
                    {payType === 'monthly' && <CheckCircle2 size={18} className="text-coffee-primary" />}
                  </button>
                )}
              </div>

              <button 
                onClick={confirmPay}
                className="w-full h-14 bg-coffee-primary text-white rounded-full text-base font-bold shadow-xl shadow-coffee-primary/20"
              >
                确认支付
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
