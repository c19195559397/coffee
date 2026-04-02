import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Ticket, CheckCircle2, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAppStore } from '../store/useAppStore';

export default function Coupons() {
  const navigate = useNavigate();
  const { coupons } = useAppStore();
  const [activeTab, setActiveTab] = useState<'unused' | 'used' | 'expired'>('unused');

  const filteredCoupons = coupons.filter(c => c.status === activeTab);

  const stats = [
    { label: '未使用', value: coupons.filter(c => c.status === 'unused').length },
    { label: '已使用', value: coupons.filter(c => c.status === 'used').length },
    { label: '已过期', value: coupons.filter(c => c.status === 'expired').length },
  ];

  return (
    <div className="min-h-screen bg-coffee-light pb-10">
      {/* Header */}
      <div className="relative pt-16 pb-32 px-8 overflow-hidden bg-coffee-dark">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-coffee-dark/80"></div>
        </div>

        <button onClick={() => navigate(-1)} className="text-white/60 mb-8 relative z-10">
          <ChevronLeft size={24} />
        </button>
        <div className="relative z-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-serif italic text-white leading-tight mb-2">我的优惠券</h1>
            <p className="text-coffee-accent text-[10px] tracking-[0.3em] uppercase font-bold">My Coupons</p>
          </div>
          <div className="text-right">
            <div className="text-white font-serif text-4xl font-bold">{coupons.length}</div>
            <div className="text-white/40 text-[10px] uppercase tracking-widest">Total Coupons</div>
          </div>
        </div>
      </div>

      {/* Stats Card */}
      <div className="px-6 -mt-16 relative z-20">
        <div className="bg-white rounded-[40px] p-8 shadow-2xl shadow-coffee-dark/10 flex justify-between items-center border border-coffee-primary/5">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center flex-1">
              <span className="text-2xl font-serif font-bold text-coffee-dark">{stat.value}</span>
              <span className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-8 mt-10 relative z-10">
        <div className="flex gap-8 mb-10 border-b border-coffee-primary/10">
          {[
            { id: 'unused', name: '未使用' },
            { id: 'used', name: '已使用' },
            { id: 'expired', name: '已过期' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative",
                activeTab === tab.id ? "text-coffee-primary" : "text-coffee-dark/40"
              )}
            >
              {tab.name}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeCouponTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-coffee-primary"
                />
              )}
            </button>
          ))}
        </div>

        {/* Coupon List */}
        <div className="space-y-6">
          {filteredCoupons.map((coupon) => (
            <div 
              key={coupon.id}
              className={cn(
                "bg-white rounded-3xl overflow-hidden shadow-sm border border-coffee-primary/5 flex relative",
                activeTab !== 'unused' && "opacity-60 grayscale"
              )}
            >
              <div className="w-24 bg-coffee-primary/5 flex flex-col items-center justify-center py-6 border-r border-dashed border-coffee-primary/20">
                <div className="flex items-baseline text-coffee-primary">
                  {coupon.type === 'amount' ? (
                    <>
                      <span className="text-xs font-serif">¥</span>
                      <span className="text-3xl font-serif font-bold">{coupon.value}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-3xl font-serif font-bold">{coupon.value * 10}</span>
                      <span className="text-xs font-serif">折</span>
                    </>
                  )}
                </div>
                <span className="text-[8px] text-coffee-dark/40 mt-1">
                  {coupon.minAmount > 0 ? `满${coupon.minAmount}可用` : '无门槛'}
                </span>
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-coffee-dark mb-1">{coupon.title}</h4>
                  <p className="text-[9px] text-coffee-dark/40">{coupon.description}</p>
                  <p className="text-[9px] text-coffee-dark/40 mt-1">有效期至：{coupon.endTime}</p>
                </div>
                <div className="flex justify-end">
                  {activeTab === 'unused' ? (
                    <button 
                      onClick={() => navigate('/category')}
                      className="text-[10px] text-coffee-accent font-bold uppercase tracking-widest border border-coffee-accent px-4 py-1 rounded-full"
                    >
                      立即使用
                    </button>
                  ) : (
                    <div className="text-coffee-dark/20">
                      {activeTab === 'used' ? <CheckCircle2 size={20} /> : <span className="text-[10px] uppercase font-bold">Expired</span>}
                    </div>
                  )}
                </div>
              </div>
              {/* Punch holes */}
              <div className="absolute left-24 top-0 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-coffee-light rounded-full"></div>
              <div className="absolute left-24 bottom-0 -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-coffee-light rounded-full"></div>
            </div>
          ))}
          {filteredCoupons.length === 0 && (
            <div className="text-center py-20">
              <Ticket size={48} className="mx-auto text-coffee-dark/10 mb-4" />
              <p className="text-xs text-coffee-dark/40">暂无相关优惠券</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
