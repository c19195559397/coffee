import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Coins, Gift, ShoppingBag } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Points() {
  const navigate = useNavigate();
  const { user } = useAppStore();

  const transactions = [
    { id: '1', title: '购物获得积分', amount: 128, date: '2024-03-20 14:30', type: 'in' },
    { id: '2', title: '签到奖励', amount: 10, date: '2024-03-19 08:15', type: 'in' },
    { id: '3', title: '兑换优惠券', amount: -500, date: '2024-03-15 16:45', type: 'out' },
    { id: '4', title: '购物获得积分', amount: 88, date: '2024-03-10 10:00', type: 'in' },
  ];

  return (
    <div className="min-h-screen bg-coffee-light pb-10">
      {/* Header */}
      <div className="relative pt-16 pb-24 px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop" 
            alt="Background" 
            className="w-full h-full object-cover opacity-[0.05] scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-coffee-dark/10 to-coffee-light"></div>
        </div>

        <button onClick={() => navigate(-1)} className="text-coffee-dark/40 mb-8 relative z-10">
          <ChevronLeft size={24} />
        </button>
        <div className="relative z-10">
          <h1 className="text-4xl font-serif italic text-coffee-dark leading-tight mb-2">我的积分</h1>
          <p className="text-coffee-accent text-[10px] tracking-[0.3em] uppercase font-bold">My Points</p>
        </div>
      </div>

      {/* Points Card */}
      <div className="px-8 -mt-12 relative z-10">
        <div className="bg-coffee-dark rounded-[32px] p-8 shadow-2xl shadow-coffee-dark/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-coffee-accent/10 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-coffee-accent/60">
              <Coins size={16} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Total Points</span>
            </div>
            <div className="flex items-baseline gap-1 text-white mb-8">
              <span className="text-5xl font-serif font-bold">{user?.points || 0}</span>
              <span className="text-sm font-serif opacity-60 ml-2">Points</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="h-12 bg-coffee-accent text-coffee-dark rounded-2xl text-[10px] font-bold shadow-lg uppercase tracking-widest flex items-center justify-center gap-2">
                <Gift size={14} /> 积分商城
              </button>
              <button className="h-12 bg-white/10 text-white rounded-2xl text-[10px] font-bold border border-white/20 uppercase tracking-widest flex items-center justify-center gap-2">
                <ShoppingBag size={14} /> 赚取积分
              </button>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="mt-12">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-lg font-serif italic leading-none">积分明细</h3>
              <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-1">Points History</p>
            </div>
          </div>

          <div className="space-y-4">
            {transactions.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-sm border border-coffee-primary/5">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    t.type === 'in' ? 'bg-coffee-accent/10 text-coffee-accent' : 'bg-coffee-dark/5 text-coffee-dark/40'
                  }`}>
                    {t.type === 'in' ? <Coins size={20} /> : <Gift size={20} />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-coffee-dark">{t.title}</p>
                    <p className="text-[10px] text-coffee-dark/40 mt-1 font-mono">{t.date}</p>
                  </div>
                </div>
                <span className={`text-sm font-serif font-bold ${
                  t.type === 'in' ? 'text-coffee-accent' : 'text-coffee-dark/40'
                }`}>
                  {t.type === 'in' ? '+' : ''}{t.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
