import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Share2, Clock, Eye } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { motion } from 'motion/react';
import Markdown from 'react-markdown';

export default function MessageDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { messages } = useAppStore();
  const message = messages.find(m => m.id === id);

  if (!message) {
    return (
      <div className="min-h-screen bg-coffee-light flex flex-col items-center justify-center">
        <p className="text-sm text-coffee-dark/40">消息不存在</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-coffee-primary text-xs">返回</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-10">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">消息详情</h1>
        <button className="p-2 -mr-2 text-coffee-dark/40">
          <Share2 size={20} />
        </button>
      </header>

      <div className="px-6 mt-6">
        <h1 className="text-2xl font-serif font-bold text-coffee-dark leading-tight mb-4">
          {message.title}
        </h1>
        
        <div className="flex items-center gap-4 text-[10px] text-coffee-dark/30 mb-8">
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{message.createdAt}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye size={12} />
            <span>1280 阅读</span>
          </div>
        </div>

        {message.image && (
          <img 
            src={message.image} 
            alt={message.title} 
            className="w-full h-48 object-cover rounded-2xl mb-8 shadow-sm"
          />
        )}

        <div className="prose prose-sm max-w-none text-coffee-dark/60 leading-relaxed">
          <Markdown>{message.content}</Markdown>
        </div>
      </div>
    </div>
  );
}
