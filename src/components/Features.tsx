import { ShieldCheck, Truck, HeadphonesIcon, DollarSign, Maximize } from 'lucide-react';
import { motion } from 'motion/react';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Chuyên sâu\nbọc chống sốc',
    desc: 'Đa dạng, chất lượng cao',
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800/30',
    glow: 'group-hover:shadow-blue-500/10',
  },
  {
    icon: DollarSign,
    title: 'Giá sỉ\ncạnh tranh',
    desc: 'Tiết kiệm chi phí tối đa',
    color: 'text-orange-600',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    border: 'border-orange-100 dark:border-orange-800/30',
    glow: 'group-hover:shadow-orange-500/10',
  },
  {
    icon: Maximize,
    title: 'Đa dạng kích thước\nvà mẫu mã',
    desc: 'Phù hợp mọi nhu cầu',
    color: 'text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    border: 'border-amber-100 dark:border-amber-800/30',
    glow: 'group-hover:shadow-amber-500/10',
  },
  {
    icon: Truck,
    title: 'Giao hàng nhanh\ntoàn quốc',
    desc: 'Đúng hẹn, đúng số lượng',
    color: 'text-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    border: 'border-blue-100 dark:border-blue-800/30',
    glow: 'group-hover:shadow-blue-500/10',
  },
  {
    icon: HeadphonesIcon,
    title: 'Tư vấn miễn phí\nhỗ trợ 24/7',
    desc: 'Đồng hành cùng bạn',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-100 dark:border-emerald-800/30',
    glow: 'group-hover:shadow-emerald-500/10',
  },
];

export default function Features() {
  return (
    <section className="py-6 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-slate-50 via-white to-blue-50/50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/50 rounded-3xl py-8 px-4 md:px-8 border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className={`group flex gap-4 items-start p-3 rounded-2xl hover:bg-white dark:hover:bg-slate-800/50 hover:shadow-lg ${f.glow} transition-all duration-300 cursor-default`}
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${f.bg} border ${f.border} transition-all duration-300`}
                >
                  <f.icon className={`w-5 h-5 ${f.color}`} />
                </motion.div>
                <div>
                  <h3 className="font-bold text-sm text-slate-800 dark:text-gray-200 mb-1 whitespace-pre-line leading-tight">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
