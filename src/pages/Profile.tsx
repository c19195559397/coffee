import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Settings, 
  ChevronRight, 
  Wallet, 
  Coins, 
  Ticket,
  Package,
  Truck,
  CheckCircle,
  RotateCcw,
  MapPin,
  FileText,
  UserPlus,
  Headphones,
  Crown,
  LogOut
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../lib/utils';

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAppStore();

  const orderStats = [
    { name: '待付款', icon: Wallet, status: 'pending_payment', count: 2 },
    { name: '待发货', icon: Package, status: 'pending_shipment', count: 1 },
    { name: '待收货', icon: Truck, status: 'pending_receipt', count: 0 },
    { name: '已完成', icon: CheckCircle, status: 'completed', count: 12 },
    { name: '售后', icon: RotateCcw, status: 'after_sale', count: 0 },
  ];

  const menuItems = [
    { name: '收货地址', icon: MapPin, path: '/address', desc: '管理配送地址' },
    { name: '我的发票', icon: FileText, path: '/invoice', desc: '开票历史与抬头' },
    { name: '会员中心', icon: Crown, path: '/member-apply', desc: '专享权益与月结', highlight: !user?.allowMonthlyPayment },
    { name: '联系客服', icon: Headphones, path: '/customer-service', desc: '在线咨询与反馈' },
  ];

  return (
    <div className="pb-24 bg-[#F8F9FA] min-h-screen">
      {/* New Header Style: Immersive with Background Image */}
      <div className="relative pt-16 pb-12 px-6 rounded-b-[40px] overflow-hidden shadow-lg">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1920&auto=format&fit=crop" 
            alt="Coffee Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/80 backdrop-blur-[2px]"></div>
        </div>

        {/* User Info Section */}
        <div className="relative z-10 flex items-center gap-4 mb-10">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-2 border-coffee-primary/20 p-1 bg-white/10 backdrop-blur-md shadow-xl">
              <img src={user?.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            </div>
            {user?.allowMonthlyPayment && (
              <div className="absolute -bottom-1 -right-1 bg-coffee-accent text-white p-1.5 rounded-full border-2 border-coffee-dark shadow-lg">
                <Crown size={12} />
              </div>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-serif font-bold text-coffee-dark drop-shadow-sm">{user?.nickname}</h1>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="text-[10px] bg-coffee-accent text-coffee-dark px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm">
                {user?.groupName}
              </span>
              <span className="text-[10px] text-coffee-dark/60 font-mono tracking-wider">{user?.phone}</span>
            </div>
          </div>
          {/* <button className="p-2.5 bg-white/10 backdrop-blur-md rounded-2xl text-coffee-dark/80 hover:text-coffee-dark hover:bg-white/20 transition-all border border-coffee-primary/10">
            <Settings size={20} />
          </button> */}
        </div>

        {/* Assets Row - Glassmorphism Style */}
        <div className="grid grid-cols-3 gap-3 relative z-10">
          <div 
            onClick={() => navigate('/balance')}
            className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 flex flex-col items-center cursor-pointer hover:bg-white/60 transition-all border border-white/20 shadow-lg group"
          >
            <span className="text-lg font-serif font-bold text-coffee-dark group-hover:scale-110 transition-transform">¥{user?.balance}</span>
            <span className="text-[9px] text-coffee-dark/50 font-medium mt-1 uppercase tracking-widest">账户余额</span>
          </div>
          <div 
            onClick={() => navigate('/points')}
            className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 flex flex-col items-center cursor-pointer hover:bg-white/60 transition-all border border-white/20 shadow-lg group"
          >
            <span className="text-lg font-serif font-bold text-coffee-dark group-hover:scale-110 transition-transform">{user?.points}</span>
            <span className="text-[9px] text-coffee-dark/50 font-medium mt-1 uppercase tracking-widest">当前积分</span>
          </div>
          <div 
            onClick={() => navigate('/coupons')}
            className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 flex flex-col items-center cursor-pointer hover:bg-white/60 transition-all border border-white/20 shadow-lg group"
          >
            <span className="text-lg font-serif font-bold text-coffee-dark group-hover:scale-110 transition-transform">{user?.couponCount}</span>
            <span className="text-[9px] text-coffee-dark/50 font-medium mt-1 uppercase tracking-widest">优惠券</span>
          </div>
        </div>
      </div>

      {/* Order Management Card */}
      <div className="px-6 -mt-4 relative z-10">
        <div className="bg-white rounded-[32px] p-6 shadow-xl shadow-black/5 border border-coffee-primary/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-coffee-dark">我的订单</h3>
            <button 
              onClick={() => navigate('/order-list')}
              className="text-[10px] text-coffee-dark/40 flex items-center gap-1"
            >
              全部订单 <ChevronRight size={12} />
            </button>
          </div>
          
          <div className="flex justify-between">
            {orderStats.map((stat) => (
              <button 
                key={stat.name}
                onClick={() => navigate('/order-list', { state: { status: stat.status } })}
                className="flex flex-col items-center gap-2 relative group"
              >
                <div className="w-10 h-10 flex items-center justify-center text-coffee-dark/40 group-hover:text-coffee-primary transition-colors">
                  <stat.icon size={22} strokeWidth={1.5} />
                </div>
                <span className="text-[9px] text-coffee-dark/60 font-medium">{stat.name}</span>
                {stat.count > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full border border-white">
                    {stat.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Membership Section - Gradient Background */}
      {!user?.allowMonthlyPayment && (
        <div className="px-6 mt-6">
          <div 
            onClick={() => navigate('/member-apply')}
            className="bg-gradient-to-br from-coffee-dark to-[#2A1810] rounded-[32px] p-6 flex items-center justify-between shadow-lg shadow-coffee-dark/10 cursor-pointer overflow-hidden relative group"
          >
            <div className="absolute right-0 top-0 w-32 h-32 bg-coffee-accent/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="relative z-10">
              <h4 className="text-coffee-accent text-sm font-bold mb-1">开通高级会员</h4>
              <p className="text-white/40 text-[10px]">享月结支付、专属批发价等 8 项权益</p>
            </div>
            <div className="w-10 h-10 bg-coffee-accent rounded-full flex items-center justify-center text-coffee-dark shadow-lg group-hover:scale-110 transition-transform">
              <ChevronRight size={20} />
            </div>
          </div>
        </div>
      )}

      {/* Menu Grid - Subtle Tinted Backgrounds */}
      <div className="px-6 mt-6 grid grid-cols-2 gap-4">
        {menuItems.map((item, idx) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={cn(
              "rounded-[28px] p-5 flex flex-col items-start gap-3 shadow-sm border border-transparent text-left group transition-all",
              idx === 0 ? "bg-emerald-50/50 hover:bg-emerald-50 border-emerald-100/20" :
              idx === 1 ? "bg-amber-50/50 hover:bg-amber-50 border-amber-100/20" :
              idx === 2 ? "bg-indigo-50/50 hover:bg-indigo-50 border-indigo-100/20" :
              "bg-rose-50/50 hover:bg-rose-50 border-rose-100/20"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-2xl flex items-center justify-center transition-colors",
              idx === 0 ? "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white" :
              idx === 1 ? "bg-amber-100 text-amber-600 group-hover:bg-amber-600 group-hover:text-white" :
              idx === 2 ? "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white" :
              "bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white"
            )}>
              <item.icon size={20} />
            </div>
            <div>
              <span className="text-xs font-bold text-coffee-dark block">{item.name}</span>
              <span className="text-[9px] text-coffee-dark/40 mt-0.5 block">{item.desc}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Logout & Version */}
      <div className="px-6 mt-10 mb-10 space-y-6">
        <button className="w-full h-14 bg-white text-red-400 rounded-[28px] text-xs font-bold border border-red-50/50 shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
          <LogOut size={16} /> 退出登录
        </button>
        
        <div className="text-center">
          <p className="text-[9px] text-coffee-dark/20 uppercase tracking-[0.3em] font-medium">XX Coffee Mall v1.0.5</p>
        </div>
      </div>
    </div>
  );
}
