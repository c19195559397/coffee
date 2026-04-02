import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Share2, 
  Heart, 
  MessageSquare, 
  ShoppingCart, 
  Plus, 
  Minus,
  X
} from 'lucide-react';
import { productService } from '../services/productService';
import { Product, SKU } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { useAppStore } from '../store/useAppStore';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useAppStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSkuPopup, setShowSkuPopup] = useState(false);
  const [selectedSku, setSelectedSku] = useState<SKU | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [actionType, setActionType] = useState<'cart' | 'buy'>('cart');

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (id) {
      productService.getProductById(id).then(res => {
        if (res) {
          setProduct(res);
          // If only one SKU, select it by default. Otherwise, let user choose.
          if (res.skus.length === 1) {
            setSelectedSku(res.skus[0]);
          } else {
            setSelectedSku(null);
          }
        }
        setLoading(false);
      });
    }
  }, [id]);

  if (loading || !product) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      }).catch(() => {
        alert('分享链接已复制到剪贴板');
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('分享链接已复制到剪贴板');
    }
  };

  const handleConfirm = () => {
    if (!selectedSku) {
      alert('请先选择商品规格');
      return;
    }
    if (actionType === 'cart') {
      addToCart(product, selectedSku, quantity);
      setShowSkuPopup(false);
      alert('已加入购物车');
    } else {
      // Navigate to order confirm with item
      navigate('/order-confirm', { state: { items: [{ product, sku: selectedSku, quantity }] } });
    }
  };

  return (
    <div className="pb-20 bg-coffee-light min-h-screen">
      {/* Top Nav */}
      <div className="fixed top-0 left-0 right-0 z-40 px-4 py-4 flex justify-between items-center pointer-events-none">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm pointer-events-auto"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button 
            onClick={handleShare}
            className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm"
          >
            <Share2 size={18} />
          </button>
          <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm">
            <Heart size={18} />
          </button>
        </div>
      </div>

      {/* Banner Carousel */}
      <div className="h-[400px] relative overflow-hidden bg-coffee-cream/20">
        <motion.div 
          className="flex h-full cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(_, info) => {
            const swipeThreshold = 50;
            if (info.offset.x < -swipeThreshold && currentImageIndex < product.images.length - 1) {
              setCurrentImageIndex(prev => prev + 1);
            } else if (info.offset.x > swipeThreshold && currentImageIndex > 0) {
              setCurrentImageIndex(prev => prev - 1);
            }
          }}
          animate={{ x: `-${currentImageIndex * 100}%` }}
          transition={{ type: 'spring', damping: 30, stiffness: 200 }}
        >
          {product.images.map((img, idx) => (
            <div key={idx} className="w-full h-full flex-shrink-0">
              <img 
                src={img} 
                alt={`${product.name}-${idx}`} 
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
          ))}
        </motion.div>
        
        {/* Indicators */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2 z-20 pointer-events-none">
          {product.images.map((_, idx) => (
            <div 
              key={idx}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                currentImageIndex === idx ? "w-6 bg-coffee-primary" : "w-2 bg-coffee-primary/20"
              )}
            />
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-coffee-light to-transparent z-20 pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-coffee-primary/5">
          <div className="flex flex-col gap-4 mb-4">
            <div className="flex justify-between items-start gap-4">
              <h1 className="text-2xl font-serif font-bold text-coffee-dark flex-1 break-words leading-tight">
                {product.name}
              </h1>
              <div className="text-right flex-shrink-0">
                <div className="text-coffee-primary font-serif font-bold text-2xl">¥{formatPrice(selectedSku?.price || product.price)}</div>
                <div className="text-coffee-dark/20 text-[10px] line-through">¥{formatPrice(product.originalPrice)}</div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] text-coffee-dark/40 uppercase tracking-wider">{product.subCategory}</span>
              {product.tags?.map((tag, idx) => (
                <span 
                  key={idx}
                  className={cn(
                    "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider",
                    tag === '热卖' ? "bg-red-100 text-red-600" :
                    tag === '新品' ? "bg-green-100 text-green-600" :
                    tag === '爆款' ? "bg-orange-100 text-orange-600" :
                    tag === '促销' ? "bg-blue-100 text-blue-600" :
                    "bg-coffee-cream text-coffee-primary"
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm text-coffee-dark/60 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center gap-6 py-4 border-y border-coffee-primary/5">
            <div className="flex flex-col">
              <span className="text-[10px] text-coffee-dark/40 uppercase tracking-wider">月销量</span>
              <span className="text-sm font-bold">{product.sales}+</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-coffee-dark/40 uppercase tracking-wider">库存</span>
              <span className="text-sm font-bold">{selectedSku?.stock || product.stock}</span>
            </div>
          </div>
        </div>

        {/* Detail Content */}
        <div className="mt-6 bg-white rounded-3xl p-6 shadow-sm border border-coffee-primary/5">
          <h3 className="text-sm font-serif font-bold mb-4 flex items-center gap-2">
            <div className="w-1 h-4 bg-coffee-primary rounded-full"></div>
            商品详情
          </h3>
          <div className="space-y-4">
            <img src={product.images[1] || product.image} alt="Detail" className="w-full rounded-xl" />
            <p className="text-xs text-coffee-dark/60 leading-loose">
              这款咖啡豆产自埃塞俄比亚核心产区，经过严格的水洗处理工艺，保留了最纯粹的地域风味。中浅度烘焙使其呈现出迷人的茉莉花香与清新的柑橘酸质，口感干净，回甘悠长。
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-coffee-primary/10 px-4 h-20 safe-area-bottom flex items-center gap-4 z-40">
        <div className="flex gap-4 px-2">
          {/* <button className="flex flex-col items-center text-coffee-dark/60">
            <MessageSquare size={20} />
            <span className="text-[10px] mt-1">客服</span>
          </button> */}
          <button 
            onClick={() => navigate('/cart')}
            className="flex flex-col items-center text-coffee-dark/60"
          >
            <ShoppingCart size={20} />
            <span className="text-[10px] mt-1">购物车</span>
          </button>
        </div>
        <div className="flex-1 flex gap-2">
          <button 
            onClick={() => { setActionType('cart'); setShowSkuPopup(true); }}
            className="flex-1 h-11 bg-coffee-primary/10 text-coffee-primary rounded-full text-sm font-bold"
          >
            加入购物车
          </button>
          <button 
            onClick={() => { setActionType('buy'); setShowSkuPopup(true); }}
            className="flex-1 h-11 bg-coffee-primary text-white rounded-full text-sm font-bold shadow-lg shadow-coffee-primary/20"
          >
            立即购买
          </button>
        </div>
      </div>

      {/* SKU Popup */}
      <AnimatePresence>
        {showSkuPopup && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSkuPopup(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] p-8 safe-area-bottom"
            >
              <button 
                onClick={() => setShowSkuPopup(false)}
                className="absolute top-6 right-6 text-coffee-dark/20"
              >
                <X size={24} />
              </button>

              <div className="flex gap-4 mb-8">
                <img src={product.image} alt="SKU" className="w-24 h-24 rounded-2xl object-cover shadow-md" />
                <div className="flex flex-col justify-end">
                  <div className="text-coffee-primary font-serif font-bold text-2xl">¥{formatPrice(selectedSku?.price || product.price)}</div>
                  <div className="text-xs text-coffee-dark/40 mt-1">
                    {selectedSku ? `已选: ${selectedSku.name}` : '请选择规格'}
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest mb-4">规格选择</h4>
                <div className="flex flex-wrap gap-3">
                  {product.skus.map((sku) => (
                    <button
                      key={sku.id}
                      onClick={() => setSelectedSku(sku)}
                      className={cn(
                        "px-6 py-2.5 rounded-full text-xs font-medium transition-all",
                        selectedSku?.id === sku.id 
                          ? "bg-coffee-primary text-white shadow-lg shadow-coffee-primary/20" 
                          : "bg-coffee-light text-coffee-dark/60 border border-coffee-primary/5"
                      )}
                    >
                      {sku.name}
                    </button>
                  ))}
                </div>
              </div>

              {selectedSku && (
                <div className="flex items-center justify-between mb-10">
                  <h4 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest">购买数量</h4>
                  <div className="flex items-center gap-4 bg-coffee-light rounded-full p-1 border border-coffee-primary/5">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center text-coffee-dark/40"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-coffee-primary"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              )}

              <button 
                onClick={handleConfirm}
                className="w-full h-14 bg-coffee-primary text-white rounded-full text-base font-bold shadow-xl shadow-coffee-primary/20"
              >
                确定
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
