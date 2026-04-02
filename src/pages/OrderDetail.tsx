import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, MapPin, Package, Truck, CheckCircle2, Clock, CreditCard, Calendar, FileText, Headphones } from 'lucide-react';
import { OrderStatus } from '../types';
import { formatPrice, cn } from '../lib/utils';

const MOCK_ORDERS = [
  {
    id: 'ORD10086',
    status: OrderStatus.PENDING_PAYMENT,
    payType: 'cash',
    totalAmount: 156.00,
    subtotal: 146.00,
    shipping: 10.00,
    discount: 0,
    couponName: '',
    createdAt: '2026-04-01 10:30',
    address: { name: '张三', phone: '138****8888', area: '上海市 浦东新区', detail: '某某路某某大厦 101室' },
    items: [
      { name: '埃塞俄比亚 耶加雪菲', sku: '250g', quantity: 2, price: 78.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop' }
    ]
  },
  {
    id: 'ORD10091',
    status: OrderStatus.PENDING_PAYMENT,
    payType: 'cash',
    totalAmount: 354.00,
    subtotal: 354.00,
    shipping: 0,
    discount: 20,
    couponName: '新客优惠券',
    createdAt: '2026-04-01 11:45',
    address: { name: '张三', phone: '138****8888', area: '上海市 浦东新区', detail: '某某路某某大厦 101室' },
    items: [
      { name: '肯尼亚 AA 级', sku: '250g', quantity: 1, price: 98.00, image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=800&auto=format&fit=crop' },
      { name: '意式拼配 经典深烘', sku: '500g', quantity: 2, price: 128.00, image: 'https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800&auto=format&fit=crop' }
    ]
  }
];

export default function OrderDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const order = MOCK_ORDERS.find(o => o.id === id) || MOCK_ORDERS[0];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case OrderStatus.PENDING_PAYMENT:
        return { label: '等待付款', icon: Clock, color: 'text-red-500', desc: '请在15分钟内完成支付' };
      case OrderStatus.PENDING_SHIPMENT:
        return { label: '等待发货', icon: Package, color: 'text-coffee-primary', desc: '商家正在为您准备商品' };
      case OrderStatus.PENDING_RECEIPT:
        return { label: '待收货', icon: Truck, color: 'text-coffee-primary', desc: '商品正在配送中' };
      case OrderStatus.COMPLETED:
        return { label: '已完成', icon: CheckCircle2, color: 'text-green-500', desc: '感谢您的购买' };
      default:
        return { label: '订单处理中', icon: Clock, color: 'text-coffee-dark/40', desc: '' };
    }
  };

  const statusInfo = getStatusInfo(order.status);

  return (
    <div className="min-h-screen bg-coffee-light pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">订单详情</h1>
      </header>

      {/* Status Banner */}
      <div className="bg-white px-8 py-10 flex items-center justify-between border-b border-coffee-primary/5">
        <div>
          <h2 className={cn("text-2xl font-serif italic mb-1", statusInfo.color)}>{statusInfo.label}</h2>
          <p className="text-xs text-coffee-dark/40">{statusInfo.desc}</p>
        </div>
        <statusInfo.icon size={48} className={cn("opacity-20", statusInfo.color)} />
      </div>

      <div className="px-4 space-y-4 mt-4">
        {/* Address */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 flex items-start gap-4">
          <div className="w-10 h-10 bg-coffee-primary/10 rounded-2xl flex items-center justify-center text-coffee-primary mt-1">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">{order.address.name}</span>
              <span className="text-xs text-coffee-dark/40">{order.address.phone}</span>
            </div>
            <p className="text-xs text-coffee-dark/60 mt-1">{order.address.area} {order.address.detail}</p>
          </div>
        </div>

        {/* Product List */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5">
          <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest mb-4">商品清单</h3>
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
        </div>

        {/* Order Info */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 space-y-4">
          <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest mb-2">订单信息</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-coffee-dark/40">订单编号</span>
              <span className="font-mono">{order.id}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-coffee-dark/40">下单时间</span>
              <span>{order.createdAt}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-coffee-dark/40">支付方式</span>
              <div className="flex items-center gap-1">
                {order.payType === 'cash' ? <CreditCard size={12} /> : <Calendar size={12} />}
                <span>{order.payType === 'cash' ? '微信支付' : '月结支付'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Detail */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-coffee-dark/40">商品总额</span>
            <span className="font-medium">¥{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-coffee-dark/40">运费</span>
            <span className="font-medium">¥{formatPrice(order.shipping)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-xs">
              <div className="flex flex-col">
                <span className="text-coffee-dark/40">优惠减免</span>
                {order.couponName && <span className="text-[8px] text-coffee-dark/20 italic">({order.couponName})</span>}
              </div>
              <span className="text-red-500">-¥{formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="pt-3 mt-3 border-t border-coffee-primary/5 flex justify-between items-baseline">
            <span className="text-sm font-bold">实付金额</span>
            <span className="text-xl font-serif font-bold text-coffee-primary">¥{formatPrice(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-coffee-primary/10 px-6 h-24 safe-area-bottom flex items-center justify-end gap-3 z-40">
        <button className="px-6 py-2.5 rounded-full border border-coffee-primary/10 text-xs font-bold text-coffee-dark/60 flex items-center gap-2">
          <Headphones size={14} />
          联系客服
        </button>
        {order.status === OrderStatus.PENDING_PAYMENT ? (
          <button className="bg-coffee-primary text-white px-8 py-2.5 rounded-full text-xs font-bold shadow-lg shadow-coffee-primary/20">
            立即支付
          </button>
        ) : (
          <button className="bg-coffee-light text-coffee-primary px-8 py-2.5 rounded-full text-xs font-bold border border-coffee-primary/10">
            再次购买
          </button>
        )}
      </div>
    </div>
  );
}
