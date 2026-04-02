import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Plus, FileText, CheckCircle2, Edit2 } from 'lucide-react';

const MOCK_INVOICES = [
  {
    id: '1',
    title: '上海XX咖啡有限公司',
    taxId: '91310101XXXXXXXXXX',
    type: 'enterprise',
    isDefault: true
  },
  {
    id: '2',
    title: '李总',
    taxId: '',
    type: 'personal',
    isDefault: false
  }
];

export default function Invoice() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-coffee-light pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">发票抬头</h1>
      </header>

      <div className="px-4 mt-6 space-y-4">
        {MOCK_INVOICES.map((inv) => (
          <div key={inv.id} className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 relative">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-coffee-light rounded-lg flex items-center justify-center text-coffee-primary/60">
                  <FileText size={16} />
                </div>
                <div>
                  <span className="text-sm font-bold block">{inv.title}</span>
                  <span className="text-[10px] text-coffee-dark/40 uppercase tracking-widest">
                    {inv.type === 'enterprise' ? '企业' : '个人'}
                  </span>
                </div>
              </div>
              <button className="text-coffee-dark/20 p-1">
                <Edit2 size={14} />
              </button>
            </div>
            {inv.taxId && (
              <p className="text-[10px] text-coffee-dark/40 font-mono mt-2">税号: {inv.taxId}</p>
            )}
            {inv.isDefault && (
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
          <Plus size={18} /> 新增发票抬头
        </button>
      </div>
    </div>
  );
}
