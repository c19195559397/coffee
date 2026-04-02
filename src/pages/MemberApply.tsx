import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Building2, User, Phone, CheckCircle2, Clock } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function MemberApply() {
  const navigate = useNavigate();
  const { user } = useAppStore();
  const [status, setStatus] = useState<'none' | 'pending' | 'success'>('none');
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    phone: ''
  });

  const handleSubmit = () => {
    if (!formData.company || !formData.contact || !formData.phone) {
      alert('请填写完整信息');
      return;
    }
    setStatus('pending');
  };

  if (status === 'pending') {
    return (
      <div className="min-h-screen bg-coffee-light flex flex-col items-center justify-center px-10 text-center">
        <div className="w-24 h-24 bg-coffee-accent/20 rounded-full flex items-center justify-center mb-8">
          <Clock size={48} className="text-coffee-accent animate-pulse" />
        </div>
        <h2 className="text-2xl font-serif italic mb-4">申请审核中</h2>
        <p className="text-xs text-coffee-dark/40 leading-relaxed mb-12">
          您的会员申请已提交，后台管理人员将在 1-3 个工作日内完成审核。审核通过后您将获得专属定价与月结权限。
        </p>
        <button 
          onClick={() => navigate('/profile')}
          className="w-full bg-coffee-primary text-white py-4 rounded-full text-sm font-bold shadow-xl shadow-coffee-primary/20"
        >
          返回个人中心
        </button>
      </div>
    );
  }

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
          <h1 className="text-4xl font-serif italic text-coffee-dark leading-tight mb-2">高级会员申请</h1>
          <p className="text-coffee-accent text-[10px] tracking-[0.3em] uppercase font-bold">Member Application</p>
        </div>
      </div>

      {/* Benefits */}
      <div className="px-8 -mt-12 relative z-10">
        <div className="bg-white rounded-[32px] p-8 shadow-xl shadow-coffee-primary/5 border border-coffee-primary/5 mb-8">
          <h3 className="text-[10px] font-bold text-coffee-dark/40 uppercase tracking-[0.2em] mb-8">会员专属权益 / Benefits</h3>
          <div className="grid grid-cols-1 gap-8">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-coffee-accent/10 rounded-2xl flex items-center justify-center text-coffee-accent shadow-sm">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-coffee-dark">专属定价</p>
                <p className="text-[10px] text-coffee-dark/40 mt-1">享受大客户批发价，降低采购成本</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-coffee-accent/10 rounded-2xl flex items-center justify-center text-coffee-accent shadow-sm">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-coffee-dark">月结支付</p>
                <p className="text-[10px] text-coffee-dark/40 mt-1">先拿货后付款，优化资金周转</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-coffee-primary/5">
          <h3 className="text-[10px] font-bold text-coffee-dark/40 uppercase tracking-[0.2em] mb-8">填写申请信息 / Application Form</h3>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] text-coffee-dark/40 uppercase tracking-widest ml-1 font-bold">公司/机构名称</label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-coffee-dark/20">
                  <Building2 size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="请输入公司全称"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full h-14 bg-coffee-light rounded-2xl pl-14 pr-6 text-xs border border-transparent focus:border-coffee-primary/10 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] text-coffee-dark/40 uppercase tracking-widest ml-1 font-bold">联系人姓名</label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-coffee-dark/20">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  placeholder="请输入联系人姓名"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full h-14 bg-coffee-light rounded-2xl pl-14 pr-6 text-xs border border-transparent focus:border-coffee-primary/10 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] text-coffee-dark/40 uppercase tracking-widest ml-1 font-bold">联系电话</label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-coffee-dark/20">
                  <Phone size={20} />
                </div>
                <input 
                  type="tel" 
                  placeholder="请输入手机号"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full h-14 bg-coffee-light rounded-2xl pl-14 pr-6 text-xs border border-transparent focus:border-coffee-primary/10 outline-none transition-all font-medium"
                />
              </div>
            </div>

            <button 
              onClick={handleSubmit}
              className="w-full h-16 bg-coffee-primary text-white rounded-2xl text-sm font-bold shadow-2xl shadow-coffee-primary/20 mt-6 uppercase tracking-widest"
            >
              提交申请
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
