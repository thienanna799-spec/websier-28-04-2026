import { motion } from 'motion/react';
import { CATEGORIES } from '../data/products';
import { ArrowRight } from 'lucide-react';

export default function CategoryGrid() {
  const scrollToCategory = (categoryId: string) => {
    const productSection = document.getElementById('san-pham');
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth' });
      // Find the matching category filter button and click it
      setTimeout(() => {
        const buttons = productSection.querySelectorAll<HTMLButtonElement>('button');
        buttons.forEach(btn => {
          if (btn.dataset.categoryId === categoryId) {
            btn.click();
          }
        });
      }, 600);
    }
  };

  return (
    <section className="py-24 bg-bg-light dark:bg-slate-950 relative overflow-hidden" aria-label="Danh mục sản phẩm">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50 to-transparent dark:from-blue-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-50 to-transparent dark:from-orange-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-accent-orange uppercase bg-orange-50 dark:bg-orange-500/10 rounded-full border border-orange-100 dark:border-orange-500/20">
            Danh mục nổi bật
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Sản phẩm chính của chúng tôi
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Đa dạng vật liệu đóng gói chất lượng cao, đáp ứng mọi nhu cầu từ cá nhân đến doanh nghiệp
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8 }}
              onClick={() => scrollToCategory(cat.id)}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:shadow-blue-900/8 transition-shadow duration-500"
            >
              {/* Image container */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={cat.image}
                  alt={`Danh mục ${cat.name} - Vật liệu đóng gói Customer GEP`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/80 via-primary-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                  <span className="text-white text-xs font-bold flex items-center gap-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    Xem chi tiết <ArrowRight size={14} />
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className="p-4 text-center">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-primary-blue transition-colors duration-300">
                  {cat.name}
                </h3>
              </div>

              {/* Accent line at top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-blue to-accent-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
