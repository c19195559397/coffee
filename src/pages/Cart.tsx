import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Minus, Plus, ShoppingBag, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { formatPrice } from '../lib/utils';

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart } = useAppStore();

  const totalAmount = cart.reduce((sum, item) => sum + item.sku.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-coffee-light px-10 text-center">
        <div className="w-24 h-24 bg-coffee-cream rounded-full flex items-center justify-center mb-6 shadow-inner">
          <ShoppingBag size={40} className="text-coffee-primary/20" />
        </div>
        <h2 className="text-xl font-serif italic mb-2">购物车空空如也</h2>
        <p className="text-xs text-coffee-dark/40 mb-8 leading-relaxed">
          似乎你还没有发现心仪的咖啡豆，快去商城逛逛吧。
        </p>
        <button 
          onClick={() => navigate('/category')}
          className="bg-coffee-primary text-white px-10 py-3 rounded-full text-sm font-bold shadow-lg shadow-coffee-primary/20"
        >
          去逛逛
        </button>
      </div>
    );
  }

  return (
    <div className="pb-32 bg-coffee-light min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-6 py-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-serif italic leading-none">购物车</h1>
          <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-2">Shopping Cart</p>
        </div>
        <span className="text-xs text-coffee-dark/40">共 {cart.length} 件商品</span>
      </header>

      {/* List */}
      <div className="px-4 space-y-4 mt-4">
        <AnimatePresence initial={false}>
          {cart.map((item) => (
            <motion.div
              key={`${item.productId}-${item.skuId}`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-white rounded-3xl p-4 flex gap-4 shadow-sm border border-coffee-primary/5 relative group"
            >
              <img src={item.product.image} alt={item.product.name} className="w-24 h-24 rounded-2xl object-cover shadow-sm" />
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <h4 className="text-sm font-medium line-clamp-1">{item.product.name}</h4>
                  <p className="text-[10px] text-coffee-dark/40 mt-1">规格: {item.sku.name}</p>
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-coffee-primary font-serif font-bold text-base">¥{formatPrice(item.sku.price)}</span>
                  <div className="flex items-center gap-3 bg-coffee-light rounded-full p-1 border border-coffee-primary/5">
                    <button 
                      onClick={() => updateCartQuantity(item.productId, item.skuId, Math.max(1, item.quantity - 1))}
                      className="w-6 h-6 flex items-center justify-center text-coffee-dark/40"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateCartQuantity(item.productId, item.skuId, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center text-coffee-primary"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(item.productId, item.skuId)}
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-50 text-red-500 rounded-full flex items-center justify-center shadow-sm border border-red-100 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Summary */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-4 z-40">
        <div className="bg-coffee-dark rounded-[32px] p-6 shadow-2xl flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-coffee-light/40 uppercase tracking-widest">合计金额</span>
            <span className="text-white font-serif font-bold text-2xl">¥{formatPrice(totalAmount)}</span>
          </div>
          <button 
            onClick={() => navigate('/order-confirm')}
            className="bg-coffee-accent text-coffee-dark px-8 py-3 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg shadow-coffee-accent/20"
          >
            去结算 <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
