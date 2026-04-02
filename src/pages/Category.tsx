import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, LayoutGrid, List, Square, ChevronRight } from 'lucide-react';
import { productService } from '../services/productService';
import { Product, Banner } from '../types';
import { formatPrice, cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

const CATEGORIES = ['咖啡豆', '挂耳/即溶', '咖啡器具', '周边礼赠'];
const SUB_CATEGORIES_MAP: Record<string, string[]> = {
  '咖啡豆': ['单品豆', '意式豆', '风味豆'],
  '挂耳/即溶': ['挂耳包', '冷萃包', '即溶粉'],
  '咖啡器具': ['手冲壶', '滤纸', '磨豆机'],
  '周边礼赠': ['礼盒', '杯碟', '帆布袋']
};

export default function Category() {
  const navigate = useNavigate();
  const { categoryBanners, categoryHeaderImages } = useAppStore();
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeSubCategory, setActiveSubCategory] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list' | 'full'>('list');
  
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    setLoading(true);
    productService.getProducts().then(res => {
      setProducts(res);
      setLoading(false);
    });

    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % categoryBanners.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [categoryBanners.length]);

  const subCategories = useMemo(() => {
    return SUB_CATEGORIES_MAP[CATEGORIES[activeCategory]] || [];
  }, [activeCategory]);

  const groupedData = useMemo(() => {
    const data: Record<string, Record<string, Product[]>> = {};
    CATEGORIES.forEach(cat => {
      data[cat] = {};
      (SUB_CATEGORIES_MAP[cat] || []).forEach(sub => {
        data[cat][sub] = products.filter(p => p.category === cat && p.subCategory === sub);
      });
    });
    return data;
  }, [products]);

  const handleCategoryClick = (index: number) => {
    setActiveCategory(index);
    setActiveSubCategory(0);
    const catName = CATEGORIES[index];
    const target = categoryRefs.current[catName];
    if (target && rightScrollRef.current) {
      const containerTop = rightScrollRef.current.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      const scrollOffset = targetTop - containerTop + rightScrollRef.current.scrollTop;

      rightScrollRef.current.scrollTo({
        top: scrollOffset - 10,
        behavior: 'smooth'
      });
    }
  };

  const handleSubCategoryClick = (index: number) => {
    setActiveSubCategory(index);
    const catName = CATEGORIES[activeCategory];
    const subName = subCategories[index];
    const target = sectionRefs.current[`${catName}-${subName}`];
    if (target && rightScrollRef.current) {
      const containerTop = rightScrollRef.current.getBoundingClientRect().top;
      const targetTop = target.getBoundingClientRect().top;
      const scrollOffset = targetTop - containerTop + rightScrollRef.current.scrollTop;

      rightScrollRef.current.scrollTo({
        top: scrollOffset - 60,
        behavior: 'smooth'
      });
    }
  };

  const handleScroll = () => {
    if (!rightScrollRef.current) return;
    
    const containerTop = rightScrollRef.current.getBoundingClientRect().top;
    const scrollPos = 80; // Detection threshold from top of container
    
    // Check main categories first
    let foundCat = -1;
    for (let i = CATEGORIES.length - 1; i >= 0; i--) {
      const catName = CATEGORIES[i];
      const target = categoryRefs.current[catName];
      if (target) {
        const relativeTop = target.getBoundingClientRect().top - containerTop;
        if (relativeTop <= scrollPos) {
          foundCat = i;
          break;
        }
      }
    }

    if (foundCat !== -1 && foundCat !== activeCategory) {
      setActiveCategory(foundCat);
      setActiveSubCategory(0);
    }

    // Check sub categories
    const catName = CATEGORIES[foundCat !== -1 ? foundCat : activeCategory];
    const subs = SUB_CATEGORIES_MAP[catName] || [];
    let foundSub = -1;
    for (let j = subs.length - 1; j >= 0; j--) {
      const subName = subs[j];
      const target = sectionRefs.current[`${catName}-${subName}`];
      if (target) {
        const relativeTop = target.getBoundingClientRect().top - containerTop;
        if (relativeTop <= scrollPos) {
          foundSub = j;
          break;
        }
      }
    }
    if (foundSub !== -1 && foundSub !== activeSubCategory) {
      setActiveSubCategory(foundSub);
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

  return (
    <div className="flex flex-col h-screen pb-16 bg-coffee-light">
      {/* Search Header */}
      <div className="px-4 py-3 flex items-center gap-3 bg-coffee-light sticky top-0 z-20">
        <div className="flex-1 h-10 bg-coffee-cream rounded-full flex items-center px-4 gap-2 text-coffee-dark/40 shadow-sm border border-coffee-primary/5">
          <Search size={16} />
          <span className="text-sm">搜索商品...</span>
        </div>
        <button 
          onClick={toggleLayout}
          className="w-10 h-10 bg-coffee-cream rounded-xl flex items-center justify-center text-coffee-primary shadow-sm border border-coffee-primary/5"
        >
          {layoutMode === 'grid' ? <List size={18} /> : layoutMode === 'list' ? <Square size={18} /> : <LayoutGrid size={18} />}
        </button>
      </div>

      {/* Category Banner Carousel (Moved) */}
      <div className="px-4 mb-2">
        <div className="relative h-36 rounded-2xl overflow-hidden shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
              onClick={() => handleBannerClick(categoryBanners[currentBanner])}
            >
              <img 
                src={categoryBanners[currentBanner].image} 
                alt={categoryBanners[currentBanner].title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center px-6">
                <h3 className="text-white text-base font-serif italic">{categoryBanners[currentBanner].title}</h3>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-2 right-4 flex gap-1">
            {categoryBanners.map((_, idx) => (
              <div 
                key={idx}
                className={cn(
                  "w-1 h-1 rounded-full",
                  currentBanner === idx ? "bg-white w-3" : "bg-white/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="w-24 bg-coffee-cream/30 overflow-y-auto no-scrollbar border-r border-coffee-primary/5">
          {CATEGORIES.map((cat, index) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(index)}
              className={`w-full py-6 text-xs transition-all relative ${
                activeCategory === index 
                  ? 'text-coffee-primary font-bold bg-white' 
                  : 'text-coffee-dark/40'
              }`}
            >
              {activeCategory === index && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-coffee-primary rounded-r-full"
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Right Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Sub Categories (Top Bar) */}
          <div className="flex gap-2 overflow-x-auto px-4 py-3 no-scrollbar bg-white/50 backdrop-blur-sm border-b border-coffee-primary/5 sticky top-0 z-10">
            {subCategories.map((sub, index) => (
              <button
                key={sub}
                onClick={() => handleSubCategoryClick(index)}
                className={cn(
                  "flex-shrink-0 px-4 py-1.5 rounded-full text-[10px] font-bold transition-all uppercase tracking-widest",
                  activeSubCategory === index 
                    ? 'bg-coffee-primary text-white shadow-md' 
                    : 'bg-coffee-cream/50 text-coffee-dark/40'
                )}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Product List */}
          <div 
            ref={rightScrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto p-4 no-scrollbar scroll-smooth relative"
          >
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-6 h-6 border-2 border-coffee-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : CATEGORIES.map((catName) => (
              <div 
                key={catName} 
                ref={el => { categoryRefs.current[catName] = el; }}
                className="space-y-6 mb-12"
              >
                {/* Category Header Image for each category in the list */}
                <div className="relative h-32 rounded-2xl overflow-hidden shadow-md mb-6">
                  <img 
                    src={categoryHeaderImages[catName]} 
                    alt={catName} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
                    <h3 className="text-white text-xl font-serif italic">{catName}</h3>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest mt-1">Premium Selection</p>
                  </div>
                </div>

                {(SUB_CATEGORIES_MAP[catName] || []).map((subName) => {
                  const subProducts = groupedData[catName]?.[subName] || [];
                  
                  return (
                    <div 
                      key={`${catName}-${subName}`}
                      ref={el => { sectionRefs.current[`${catName}-${subName}`] = el; }}
                      className="space-y-4 pt-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-bold text-coffee-primary uppercase tracking-[0.2em]">{subName}</span>
                        <div className="flex-1 h-[1px] bg-coffee-primary/10"></div>
                      </div>
                      
                      {subProducts.length > 0 ? (
                        <div className={cn(
                          "grid gap-4",
                          layoutMode === 'grid' ? "grid-cols-2" : "grid-cols-1"
                        )}>
                          {subProducts.map((product) => (
                            <motion.div
                              key={product.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              onClick={() => navigate(`/product/${product.id}`)}
                              className={cn(
                                "bg-white rounded-2xl overflow-hidden shadow-sm border border-coffee-primary/5",
                                layoutMode === 'list' && "flex gap-3 p-2",
                                layoutMode === 'full' && "flex flex-col"
                              )}
                            >
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                className={cn(
                                  "object-cover",
                                  layoutMode === 'grid' ? "w-full aspect-square" : 
                                  layoutMode === 'list' ? "w-24 h-24 rounded-xl" : 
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
                                  <h4 className={cn(
                                    "text-xs font-bold text-coffee-dark",
                                    layoutMode === 'grid' ? "line-clamp-1" : "line-clamp-2"
                                  )}>{product.name}</h4>
                                  <div className="flex flex-wrap gap-1 mt-1">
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
                                    <p className="text-[10px] text-coffee-dark/40 line-clamp-1 mt-1">{product.description}</p>
                                  )}
                                </div>
                                <div className="flex items-end justify-between mt-2">
                                  <div className="flex flex-col">
                                    <span className="text-[10px] text-coffee-dark/20 line-through">¥{formatPrice(product.originalPrice)}</span>
                                    <span className="text-coffee-primary font-serif font-bold text-sm">¥{formatPrice(product.price)}</span>
                                  </div>
                                  <button className="w-8 h-8 bg-coffee-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-coffee-primary/10">
                                    <ShoppingBag size={14} />
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="py-8 text-center">
                          <p className="text-xs text-coffee-dark/20 italic">该分类下暂无商品</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
            <div className="h-40" /> {/* Bottom spacing */}
          </div>
        </div>
      </div>
    </div>
  );
}
