import { MapPin, Phone, Mail, ArrowUp, Facebook, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';

const LOGO_URL = 'https://lh3.googleusercontent.com/d/1z8H8EFylPDsYjmuZvG8F8REP5dzOgcKw';

const PRODUCTS = ['Xốp nổ chống sốc', 'Băng dính công nghiệp', 'Túi niêm phong PE', 'Thùng carton 3-5 lớp', 'Màng PE quấn hàng'];
const LINKS = [
  { label: 'Về chúng tôi', href: '#ve-chung-toi' },
  { label: 'Chính sách bảo mật', href: '#lien-he' },
  { label: 'Điều khoản sử dụng', href: '#lien-he' },
  { label: 'Hướng dẫn mua hàng', href: '#san-pham' },
  { label: 'Hỗ trợ khách hàng', href: '#lien-he' },
];

const SOCIALS = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/dong.bachsi' },
  { icon: MessageCircle, label: 'Zalo', href: 'https://zalo.me/0889128836' },
  { icon: Send, label: 'Telegram', href: 'https://t.me/BachDong_DAVID' },
  { icon: Phone, label: 'Hotline', href: 'tel:+84889128836' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-slate-400 overflow-hidden" role="contentinfo">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-blue/40 to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <img src={LOGO_URL} alt="Customer GEP Logo" className="h-12 w-auto object-contain brightness-0 invert opacity-90" referrerPolicy="no-referrer" loading="lazy" />
            <p className="text-sm leading-relaxed text-slate-500 max-w-xs">
              Chuyên cung cấp giải pháp đóng gói toàn diện cho doanh nghiệp và cá nhân. Chất lượng hàng đầu, giá cả cạnh tranh.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target={s.href.startsWith('tel:') ? undefined : '_blank'}
                  rel={s.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-blue/20 hover:border-primary-blue/30 transition-all duration-300"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-accent-orange to-transparent rounded-full" />
              Sản phẩm
            </h4>
            <ul className="space-y-3.5 text-sm">
              {PRODUCTS.map(item => (
                <li key={item}>
                  <a href="#san-pham" className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-accent-orange transition-colors" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-primary-blue to-transparent rounded-full" />
              Liên kết
            </h4>
            <ul className="space-y-3.5 text-sm">
              {LINKS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white hover:translate-x-1 transition-all duration-200 inline-flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-primary-blue transition-colors" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest flex items-center gap-2">
              <span className="w-8 h-0.5 bg-gradient-to-r from-accent-orange to-transparent rounded-full" />
              Liên hệ
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start group">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary-blue/20 group-hover:border-primary-blue/30 transition-all">
                  <MapPin size={16} className="text-primary-blue" />
                </div>
                <span className="pt-1.5">123 Đường Vận Tải, Hà Nội</span>
              </li>
              <li className="flex gap-3 items-start group">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary-blue/20 group-hover:border-primary-blue/30 transition-all">
                  <Phone size={16} className="text-primary-blue" />
                </div>
                <a href="tel:+84889128836" className="pt-1.5 hover:text-white transition-colors">0889.128.836</a>
              </li>
              <li className="flex gap-3 items-start group">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary-blue/20 group-hover:border-primary-blue/30 transition-all">
                  <Mail size={16} className="text-primary-blue" />
                </div>
                <a href="mailto:info@geppack.vn" className="pt-1.5 hover:text-white transition-colors">info@geppack.vn</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 tracking-wider">
            © {new Date().getFullYear()} Customer GEP. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs text-slate-500 hover:text-white px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-primary-blue/20 hover:border-primary-blue/30 transition-all duration-300"
            aria-label="Về đầu trang"
          >
            <ArrowUp size={14} /> Về đầu trang
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
