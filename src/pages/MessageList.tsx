import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, ChevronRight } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function MessageList() {
  const navigate = useNavigate();
  const { messages, markMessageRead } = useAppStore();

  const handleMessageClick = (id: string) => {
    markMessageRead(id);
    navigate(`/message-detail/${id}`);
  };

  return (
    <div className="min-h-screen bg-coffee-light pb-10">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">消息中心</h1>
      </header>

      <div className="px-4 mt-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <Bell size={64} />
            <p className="mt-4 text-sm">暂无消息</p>
          </div>
        ) : (
          messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => handleMessageClick(msg.id)}
              className={cn(
                "bg-white rounded-2xl p-4 shadow-sm border border-coffee-primary/5 relative overflow-hidden cursor-pointer",
                !msg.isRead && "border-l-4 border-l-coffee-primary"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className={cn("text-sm font-bold", !msg.isRead ? "text-coffee-dark" : "text-coffee-dark/60")}>
                  {msg.title}
                </h3>
                <span className="text-[10px] text-coffee-dark/30">{msg.createdAt}</span>
              </div>
              <p className="text-xs text-coffee-dark/40 line-clamp-2 mb-3 leading-relaxed">
                {msg.summary}
              </p>
              <div className="flex justify-end">
                <span className="text-[10px] text-coffee-primary flex items-center gap-0.5">
                  查看详情 <ChevronRight size={12} />
                </span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
