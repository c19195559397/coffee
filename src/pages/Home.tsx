import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Bell, ChevronRight, ShoppingBag, LayoutGrid, List, Square, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon, X } from 'lucide-react';
import { productService } from '../services/productService';
import { Product, Banner } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { useAppStore } from '../store/useAppStore';

export default function Home() {
  const navigate = useNavigate();
  const { homeModules, bigBanners, stripBanners, adConfig, messages, hasShownPopup, setHasShownPopup } = useAppStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list' | 'full'>('grid');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  
  const [currentBanner, setCurrentBanner] = useState(0);
  const [showPopupAd, setShowPopupAd] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    productService.getProducts().then(res => {
      setProducts(res);
      setLoading(false);
    });

    // Show popup ad after a short delay if not shown yet
    const timer = setTimeout(() => {
      if (adConfig.popupAd?.enabled && !hasShownPopup) {
        setShowPopupAd(true);
        setHasShownPopup(true);
      }
    }, 1000);

    // Banner rotation
    const bannerTimer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % bigBanners.length);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(bannerTimer);
    };
  }, [bigBanners.length, adConfig.popupAd?.enabled]);

  useEffect(() => {
    setUnreadCount(messages.filter(m => !m.isRead).length);
  }, [messages]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const toggleLayout = () => {
    if (layoutMode === 'grid') setLayoutMode('list');
    else if (layoutMode === 'list') setLayoutMode('full');
    else setLayoutMode('grid');
  };

  const handleBannerClick = (banner: Banner) => {
    if (banner.linkType === 'product') navigate(`/product/${banner.linkValue}`);
    else if (banner.linkType === 'article') navigate(`/message-detail/${banner.linkValue}`);
  };

  const renderModule = (moduleType: string) => {
    switch (moduleType) {
      case 'big_banner':
        return (
          <section key="big_banner" className="relative h-[400px] w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBanner}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
                onClick={() => handleBannerClick(bigBanners[currentBanner])}
              >
                <img 
                  src={bigBanners[currentBanner].image} 
                  alt={bigBanners[currentBanner].title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 flex flex-col justify-end px-8 pb-16">
                  <motion.h2 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-white text-3xl font-serif italic mb-2"
                  >
                    {bigBanners[currentBanner].title}
                  </motion.h2>
                  <motion.p 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-coffee-accent text-sm mb-4"
                  >
                    {bigBanners[currentBanner].subtitle}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Banner Indicators */}
            <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2 z-10">
              {bigBanners.map((_, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "h-1 rounded-full transition-all duration-300",
                    currentBanner === idx ? "w-6 bg-coffee-accent" : "w-2 bg-white/40"
                  )}
                />
              ))}
            </div>
          </section>
        );

      case 'strip_banner':
        return (
          <section key="strip_banner" className="px-4 mt-6 space-y-4">
            {stripBanners.map((banner) => (
              <div 
                key={banner.id}
                onClick={() => handleBannerClick(banner)}
                className="relative h-28 rounded-2xl overflow-hidden shadow-md group cursor-pointer"
              >
                <img 
                  src={banner.image} 
                  alt={banner.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 flex flex-col justify-center px-6">
                  <h3 className="text-white text-lg font-serif italic">{banner.title}</h3>
                  <p className="text-white/70 text-[10px] mt-1">{banner.subtitle}</p>
                </div>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                  <ChevronRight size={16} />
                </div>
              </div>
            ))}
          </section>
        );

      case 'hot_sales':
        return (
          <section key="hot_sales" className="mt-8 relative group">
            <div className="px-4 flex justify-between items-end mb-4">
              <div>
                <h3 className="text-lg font-serif italic leading-none">热卖单品</h3>
                <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-1">Hot Sellers</p>
              </div>
              <button className="text-coffee-accent text-xs flex items-center gap-0.5">
                查看全部 <ChevronRight size={14} />
              </button>
            </div>
            
            <AnimatePresence>
              {showLeftArrow && (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: [0.4, 1, 0.4], x: [0, -6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  exit={{ opacity: 0 }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg text-coffee-primary pointer-events-none"
                >
                  <ChevronLeftIcon size={16} />
                </motion.div>
              )}
              {showRightArrow && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: [0.4, 1, 0.4], x: [0, 6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  exit={{ opacity: 0 }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg text-coffee-primary pointer-events-none"
                >
                  <ChevronRightIcon size={16} />
                </motion.div>
              )}
            </AnimatePresence>

            <div 
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-4 overflow-x-auto px-4 pb-4 scrollbar-thin"
            >
              {products.slice(0, 6).map((product) => (
                <motion.div 
                  key={product.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="flex-shrink-0 w-40 bg-white rounded-xl overflow-hidden shadow-sm border border-coffee-primary/5"
                >
                  <div className="h-32 relative">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 bg-coffee-dark/40 backdrop-blur-sm text-white text-[8px] px-2 py-0.5 rounded-full">
                      已售 {product.sales}
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-medium truncate mb-1">{product.name}</h4>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {product.tags?.slice(0, 2).map((tag, idx) => (
                        <span 
                          key={idx}
                          className={cn(
                            "px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider",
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
                    <div className="flex items-center justify-between">
                      <span className="text-coffee-primary font-serif font-bold text-sm">¥{formatPrice(product.price)}</span>
                      <button className="w-6 h-6 bg-coffee-primary text-white rounded-full flex items-center justify-center">
                        <ShoppingBag size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        );

      case 'member_benefits':
        const benefitBanner = stripBanners.find(b => b.title.includes('会员专属权益')) || stripBanners[0];
        return (
          <section key="member_benefits" className="px-4 mt-6">
            <div 
              onClick={() => handleBannerClick(benefitBanner)}
              className="relative h-32 rounded-2xl overflow-hidden shadow-md group cursor-pointer"
            >
              <img 
                src={benefitBanner.image} 
                alt={benefitBanner.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center px-8">
                <h3 className="text-white text-xl font-serif italic">{benefitBanner.title}</h3>
                <p className="text-coffee-accent text-xs mt-1">{benefitBanner.subtitle}</p>
                <div className="mt-4 flex items-center gap-2 text-white text-[10px] font-bold uppercase tracking-widest">
                  <span>立即查看</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            </div>
          </section>
        );

      case 'recommended':
        return (
          <section key="recommended" className="mt-6 px-4">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h3 className="text-lg font-serif italic leading-none">为你推荐</h3>
                <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-1">Recommended</p>
              </div>
              <button 
                onClick={toggleLayout}
                className="w-8 h-8 bg-coffee-cream rounded-lg flex items-center justify-center text-coffee-primary shadow-sm border border-coffee-primary/5"
              >
                {layoutMode === 'grid' ? <List size={16} /> : layoutMode === 'list' ? <Square size={16} /> : <LayoutGrid size={16} />}
              </button>
            </div>

            <div className={cn(
              "grid gap-4",
              layoutMode === 'grid' ? "grid-cols-2" : "grid-cols-1"
            )}>
              {products.map((product) => (
                <motion.div 
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className={cn(
                    "bg-white rounded-2xl overflow-hidden shadow-sm border border-coffee-primary/5",
                    layoutMode === 'list' && "flex gap-4 p-3",
                    layoutMode === 'full' && "flex flex-col"
                  )}
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className={cn(
                      "object-cover",
                      layoutMode === 'grid' ? "w-full aspect-[4/5]" : 
                      layoutMode === 'list' ? "w-28 h-28 rounded-xl" : 
                      "w-full aspect-video"
                    )} 
                  />
                  <div className={cn(
                    "flex flex-col",
                    layoutMode === 'grid' ? "p-3" : 
                    layoutMode === 'list' ? "flex-1 justify-between py-1" : 
                    "p-4"
                  )}>
                    <div>
                      <p className="text-[10px] text-coffee-accent font-medium mb-1">{product.subCategory}</p>
                      <h4 className={cn(
                        "text-xs font-medium mb-2",
                        layoutMode === 'grid' ? "line-clamp-1" : "line-clamp-2"
                      )}>{product.name}</h4>
                      <div className="flex flex-wrap gap-1 mb-2">
                        {product.tags?.slice(0, 2).map((tag, idx) => (
                          <span 
                            key={idx}
                            className={cn(
                              "px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider",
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
                      {(layoutMode === 'list' || layoutMode === 'full') && (
                        <p className="text-[10px] text-coffee-dark/40 line-clamp-1 mb-2">{product.description}</p>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-coffee-primary font-serif font-bold text-base">¥{formatPrice(product.price)}</span>
                        <span className="text-coffee-dark/20 text-[10px] line-through">¥{formatPrice(product.originalPrice)}</span>
                      </div>
                      {layoutMode === 'full' && (
                        <button className="bg-coffee-primary text-white text-[10px] px-4 py-1 rounded-full">
                          立即购买
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  const sortedModules = [...homeModules]
    .filter(m => m.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="pb-20 bg-[#F8F9FA]">
      {/* Header - Overlays Banner */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 py-4 flex items-center gap-3 transition-colors duration-300">
        <div 
          onClick={() => navigate('/search')}
          className="flex-1 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center px-4 gap-2 text-white/70 shadow-lg border border-white/10"
        >
          <Search size={16} />
          <span className="text-sm">搜索你喜欢的咖啡...</span>
        </div>
        <button 
          onClick={() => navigate('/message-list')}
          className="relative p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white shadow-lg border border-white/10"
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          )}
        </button>
      </header>

      {/* Dynamic Modules */}
      <div className="space-y-0">
        {sortedModules.map(module => renderModule(module.type))}
      </div>

      {/* Popup Ad */}
      <AnimatePresence>
        {showPopupAd && adConfig.popupAd && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowPopupAd(false)}
            />
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="relative z-[110]"
              style={{ width: adConfig.popupAd.width, height: adConfig.popupAd.height }}
            >
              <img 
                src={adConfig.popupAd.image} 
                alt="Popup Ad" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl cursor-pointer"
                onClick={() => {
                  setShowPopupAd(false);
                  if (adConfig.popupAd?.linkType === 'article') navigate(`/message-detail/${adConfig.popupAd.linkValue}`);
                  else if (adConfig.popupAd?.linkType === 'product') navigate(`/product/${adConfig.popupAd.linkValue}`);
                }}
              />
              <button 
                onClick={() => setShowPopupAd(false)}
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20"
              >
                <X size={24} />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .scrollbar-thin::-webkit-scrollbar {
          height: 2px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(93, 58, 26, 0.05);
          margin: 0 16px;
          border-radius: 10px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #5D3A1A;
          border-radius: 10px;
        }
      `}} />
    </div>
  );
}
