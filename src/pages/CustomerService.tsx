import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, MessageSquare, Phone, Mail, Clock, Send } from 'lucide-react';

export default function CustomerService() {
  const navigate = useNavigate();

  const contactMethods = [
    { name: '在线客服', icon: MessageSquare, desc: '9:00 - 22:00 在线即时回复', highlight: true },
    { name: '电话热线', icon: Phone, desc: '400-123-4567', highlight: false },
    { name: '邮件反馈', icon: Mail, desc: 'service@xxcoffee.com', highlight: false },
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
          <h1 className="text-4xl font-serif italic text-coffee-dark leading-tight mb-2">联系客服</h1>
          <p className="text-coffee-accent text-[10px] tracking-[0.3em] uppercase font-bold">Customer Service</p>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="px-8 -mt-12 relative z-10 space-y-6">
        {contactMethods.map((method) => (
          <motion.div 
            key={method.name}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-3xl p-6 flex items-center gap-5 shadow-sm border border-coffee-primary/5 group"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
              method.highlight ? 'bg-coffee-primary text-white shadow-lg shadow-coffee-primary/20' : 'bg-coffee-light text-coffee-dark/40'
            }`}>
              <method.icon size={24} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-coffee-dark mb-1">{method.name}</h4>
              <p className="text-[10px] text-coffee-dark/40">{method.desc}</p>
            </div>
            <ChevronRight size={16} className="text-coffee-dark/20" />
          </motion.div>
        ))}

        {/* FAQ Section */}
        <div className="mt-12">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-lg font-serif italic leading-none">常见问题</h3>
              <p className="text-[10px] text-coffee-dark/40 uppercase tracking-widest mt-1">Frequently Asked Questions</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              '如何申请高级会员？',
              '订单发货时间是多久？',
              '支持哪些支付方式？',
              '如何修改收货地址？'
            ].map((q, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-sm border border-coffee-primary/5">
                <span className="text-xs text-coffee-dark">{q}</span>
                <ChevronRight size={14} className="text-coffee-dark/20" />
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Form */}
        <div className="mt-12 bg-coffee-dark rounded-[32px] p-8 shadow-2xl shadow-coffee-dark/20">
          <h3 className="text-white font-serif italic text-xl mb-2">留言反馈</h3>
          <p className="text-white/40 text-[10px] uppercase tracking-widest mb-8">Leave a Message</p>
          
          <div className="space-y-4">
            <textarea 
              placeholder="请描述您遇到的问题..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-xs min-h-[120px] focus:outline-none focus:border-coffee-accent/50 transition-colors"
            />
            <button className="w-full h-14 bg-coffee-accent text-coffee-dark rounded-2xl text-sm font-bold shadow-lg uppercase tracking-widest flex items-center justify-center gap-2">
              <Send size={16} /> 提交反馈
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronRight({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
