import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function Splash() {
  const navigate = useNavigate();
  const { adConfig } = useAppStore();
  const [countdown, setCountdown] = useState(adConfig.splashAd?.duration || 3);
  const [showAd, setShowAd] = useState(adConfig.splashAd?.enabled || false);

  useEffect(() => {
    if (!adConfig.splashAd?.enabled) {
      navigate('/');
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSkip();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSkip = () => {
    setShowAd(false);
    setTimeout(() => {
      navigate('/');
    }, 300);
  };

  const handleAdClick = () => {
    if (adConfig.splashAd?.linkType === 'article') {
      navigate(`/message-detail/${adConfig.splashAd.linkValue}`);
    } else if (adConfig.splashAd?.linkType === 'product') {
      navigate(`/product/${adConfig.splashAd.linkValue}`);
    }
  };

  return (
    <div className="h-screen bg-coffee-dark relative overflow-hidden">
      <AnimatePresence>
        {showAd && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-[100]"
          >
            {/* Ad Image */}
            <img 
              src={adConfig.splashAd?.image} 
              alt="Splash Ad" 
              className="w-full h-full object-cover cursor-pointer"
              onClick={handleAdClick}
            />

            {/* Skip Button */}
            <button
              onClick={handleSkip}
              className="absolute top-12 right-6 bg-black/30 backdrop-blur-md text-white text-[10px] px-4 py-2 rounded-full border border-white/10 flex items-center gap-1 z-[110]"
            >
              跳过 {countdown}s
            </button>

            {/* Branding Overlay */}
            <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center justify-center text-white/80 pointer-events-none">
              <div className="flex items-center gap-2 mb-2">
                <Coffee size={24} className="text-coffee-accent" />
                <span className="text-xl font-serif italic tracking-widest uppercase">Coffee Mall</span>
              </div>
              <p className="text-[8px] uppercase tracking-[0.4em] opacity-40">Premium Coffee Experience</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Logo (visible during transition) */}
      <div className="h-full flex flex-col items-center justify-center text-coffee-accent">
        <Coffee size={80} strokeWidth={1.5} />
        <h1 className="mt-6 text-3xl font-serif italic tracking-widest uppercase">Coffee Mall</h1>
      </div>
    </div>
  );
}
