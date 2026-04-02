import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Search as SearchIcon, X, History, TrendingUp } from 'lucide-react';

const HOT_SEARCHES = ['耶加雪菲', '意式拼配', '手冲壶', '冷萃包', '挂耳咖啡'];
const SEARCH_HISTORY = ['拿铁', '美式', '咖啡机'];

export default function Search() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');

  return (
    <div className="min-h-screen bg-coffee-light">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1">
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 h-10 bg-coffee-cream rounded-full flex items-center px-4 gap-2 text-coffee-dark shadow-sm border border-coffee-primary/5">
          <SearchIcon size={16} className="text-coffee-dark/40" />
          <input 
            type="text" 
            placeholder="搜索你喜欢的咖啡..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm"
            autoFocus
          />
          {keyword && (
            <button onClick={() => setKeyword('')} className="text-coffee-dark/20">
              <X size={16} />
            </button>
          )}
        </div>
        <button className="text-sm font-bold text-coffee-primary">搜索</button>
      </header>

      <div className="px-6 py-8 space-y-10">
        {/* History */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest flex items-center gap-2">
              <History size={14} /> 搜索历史
            </h3>
            <button className="text-[10px] text-coffee-dark/20">清空</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {SEARCH_HISTORY.map((item) => (
              <button 
                key={item}
                className="px-4 py-1.5 bg-white rounded-full text-[10px] text-coffee-dark/60 border border-coffee-primary/5"
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Hot Search */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp size={14} /> 热门搜索
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {HOT_SEARCHES.map((item, index) => (
              <button 
                key={item}
                className="flex items-center gap-3 text-sm text-coffee-dark/80 group"
              >
                <span className={cn(
                  "w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold",
                  index < 3 ? "bg-coffee-accent text-coffee-dark" : "bg-coffee-light border border-coffee-primary/5 text-coffee-dark/40"
                )}>
                  {index + 1}
                </span>
                <span className="group-hover:text-coffee-primary transition-colors">{item}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
