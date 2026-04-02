import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  MapPin, 
  ChevronRight, 
  CreditCard, 
  Calendar,
  CheckCircle2,
  Ticket,
  Coins,
  FileText,
  X,
  Plus
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { formatPrice, cn } from '../lib/utils';

export default function OrderConfirm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, cart, clearCart, coupons, addresses } = useAppStore();
  
  // Items can come from state (Buy Now) or cart
  const items = location.state?.items || cart;
  const [payType, setPayType] = useState<'cash' | 'monthly'>('cash');
  const [needInvoice, setNeedInvoice] = useState(false);
  const [usePoints, setUsePoints] = useState(false);
  
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    addresses.find(a => a.isDefault)?.id || (addresses.length > 0 ? addresses[0].id : null)
  );
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showAddInvoice, setShowAddInvoice] = useState(false);

  const [invoices, setInvoices] = useState([
    { id: '1', title: '上海某某咖啡有限公司', taxId: '91310115MA1KXXXXXX', type: 'company' },
    { id: '2', title: '个人', type: 'personal' }
  ]);
  const [newInvoice, setNewInvoice] = useState({ title: '', taxId: '', type: 'company' });

  const subtotal = items.reduce((sum: number, item: any) => sum + item.sku.price * item.quantity, 0);
  const shipping = 10;
  
  const selectedAddress = addresses.find(a => a.id === selectedAddressId);
  const selectedCoupon = coupons.find(c => c.id === selectedCouponId);
  const selectedInvoice = invoices.find(i => i.id === selectedInvoiceId);

  // Coupon discount logic
  let couponDiscount = 0;
  if (selectedCoupon) {
    if (selectedCoupon.type === 'amount') {
      couponDiscount = selectedCoupon.value;
    } else {
      couponDiscount = subtotal * (1 - selectedCoupon.value);
    }
  }

  // Points logic: 100 points = 1 Yuan, max 50% of subtotal after coupon
  const amountAfterCoupon = Math.max(0, subtotal - couponDiscount);
  const maxPointsDiscount = Math.floor(amountAfterCoupon * 0.5);
  const availablePointsDiscount = Math.floor((user?.points || 0) / 100);
  const pointsDiscount = usePoints ? Math.min(maxPointsDiscount, availablePointsDiscount) : 0;
  const pointsUsed = pointsDiscount * 100;

  const discount = couponDiscount + pointsDiscount;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleAddInvoice = () => {
    if (!newInvoice.title) return alert('请输入发票抬头');
    if (newInvoice.type === 'company' && !newInvoice.taxId) return alert('请输入纳税人识别号');
    
    const id = Math.random().toString(36).substr(2, 9);
    const updatedInvoices = [...invoices, { ...newInvoice, id }];
    setInvoices(updatedInvoices);
    setSelectedInvoiceId(id);
    setShowAddInvoice(false);
    setNewInvoice({ title: '', taxId: '', type: 'company' });
  };

  const handleSubmit = () => {
    if (!selectedAddressId) {
      alert('请选择收货地址');
      return;
    }
    if (needInvoice && !selectedInvoiceId) {
      alert('请选择发票信息');
      return;
    }
    // Simulate order creation
    setTimeout(() => {
      if (payType === 'monthly') {
        alert('订单已提交，我们将按约定月结');
        clearCart();
        navigate('/order-list');
      } else {
        // Simulate WeChat Pay
        alert('正在跳转微信支付...');
        setTimeout(() => {
          alert('支付成功');
          clearCart();
          navigate('/order-list');
        }, 1500);
      }
    }, 500);
  };

  return (
    <div className="pb-32 bg-coffee-light min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-coffee-light/80 backdrop-blur-md px-4 py-4 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-serif font-bold text-lg mr-8">确认订单</h1>
      </header>

      <div className="px-4 space-y-4 mt-4">
        {/* Address */}
        <div 
          onClick={() => setShowAddressModal(true)}
          className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 flex items-center gap-4 cursor-pointer"
        >
          <div className="w-10 h-10 bg-coffee-primary/10 rounded-2xl flex items-center justify-center text-coffee-primary">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            {selectedAddress ? (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{selectedAddress.name}</span>
                  <span className="text-xs text-coffee-dark/40">{selectedAddress.phone}</span>
                </div>
                <p className="text-xs text-coffee-dark/60 mt-1 line-clamp-1">{selectedAddress.area} {selectedAddress.detail}</p>
              </>
            ) : (
              <span className="text-sm font-bold text-coffee-dark/40">请选择收货地址</span>
            )}
          </div>
          <ChevronRight size={16} className="text-coffee-dark/20" />
        </div>

        {/* Product List */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5">
          <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest mb-4">商品清单</h3>
          <div className="space-y-4">
            {items.map((item: any) => (
              <div key={`${item.productId}-${item.skuId}`} className="flex gap-3">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <h4 className="text-xs font-medium line-clamp-1">{item.product.name}</h4>
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-coffee-dark/40">规格: {item.sku.name} x{item.quantity}</span>
                    <span className="text-sm font-serif font-bold">¥{formatPrice(item.sku.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ticket size={16} className="text-coffee-accent" />
              <span className="text-xs font-medium">优惠券</span>
            </div>
            <div className="flex items-center gap-2">
              {selectedCoupon ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-coffee-primary font-bold">{selectedCoupon.title}</span>
                  <button 
                    onClick={() => setShowCouponModal(true)}
                    className="text-[10px] text-coffee-accent border border-coffee-accent px-2 py-0.5 rounded-full"
                  >
                    修改
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowCouponModal(true)}
                  className="flex items-center gap-1 text-coffee-dark/40"
                >
                  <span className="text-xs">{coupons.filter(c => c.status === 'unused' && subtotal >= c.minAmount).length > 0 ? '有可用优惠券' : '暂无可用'}</span>
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins size={16} className="text-coffee-accent" />
              <span className="text-xs font-medium">积分抵扣</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-coffee-dark/40">可用{user?.points}积分，抵扣¥{availablePointsDiscount}</span>
              <button 
                onClick={() => setUsePoints(!usePoints)}
                className={cn(
                  "w-8 h-4 rounded-full transition-colors relative",
                  usePoints ? "bg-coffee-primary" : "bg-coffee-dark/10"
                )}
              >
                <motion.div 
                  animate={{ x: usePoints ? 18 : 2 }}
                  className="absolute top-0.5 w-3 h-3 bg-white rounded-full"
                />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-coffee-accent" />
                <span className="text-xs font-medium">需要发票</span>
              </div>
              <div className="flex items-center gap-3">
                {needInvoice && selectedInvoice && (
                  <button 
                    onClick={() => setShowInvoiceModal(true)}
                    className="text-[10px] text-coffee-accent border border-coffee-accent px-2 py-0.5 rounded-full"
                  >
                    修改
                  </button>
                )}
                <button 
                  onClick={() => {
                    setNeedInvoice(!needInvoice);
                    if (!needInvoice && !selectedInvoiceId) setShowInvoiceModal(true);
                  }}
                  className={cn(
                    "w-10 h-5 rounded-full transition-colors relative",
                    needInvoice ? "bg-coffee-primary" : "bg-coffee-dark/10"
                  )}
                >
                  <motion.div 
                    animate={{ x: needInvoice ? 20 : 4 }}
                    className="absolute top-1 w-3 h-3 bg-white rounded-full"
                  />
                </button>
              </div>
            </div>
            
            {needInvoice && selectedInvoice && (
              <div className="text-[10px] text-coffee-dark/60 bg-coffee-light/50 p-2 rounded-xl border border-coffee-primary/5">
                已选发票: {selectedInvoice.title} {selectedInvoice.taxId && `(${selectedInvoice.taxId})`}
              </div>
            )}
          </div>
        </div>

        {/* Payment Type - KEY FEATURE */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5">
          <h3 className="text-xs font-bold text-coffee-dark/40 uppercase tracking-widest mb-4">支付方式</h3>
          <div className="space-y-3">
            <button 
              onClick={() => setPayType('cash')}
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-2xl border transition-all",
                payType === 'cash' ? "border-coffee-primary bg-coffee-primary/5" : "border-transparent bg-coffee-light"
              )}
            >
              <div className="flex items-center gap-3">
                <CreditCard size={18} className={payType === 'cash' ? "text-coffee-primary" : "text-coffee-dark/40"} />
                <span className={cn("text-xs font-medium", payType === 'cash' ? "text-coffee-primary" : "text-coffee-dark/60")}>现金支付 (微信支付)</span>
              </div>
              {payType === 'cash' && <CheckCircle2 size={16} className="text-coffee-primary" />}
            </button>

            {user?.allowMonthlyPayment && (
              <button 
                onClick={() => setPayType('monthly')}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-2xl border transition-all",
                  payType === 'monthly' ? "border-coffee-primary bg-coffee-primary/5" : "border-transparent bg-coffee-light"
                )}
              >
                <div className="flex items-center gap-3">
                  <Calendar size={18} className={payType === 'monthly' ? "text-coffee-primary" : "text-coffee-dark/40"} />
                  <div className="text-left">
                    <span className={cn("text-xs font-medium block", payType === 'monthly' ? "text-coffee-primary" : "text-coffee-dark/60")}>月结支付</span>
                    <span className="text-[8px] text-coffee-dark/40">高级客户专享权益</span>
                  </div>
                </div>
                {payType === 'monthly' && <CheckCircle2 size={16} className="text-coffee-primary" />}
              </button>
            )}
          </div>
        </div>

        {/* Cost Detail */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-coffee-primary/5 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-coffee-dark/40">商品总额</span>
            <span className="font-medium">¥{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-coffee-dark/40">运费</span>
            <span className="font-medium">¥{formatPrice(shipping)}</span>
          </div>
          
          {selectedCoupon && (
            <div className="flex justify-between text-xs">
              <div className="flex flex-col">
                <span className="text-coffee-dark/40">优惠券抵扣</span>
                <span className="text-[8px] text-coffee-dark/20 italic">({selectedCoupon.title})</span>
              </div>
              <span className="text-red-500">-¥{formatPrice(couponDiscount)}</span>
            </div>
          )}
          
          {usePoints && pointsDiscount > 0 && (
            <div className="flex justify-between text-xs">
              <div className="flex flex-col">
                <span className="text-coffee-dark/40">积分抵扣</span>
                <span className="text-[8px] text-coffee-dark/20 italic">(消耗 {pointsUsed} 积分)</span>
              </div>
              <span className="text-red-500">-¥{formatPrice(pointsDiscount)}</span>
            </div>
          )}

          <div className="pt-2 mt-2 border-t border-coffee-primary/5 flex justify-between items-baseline">
            <span className="text-sm font-bold">实付金额</span>
            <span className="text-xl font-serif font-bold text-coffee-primary">¥{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-coffee-primary/10 px-6 h-24 safe-area-bottom flex items-center justify-between z-40">
        <div className="flex flex-col">
          <span className="text-[10px] text-coffee-dark/40 uppercase tracking-widest">应付总额</span>
          <span className="text-coffee-primary font-serif font-bold text-2xl">¥{formatPrice(total)}</span>
        </div>
        <button 
          onClick={handleSubmit}
          className="bg-coffee-primary text-white px-10 py-3.5 rounded-full text-sm font-bold shadow-xl shadow-coffee-primary/20"
        >
          {payType === 'monthly' ? '提交订单' : '立即支付'}
        </button>
      </div>
      {/* Address Selection Modal */}
      <AnimatePresence>
        {showAddressModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddressModal(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] p-8 safe-area-bottom max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">选择收货地址</h3>
                <button onClick={() => setShowAddressModal(false)} className="text-coffee-dark/20">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 mb-8">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddressId(addr.id);
                      setShowAddressModal(false);
                    }}
                    className={cn(
                      "w-full p-4 rounded-3xl border text-left flex justify-between items-center transition-all",
                      selectedAddressId === addr.id ? "border-coffee-primary bg-coffee-primary/5" : "border-coffee-primary/10 bg-coffee-light/50"
                    )}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold">{addr.name}</span>
                        <span className="text-xs text-coffee-dark/40">{addr.phone}</span>
                        {addr.isDefault && (
                          <span className="bg-coffee-primary/10 text-coffee-primary text-[8px] px-1.5 py-0.5 rounded-md font-bold">默认</span>
                        )}
                      </div>
                      <p className="text-[10px] text-coffee-dark/60 mt-1">{addr.area} {addr.detail}</p>
                    </div>
                    {selectedAddressId === addr.id && <CheckCircle2 size={16} className="text-coffee-primary" />}
                  </button>
                ))}
                
                <button 
                  onClick={() => navigate('/address')}
                  className="w-full py-4 border border-dashed border-coffee-primary/30 rounded-3xl text-sm text-coffee-primary font-bold flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  新增收货地址
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Coupon Selection Modal */}
      <AnimatePresence>
        {showCouponModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCouponModal(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] p-8 safe-area-bottom max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">选择优惠券</h3>
                <button onClick={() => setShowCouponModal(false)} className="text-coffee-dark/20">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 mb-8">
                <button
                  onClick={() => {
                    setSelectedCouponId(null);
                    setShowCouponModal(false);
                  }}
                  className={cn(
                    "w-full p-4 rounded-3xl border text-left flex justify-between items-center transition-all",
                    selectedCouponId === null ? "border-coffee-primary bg-coffee-primary/5" : "border-coffee-primary/10 bg-coffee-light/50"
                  )}
                >
                  <span className="text-sm font-bold">不使用优惠券</span>
                  {selectedCouponId === null && <CheckCircle2 size={16} className="text-coffee-primary" />}
                </button>

                {coupons.filter(c => c.status === 'unused').map((coupon) => {
                  const isAvailable = subtotal >= coupon.minAmount;
                  return (
                    <button
                      key={coupon.id}
                      disabled={!isAvailable}
                      onClick={() => {
                        setSelectedCouponId(coupon.id);
                        setShowCouponModal(false);
                      }}
                      className={cn(
                        "w-full rounded-3xl border text-left flex overflow-hidden transition-all relative",
                        !isAvailable && "opacity-40 grayscale",
                        selectedCouponId === coupon.id ? "border-coffee-primary bg-coffee-primary/5" : "border-coffee-primary/10 bg-coffee-light/50"
                      )}
                    >
                      <div className="w-20 bg-coffee-primary/5 flex flex-col items-center justify-center py-4 border-r border-dashed border-coffee-primary/20">
                        <div className="flex items-baseline text-coffee-primary">
                          {coupon.type === 'amount' ? (
                            <>
                              <span className="text-[10px] font-serif">¥</span>
                              <span className="text-xl font-serif font-bold">{coupon.value}</span>
                            </>
                          ) : (
                            <>
                              <span className="text-xl font-serif font-bold">{coupon.value * 10}</span>
                              <span className="text-[10px] font-serif">折</span>
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 p-4 flex justify-between items-center">
                        <div>
                          <h4 className="text-xs font-bold text-coffee-dark mb-1">{coupon.title}</h4>
                          <p className="text-[9px] text-coffee-dark/40">满{coupon.minAmount}可用</p>
                        </div>
                        {selectedCouponId === coupon.id && <CheckCircle2 size={16} className="text-coffee-primary" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Invoice Selection Modal */}
      <AnimatePresence>
        {showInvoiceModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInvoiceModal(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[70] p-8 safe-area-bottom max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">选择发票信息</h3>
                <button onClick={() => setShowInvoiceModal(false)} className="text-coffee-dark/20">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 mb-8">
                {invoices.map((inv) => (
                  <button
                    key={inv.id}
                    onClick={() => {
                      setSelectedInvoiceId(inv.id);
                      setShowInvoiceModal(false);
                    }}
                    className={cn(
                      "w-full p-4 rounded-3xl border text-left flex justify-between items-center transition-all",
                      selectedInvoiceId === inv.id ? "border-coffee-primary bg-coffee-primary/5" : "border-coffee-primary/10 bg-coffee-light/50"
                    )}
                  >
                    <div className="flex-1">
                      <div className="text-sm font-bold">{inv.title}</div>
                      {inv.taxId && <div className="text-[10px] text-coffee-dark/40 mt-1">税号: {inv.taxId}</div>}
                    </div>
                    {selectedInvoiceId === inv.id && <CheckCircle2 size={16} className="text-coffee-primary" />}
                  </button>
                ))}
                
                <button 
                  onClick={() => setShowAddInvoice(true)}
                  className="w-full py-4 border border-dashed border-coffee-primary/30 rounded-3xl text-sm text-coffee-primary font-bold flex items-center justify-center gap-2"
                >
                  <Plus size={18} />
                  新增发票信息
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Add Invoice Modal */}
      <AnimatePresence>
        {showAddInvoice && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddInvoice(false)}
              className="fixed inset-0 bg-black/50 z-[80] backdrop-blur-md"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[40px] z-[90] p-8 safe-area-bottom"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">新增发票信息</h3>
                <button onClick={() => setShowAddInvoice(false)} className="text-coffee-dark/20">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <button 
                    onClick={() => setNewInvoice({ ...newInvoice, type: 'company' })}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-xs font-medium border transition-all",
                      newInvoice.type === 'company' ? "border-coffee-primary bg-coffee-primary/5 text-coffee-primary" : "border-coffee-primary/10 text-coffee-dark/40"
                    )}
                  >
                    企业
                  </button>
                  <button 
                    onClick={() => setNewInvoice({ ...newInvoice, type: 'personal' })}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-xs font-medium border transition-all",
                      newInvoice.type === 'personal' ? "border-coffee-primary bg-coffee-primary/5 text-coffee-primary" : "border-coffee-primary/10 text-coffee-dark/40"
                    )}
                  >
                    个人
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-coffee-dark/40 uppercase tracking-widest ml-2">发票抬头</label>
                  <input 
                    type="text"
                    value={newInvoice.title}
                    onChange={(e) => setNewInvoice({ ...newInvoice, title: e.target.value })}
                    placeholder="请输入发票抬头"
                    className="w-full h-12 bg-coffee-light rounded-2xl px-4 text-sm border border-coffee-primary/5 focus:outline-none focus:border-coffee-primary/30"
                  />
                </div>

                {newInvoice.type === 'company' && (
                  <div className="space-y-1">
                    <label className="text-[10px] text-coffee-dark/40 uppercase tracking-widest ml-2">纳税人识别号</label>
                    <input 
                      type="text"
                      value={newInvoice.taxId}
                      onChange={(e) => setNewInvoice({ ...newInvoice, taxId: e.target.value })}
                      placeholder="请输入纳税人识别号"
                      className="w-full h-12 bg-coffee-light rounded-2xl px-4 text-sm border border-coffee-primary/5 focus:outline-none focus:border-coffee-primary/30"
                    />
                  </div>
                )}
              </div>

              <button 
                onClick={handleAddInvoice}
                className="w-full h-14 bg-coffee-primary text-white rounded-full text-base font-bold shadow-xl shadow-coffee-primary/20"
              >
                保存并使用
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
