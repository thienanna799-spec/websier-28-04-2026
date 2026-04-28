import { motion } from 'motion/react';
import { Award, Users, Package, TrendingUp } from 'lucide-react';

const ABOUT_IMAGES = [
  'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80',
  'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=400&q=80',
  'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&q=80',
  'https://images.unsplash.com/photo-1532622784044-edfb47e62d4e?w=400&q=80',
  'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=400&q=80',
  'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=400&q=80',
];

const STATS = [
  { icon: Award, value: '10+', label: 'Năm kinh nghiệm', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: Users, value: '2000+', label: 'Khách hàng', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/20' },
  { icon: Package, value: '50K+', label: 'Đơn hàng', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
  { icon: TrendingUp, value: '99%', label: 'Hài lòng', color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
];

export default function AboutUs() {
  return (
    <section id="ve-chung-toi" className="py-28 bg-white dark:bg-slate-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100/40 dark:bg-blue-900/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-orange-100/40 dark:bg-orange-900/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-accent-orange uppercase bg-orange-50 dark:bg-orange-500/10 rounded-full border border-orange-100 dark:border-orange-500/20">
            Về chúng tôi
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
            Giải pháp đóng gói tối ưu cho mọi doanh nghiệp
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images mosaic */}
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {ABOUT_IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                className={`relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 ${
                  i === 1 ? 'translate-y-4' : i === 4 ? 'translate-y-4' : ''
                }`}
              >
                <img
                  src={img}
                  alt={`Đóng gói ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            ))}
          </div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base">
              <p className="text-lg font-medium text-slate-800 dark:text-slate-200">
                Chúng tôi là đơn vị chuyên cung cấp vật liệu đóng gói, vật liệu bảo vệ hàng hóa và các giải pháp bọc chống sốc dành cho shop online, kho hàng, đơn vị vận chuyển và doanh nghiệp sản xuất.
              </p>
              <p>
                Với nhiều năm kinh nghiệm trong lĩnh vực đóng gói, chúng tôi cung cấp đầy đủ xốp nổ chống sốc, màng PE quấn hàng, băng dính, túi bóng đóng hàng, thùng carton và nhiều phụ kiện đóng gói khác.
              </p>
              <p>
                Chúng tôi cam kết chất lượng, giá tốt và giao hàng nhanh chóng, đáp ứng mọi nhu cầu đóng gói của khách hàng.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#lien-he"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 px-8 py-4 bg-gradient-to-r from-accent-orange to-orange-600 text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 w-fit flex items-center gap-2"
            >
              Tìm hiểu thêm
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
