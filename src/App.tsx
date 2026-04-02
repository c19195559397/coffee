import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  Grid, 
  ShoppingCart, 
  User as UserIcon,
  Search as SearchIcon,
  ChevronLeft
} from 'lucide-react';
import { useAppStore } from './store/useAppStore';

// Pages
import Splash from './pages/Splash';
import Home from './pages/Home';
import Category from './pages/Category';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import OrderConfirm from './pages/OrderConfirm';
import Profile from './pages/Profile';
import OrderList from './pages/OrderList';
import MemberApply from './pages/MemberApply';
import Login from './pages/Login';

import Search from './pages/Search';
import Address from './pages/Address';
import Invoice from './pages/Invoice';
import Balance from './pages/Balance';
import Points from './pages/Points';
import Coupons from './pages/Coupons';
import CustomerService from './pages/CustomerService';
import OrderDetail from './pages/OrderDetail';

import MessageList from './pages/MessageList';
import MessageDetail from './pages/MessageDetail';

const TabBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart } = useAppStore();
  
  const tabs = [
    { name: '首页', icon: HomeIcon, path: '/' },
    { name: '分类', icon: Grid, path: '/category' },
    { name: '购物车', icon: ShoppingCart, path: '/cart', badge: cart.length },
    { name: '我的', icon: UserIcon, path: '/profile' },
  ];

  const hideTabBar = ['/splash', '/login', '/product', '/order-confirm', '/order-detail', '/member-apply', '/search', '/address', '/invoice', '/balance', '/points', '/coupons', '/customer-service'].some(path => 
    location.pathname.startsWith(path)
  );

  if (hideTabBar) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-coffee-cream/80 backdrop-blur-md border-t border-coffee-primary/10 flex justify-around items-center h-16 safe-area-bottom z-50">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className={`flex flex-col items-center justify-center w-full h-full relative transition-colors ${
              isActive ? 'text-coffee-primary' : 'text-coffee-dark/40'
            }`}
          >
            <tab.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] mt-1 font-medium">{tab.name}</span>
            {tab.badge > 0 && (
              <span className="absolute top-2 right-1/2 translate-x-4 bg-coffee-accent text-white text-[8px] min-w-[14px] h-3.5 flex items-center justify-center rounded-full px-1">
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default function App() {
  const { token, adConfig } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [hasShownSplash, setHasShownSplash] = useState(false);

  useEffect(() => {
    // Priority 1: Splash Screen (if enabled and not shown yet)
    if (adConfig.splashAd?.enabled && !hasShownSplash && location.pathname !== '/splash') {
      setHasShownSplash(true);
      navigate('/splash');
      return;
    }

    // Priority 2: Login Check (if not on splash or login page)
    if (!token && location.pathname !== '/splash' && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [token, location.pathname, navigate, adConfig.splashAd?.enabled, hasShownSplash]);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-coffee-light shadow-2xl relative overflow-hidden flex flex-col">
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/splash" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order-confirm" element={<OrderConfirm />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order-list" element={<OrderList />} />
          <Route path="/order-detail/:id" element={<OrderDetail />} />
          <Route path="/member-apply" element={<MemberApply />} />
          <Route path="/search" element={<Search />} />
          <Route path="/address" element={<Address />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/balance" element={<Balance />} />
          <Route path="/points" element={<Points />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/customer-service" element={<CustomerService />} />
          <Route path="/message-list" element={<MessageList />} />
          <Route path="/message-detail/:id" element={<MessageDetail />} />
        </Routes>
      </AnimatePresence>
      <TabBar />
    </div>
  );
}
