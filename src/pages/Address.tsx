import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Plus, MapPin, Edit2, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const MOCK_ADDRESSES = [
  {
    id: '1',
    name: '李总',
    phone: '13800000000',
    province: '上海市',
    city: '上海市',
    district: '静安区',
    detail: '南京西路1266号恒隆广场1期',
    isDefault: true
  },
  {
    id: '2',
    name: '王经理',
    phone: '13911112222',
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '建国门外大街1号国贸大厦',
    isDefault: false
  }
];

export default function Address() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-coffee-light pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">收货地址</h1>
      </header>

      <div className="px-4 mt-6 space-y-4">
        {MOCK_ADDRESSES.map((addr) => (
          <div key={addr.id} className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 relative">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{addr.name}</span>
                <span className="text-xs text-coffee-dark/40">{addr.phone}</span>
                {addr.isDefault && (
                  <span className="bg-coffee-primary text-white text-[8px] px-1.5 py-0.5 rounded uppercase font-bold">默认</span>
                )}
              </div>
              <button className="text-coffee-dark/20 p-1">
                <Edit2 size={14} />
              </button>
            </div>
            <p className="text-xs text-coffee-dark/60 leading-relaxed pr-8">
              {addr.province}{addr.city}{addr.district}{addr.detail}
            </p>
            {addr.isDefault && (
              <div className="absolute bottom-5 right-5 text-coffee-primary">
                <CheckCircle2 size={18} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 safe-area-bottom z-40">
        <button className="w-full h-14 bg-coffee-primary text-white rounded-full text-sm font-bold shadow-xl shadow-coffee-primary/20 flex items-center justify-center gap-2">
          <Plus size={18} /> 新增收货地址
        </button>
      </div>
    </div>
  );
}
