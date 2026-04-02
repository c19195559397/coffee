import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Coffee, Phone, Lock, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Login() {
  const navigate = useNavigate();
  const { setToken } = useAppStore();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  const handleLogin = () => {
    if (phone.length === 11) {
      setToken('mock-token');
      navigate('/splash');
    } else {
      alert('请输入正确的手机号');
    }
  };

  return (
    <div className="min-h-screen bg-coffee-light px-8 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center mb-16"
      >
        <div className="w-20 h-20 bg-coffee-primary rounded-[2rem] flex items-center justify-center mb-6 shadow-xl shadow-coffee-primary/20">
          <Coffee className="text-coffee-accent" size={40} />
        </div>
        <h1 className="text-3xl font-serif italic text-coffee-dark">欢迎回来</h1>
        <p className="text-xs text-coffee-dark/40 mt-2 tracking-widest uppercase">Welcome to XX Coffee</p>
      </motion.div>

      <div className="space-y-6">
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-dark/20">
            <Phone size={18} />
          </div>
          <input 
            type="tel" 
            placeholder="请输入手机号"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-14 bg-white rounded-2xl pl-12 pr-4 text-sm border border-coffee-primary/5 focus:border-coffee-primary/20 outline-none transition-all shadow-sm"
          />
        </div>

        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-dark/20">
            <Lock size={18} />
          </div>
          <input 
            type="number" 
            placeholder="请输入验证码"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-14 bg-white rounded-2xl pl-12 pr-32 text-sm border border-coffee-primary/5 focus:border-coffee-primary/20 outline-none transition-all shadow-sm"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-coffee-primary">
            获取验证码
          </button>
        </div>

        <button 
          onClick={handleLogin}
          className="w-full h-14 bg-coffee-primary text-white rounded-2xl text-base font-bold shadow-xl shadow-coffee-primary/20 flex items-center justify-center gap-2"
        >
          立即登录 <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        <div className="flex items-center gap-4 w-full">
          <div className="h-[1px] flex-1 bg-coffee-dark/5"></div>
          <span className="text-[10px] text-coffee-dark/20 uppercase tracking-widest">其他登录方式</span>
          <div className="h-[1px] flex-1 bg-coffee-dark/5"></div>
        </div>
        
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-coffee-primary/5">
          <img src="https://img.icons8.com/color/48/weixing.png" alt="WeChat" className="w-6 h-6" />
        </button>
      </div>

      <p className="fixed bottom-12 left-0 right-0 text-center text-[10px] text-coffee-dark/20 px-12 leading-relaxed">
        登录即代表您已阅读并同意 <span className="text-coffee-primary">《用户服务协议》</span> 与 <span className="text-coffee-primary">《隐私政策》</span>
      </p>
    </div>
  );
}
