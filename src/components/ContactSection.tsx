import { MessageCircle, Facebook, Phone, ArrowRight, Sparkles, Send } from 'lucide-react';
import { motion } from 'motion/react';

const CONTACTS = [
  {
    name: 'Zalo',
    icon: MessageCircle,
    bg: 'from-blue-500 to-blue-600',
    shadow: 'shadow-blue-500/30',
    desc: '0889 128 836',
    href: 'https://zalo.me/0889128836',
  },
  {
    name: 'Messenger',
    icon: Facebook,
    bg: 'from-blue-600 to-blue-800',
    shadow: 'shadow-blue-700/30',
    desc: 'Nhắn tin qua Messenger',
    href: 'https://m.me/dong.bachsi',
  },
  {
    name: 'Telegram',
    icon: Send,
    bg: 'from-sky-500 to-sky-600',
    shadow: 'shadow-sky-500/30',
    desc: '@BachDong_DAVID',
    href: 'https://t.me/BachDong_DAVID',
  },
  {
    name: 'Hotline',
    icon: Phone,
    bg: 'from-accent-orange to-orange-600',
    shadow: 'shadow-orange-500/30',
    desc: '0889 128 836',
    href: 'tel:+84889128836',
  },
];

export default function ContactSection() {
  return (
    <>
      <section id="lien-he" className="py-28 bg-gradient-to-b from-bg-light to-white dark:from-slate-900 dark:to-slate-950 relative overflow-hidden" aria-label="Liên hệ">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-primary-blue/5 to-transparent dark:from-primary-blue/3 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-20 w-64 h-64 bg-orange-100/30 dark:bg-orange-900/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-20 w-64 h-64 bg-blue-100/30 dark:bg-blue-900/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-accent-orange uppercase bg-orange-50 dark:bg-orange-500/10 rounded-full border border-orange-100 dark:border-orange-500/20">
              <Sparkles size={14} /> Liên hệ
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-5"
          >
            Nhận tư vấn và báo giá
            <br />
            <span className="bg-gradient-to-r from-primary-blue to-accent-orange bg-clip-text text-transparent">
              ngay hôm nay
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 dark:text-gray-400 mb-14 max-w-xl mx-auto text-lg leading-relaxed"
          >
            Liên hệ để nhận báo giá sỉ tốt nhất hoặc tư vấn vật liệu đóng gói phù hợp.
          </motion.p>

          {/* Contact cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {CONTACTS.map((c, i) => (
              <motion.a
                key={i}
                href={c.href}
                target={c.href.startsWith('tel:') ? undefined : '_blank'}
                rel={c.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`bg-gradient-to-br ${c.bg} p-5 sm:p-6 rounded-3xl text-white flex flex-col items-center gap-3 shadow-xl ${c.shadow} hover:shadow-2xl transition-shadow duration-300 group`}
                aria-label={`Liên hệ qua ${c.name}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <c.icon size={24} />
                </div>
                <div>
                  <span className="font-bold text-base block">{c.name}</span>
                  <span className="text-xs text-white/70 block mt-1">{c.desc}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-white/15 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20 group-hover:bg-white/25 transition-colors">
                  Liên hệ ngay <ArrowRight size={10} />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Floating contact buttons */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
        {CONTACTS.map((c, i) => (
          <motion.a
            key={i}
            href={c.href}
            target={c.href.startsWith('tel:') ? undefined : '_blank'}
            rel={c.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 + i * 0.15, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${c.bg} text-white flex items-center justify-center shadow-xl ${c.shadow} border-[3px] border-white dark:border-slate-800`}
            aria-label={`Liên hệ qua ${c.name}`}
          >
            <c.icon size={22} />
            {c.name === 'Hotline' && (
              <span className="absolute inset-0 rounded-2xl border-2 border-orange-400 animate-ping opacity-40" />
            )}
          </motion.a>
        ))}
      </div>
    </>
  );
}
