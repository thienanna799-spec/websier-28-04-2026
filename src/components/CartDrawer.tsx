import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Send, CheckCircle, ShoppingBag, MessageCircle, Facebook, Copy } from 'lucide-react';
import { useCart } from '../hooks/useCart';

// ── Messaging channels ─────────────────────────────────
const CHANNELS = [
  {
    id: 'zalo',
    name: 'Zalo',
    icon: MessageCircle,
    bg: 'from-blue-500 to-blue-600',
    border: 'border-blue-500',
    text: 'text-blue-600',
    buildUrl: (_msg: string) => 'https://zalo.me/0889128836',
    supportsPreFill: false,
  },
  {
    id: 'messenger',
    name: 'Messenger',
    icon: Facebook,
    bg: 'from-blue-600 to-blue-800',
    border: 'border-blue-700',
    text: 'text-blue-700',
    buildUrl: (_msg: string) => 'https://m.me/dong.bachsi',
    supportsPreFill: false,
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: Send,
    bg: 'from-sky-500 to-sky-600',
    border: 'border-sky-500',
    text: 'text-sky-600',
    buildUrl: (msg: string) => `https://t.me/BachDong_DAVID?text=${encodeURIComponent(msg)}`,
    supportsPreFill: true,
  },
];

export default function CartDrawer() {
  const { cartItems, removeFromCart, updateQuantity, totalItems, isCartOpen, setIsCartOpen, clearCart } = useCart();
  const [step, setStep] = useState<'cart' | 'form' | 'channel' | 'success'>('cart');
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' });

  // ── Build quote message from cart + customer info ────
  const buildMessage = () => {
    const lines: string[] = [];
    lines.push('📦 YÊU CẦU BÁO GIÁ - Customer GEP');
    lines.push('━━━━━━━━━━━━━━━━━━━━━');
    lines.push('');

    lines.push('👤 THÔNG TIN KHÁCH HÀNG:');
    lines.push(`• Họ tên: ${form.name}`);
    lines.push(`• SĐT: ${form.phone}`);
    if (form.email) lines.push(`• Email: ${form.email}`);
    if (form.notes) lines.push(`• Ghi chú: ${form.notes}`);
    lines.push('');

    lines.push('🛒 SẢN PHẨM CẦN BÁO GIÁ:');
    lines.push('───────────────────────');
    cartItems.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.name}`);
      lines.push(`   Mô tả: ${item.description}`);
      lines.push(`   Đơn vị: ${item.unit}`);
      lines.push(`   Số lượng: ${item.quantity}`);
      if (item.price) lines.push(`   Giá tham khảo: ${item.price}`);
      lines.push('');
    });

    lines.push('━━━━━━━━━━━━━━━━━━━━━');
    lines.push(`📅 Ngày gửi: ${new Date().toLocaleDateString('vi-VN')}`);
    lines.push('Vui lòng báo giá sỉ cho các sản phẩm trên. Xin cảm ơn!');

    return lines.join('\n');
  };

  // ── Send via chosen channel ──────────────────────────
  const handleSendViaChannel = async (channelId: string) => {
    const channel = CHANNELS.find(c => c.id === channelId);
    if (!channel) return;

    const message = buildMessage();

    // Copy message to clipboard for channels that don't support pre-fill
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback: select from textarea
    }

    // Open the channel URL
    const url = channel.buildUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');

    // Move to success
    setStep('success');
    clearCart();
  };

  const closeDrawer = () => {
    setIsCartOpen(false);
    setTimeout(() => {
      setStep('cart');
      setCopied(false);
      setForm({ name: '', phone: '', email: '', notes: '' });
    }, 300);
  };

  const inputClass = 'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 dark:bg-slate-950 dark:text-white focus:ring-2 focus:ring-primary-blue outline-none transition-all text-sm';

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeDrawer} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl z-[101] flex flex-col">

            {/* Header */}
            <div className="p-6 border-b border-border-grid flex items-center justify-between">
              <h2 className="text-xl font-bold text-text-dark dark:text-white">
                {step === 'cart' ? 'Sản phẩm đã chọn' :
                 step === 'form' ? 'Thông tin khách hàng' :
                 step === 'channel' ? 'Chọn kênh gửi báo giá' :
                 'Thành công'}
              </h2>
              <button onClick={closeDrawer} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors" aria-label="Đóng">
                <X size={20} className="text-slate-500" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto p-6">
              {/* ── Step 1: Cart items ──────────────────── */}
              {step === 'cart' && (
                cartItems.length > 0 ? (
                  <div className="space-y-6">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex gap-4">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-slate-100 dark:border-slate-800" loading="lazy" />
                        <div className="flex-grow">
                          <h3 className="font-bold text-sm text-text-dark dark:text-white mb-1">{item.name}</h3>
                          <p className="text-[10px] text-slate-500 mb-1 tracking-widest uppercase">Đơn vị: {item.unit}</p>
                          {item.price && <p className="text-xs font-bold text-accent-orange mb-2">{item.price}</p>}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded text-slate-500" aria-label="Giảm số lượng"><Minus size={14} /></button>
                              <span className="text-sm font-bold w-4 text-center dark:text-white">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded text-slate-500" aria-label="Tăng số lượng"><Plus size={14} /></button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500 transition-colors" aria-label="Xóa sản phẩm"><Trash2 size={16} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                      <ShoppingBag className="w-10 h-10 text-slate-400" />
                    </div>
                    <p className="text-slate-500 font-medium">Chưa chọn sản phẩm nào</p>
                    <p className="text-xs text-slate-400 mt-2">Hãy chọn sản phẩm để nhận báo giá</p>
                  </div>
                )
              )}

              {/* ── Step 2: Customer info form ─────────── */}
              {step === 'form' && (
                <form onSubmit={e => { e.preventDefault(); setStep('channel'); }} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Họ và tên *</label>
                    <input required type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} placeholder="Nguyễn Văn A" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Số điện thoại *</label>
                    <input required type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} placeholder="0889 xxx xxx" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass} placeholder="email@gmail.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Ghi chú</label>
                    <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className={`${inputClass} resize-none`} placeholder="Yêu cầu thêm..." />
                  </div>

                  {/* Preview message */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">📋 Xem trước nội dung gửi</p>
                    <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      <p className="font-bold">Sản phẩm ({totalItems}):</p>
                      {cartItems.map(item => (
                        <p key={item.id} className="pl-3">• {item.name} × {item.quantity} {item.unit}</p>
                      ))}
                    </div>
                  </div>
                </form>
              )}

              {/* ── Step 3: Choose channel ────────────── */}
              {step === 'channel' && (
                <div className="space-y-5">
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-6">
                    Chọn kênh bạn muốn gửi yêu cầu báo giá. Nội dung sẽ được tự động tạo sẵn.
                  </p>

                  <div className="space-y-3">
                    {CHANNELS.map(channel => (
                      <motion.button
                        key={channel.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSendViaChannel(channel.id)}
                        className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 ${channel.border} bg-gradient-to-r ${channel.bg} text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                      >
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                          <channel.icon size={24} />
                        </div>
                        <div className="flex-grow text-left">
                          <span className="font-bold text-base block">{channel.name}</span>
                          <span className="text-xs text-white/70">
                            {channel.supportsPreFill
                              ? 'Tin nhắn sẽ được điền sẵn'
                              : 'Nội dung được sao chép — chỉ cần dán'}
                          </span>
                        </div>
                        <Send size={18} className="text-white/80" />
                      </motion.button>
                    ))}
                  </div>

                  {/* Copy button */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(buildMessage());
                          setCopied(true);
                          setTimeout(() => setCopied(false), 3000);
                        } catch { /* fallback */ }
                      }}
                      className="w-full flex items-center justify-center gap-2 py-3 text-sm font-bold text-slate-500 dark:text-slate-400 hover:text-primary-blue bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary-blue/30 transition-all"
                    >
                      <Copy size={16} />
                      {copied ? '✅ Đã sao chép nội dung!' : 'Sao chép nội dung để dán thủ công'}
                    </button>
                  </div>
                </div>
              )}

              {/* ── Step 4: Success ───────────────────── */}
              {step === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-text-dark dark:text-white mb-2">Gửi yêu cầu thành công!</h3>
                  <p className="text-slate-500 text-sm mb-4">Nội dung báo giá đã được gửi qua kênh bạn chọn.</p>
                  {copied && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-primary-blue text-xs font-bold px-4 py-2 rounded-lg border border-blue-100 dark:border-blue-800/30">
                      📋 Nội dung đã được sao chép — hãy dán vào tin nhắn nếu cần
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-border-grid">
              {step === 'cart' && (
                <button disabled={cartItems.length === 0} onClick={() => setStep('form')}
                  className="w-full py-4 bg-primary-blue text-white rounded-xl font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all shadow-lg">
                  <Send size={18} /> Gửi yêu cầu báo giá ({totalItems})
                </button>
              )}
              {step === 'form' && (
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setStep('cart')} className="py-4 border-2 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold">Quay lại</button>
                  <button
                    onClick={() => { if (form.name && form.phone) setStep('channel'); }}
                    disabled={!form.name || !form.phone}
                    className="py-4 bg-primary-blue text-white rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90 transition-all shadow-lg"
                  >
                    Tiếp tục
                  </button>
                </div>
              )}
              {step === 'channel' && (
                <button onClick={() => setStep('form')} className="w-full py-4 border-2 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300 rounded-xl font-bold">
                  ← Quay lại chỉnh sửa
                </button>
              )}
              {step === 'success' && (
                <button onClick={closeDrawer} className="w-full py-4 bg-primary-blue text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg">Đóng</button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
