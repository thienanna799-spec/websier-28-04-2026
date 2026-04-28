import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Star, Search, X, MessageSquare, ArrowRight } from 'lucide-react';
import { CATEGORIES, Product, MOCK_REVIEWS } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';

// ── Product Card ───────────────────────────────────────
function ProductCard({ product, onClick }: { product: Product; onClick: () => void }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35 }}
      className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full hover:shadow-xl hover:shadow-blue-900/8 transition-all duration-500 hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 cursor-pointer" onClick={onClick}>
        <img
          src={product.image}
          srcSet={product.imageSrcSet}
          sizes="(max-width: 768px) 50vw, 25vw"
          alt={`${product.name} - ${product.description}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
          decoding="async"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center pb-6">
          <span className="text-white text-sm font-bold flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            Xem chi tiết <ArrowRight size={14} />
          </span>
        </div>
        {/* Price badge */}
        {product.price && (
          <div className="absolute top-3 right-3 px-3 py-1.5 bg-gradient-to-r from-accent-orange to-orange-500 text-white text-xs font-bold rounded-full shadow-lg shadow-orange-500/30">
            {product.price}
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-grow flex flex-col items-center text-center">
        <h3
          className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-primary-blue transition-colors duration-300 mb-1.5 line-clamp-2 cursor-pointer"
          onClick={onClick}
        >
          {product.name}
        </h3>
        <p className="text-[11px] sm:text-xs text-slate-400 dark:text-gray-500 mb-4">{product.description}</p>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => addToCart(product)}
          className="mt-auto w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-primary-blue to-blue-600 text-white rounded-xl text-[11px] sm:text-xs font-bold hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5 transition-all duration-300"
          aria-label={`Chọn ${product.name} để nhận báo giá`}
        >
          <FileText size={14} /> Chọn để nhận báo giá
        </motion.button>
      </div>
    </motion.div>
  );
}

// ── Product Detail Modal ───────────────────────────────
function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addToCart } = useCart();
  const reviews = MOCK_REVIEWS.filter(r => r.productId === product.id);
  const avg = reviews.length ? +(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : 0;

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5" aria-label={`${rating} trên 5 sao`}>
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={16} className={s <= rating ? 'fill-yellow-400 text-yellow-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'} />
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-20 pb-4 sm:p-4" role="dialog" aria-modal="true" aria-label={`Chi tiết sản phẩm ${product.name}`}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-3xl shadow-2xl flex flex-col md:flex-row z-10 border border-slate-100 dark:border-slate-800"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2.5 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl backdrop-blur-sm transition-colors" aria-label="Đóng">
          <X size={18} className="text-slate-500" />
        </button>

        {/* Product info */}
        <div className="w-full md:w-1/2 p-6 md:p-8 md:border-r border-slate-100 dark:border-slate-800 flex flex-col bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-900/50">
          <div className="aspect-square bg-white dark:bg-slate-800 rounded-2xl overflow-hidden mb-6 border border-slate-100 dark:border-slate-700 shadow-inner">
            <img src={product.image} alt={`${product.name} - Chi tiết sản phẩm`} className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-3 mb-3">
            <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-primary-blue rounded-lg text-xs font-bold uppercase border border-blue-100 dark:border-blue-800/30">
              {product.category.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1.5">
              <Star className="fill-yellow-400 text-yellow-400 w-4 h-4" />
              <span className="font-bold text-sm text-slate-700 dark:text-slate-300">{avg || 'N/A'}</span>
              <span className="text-xs text-slate-400">({reviews.length})</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{product.name}</h2>
          {product.price && <div className="text-3xl font-extrabold text-accent-orange mb-4">{product.price}</div>}
          <p className="text-slate-500 dark:text-slate-400 mb-8 flex-grow leading-relaxed">{product.description}</p>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => { addToCart(product); onClose(); }}
            className="w-full py-4 bg-gradient-to-r from-primary-blue to-blue-600 text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
          >
            Chọn để nhận báo giá
          </motion.button>
        </div>

        {/* Reviews */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col bg-white dark:bg-slate-900">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
              <MessageSquare size={16} className="text-primary-blue" />
            </div>
            Đánh giá từ khách hàng
          </h3>
          <div className="flex-grow overflow-y-auto space-y-4 max-h-[60vh]">
            {reviews.length === 0 ? (
              <div className="text-center py-10 text-slate-400">
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-slate-300" />
                </div>
                <p className="font-medium">Chưa có đánh giá nào.</p>
              </div>
            ) : reviews.map(r => (
              <div key={r.id} className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{r.authorName}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{new Date(r.createdAt).toLocaleDateString('vi-VN')}</div>
                  </div>
                  {renderStars(r.rating)}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── Product Grid (main export) ─────────────────────────
export default function ProductGrid() {
  const { searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, filteredProducts } = useProducts();
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section id="san-pham" className="py-28 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950 relative overflow-hidden" aria-label="Danh sách sản phẩm">
      {/* Decorative */}
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-bl from-blue-50 to-transparent dark:from-blue-900/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-orange-50 to-transparent dark:from-orange-900/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-accent-orange uppercase bg-orange-50 dark:bg-orange-500/10 rounded-full border border-orange-100 dark:border-orange-500/20">
            Sản phẩm
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Tìm sản phẩm bạn cần</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto mb-10">
            Tìm kiếm nhanh hoặc lọc theo danh mục để tìm vật liệu đóng gói phù hợp
          </p>

          {/* Search */}
          <div className="relative w-full max-w-2xl mx-auto">
            <div className="flex bg-white dark:bg-slate-900 rounded-2xl p-2 border-2 border-slate-100 dark:border-slate-800 shadow-lg shadow-slate-900/5 focus-within:border-primary-blue focus-within:shadow-blue-500/10 transition-all duration-300">
              <div className="flex-grow flex items-center pl-4">
                <Search className="h-5 w-5 text-slate-300" />
                <input
                  type="text"
                  placeholder="Bạn tìm xốp nổ, băng dính...?"
                  value={searchTerm}
                  className="block w-full bg-transparent border-none py-3 px-3 text-base outline-none placeholder:text-slate-400 text-slate-900 dark:text-white"
                  onChange={e => setSearchTerm(e.target.value)}
                  aria-label="Tìm kiếm sản phẩm"
                />
              </div>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="p-3 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Xóa tìm kiếm"
                >
                  <X size={18} />
                </button>
              )}
              <button
                className="bg-gradient-to-r from-primary-blue to-blue-600 text-white px-8 py-3 rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                aria-label="Tìm kiếm"
              >
                Tìm kiếm
              </button>
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-10">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory('all')}
              data-category-id="all"
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-primary-blue to-blue-600 text-white border-transparent shadow-lg shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300 border-slate-100 dark:border-slate-800 hover:border-primary-blue/30 hover:text-primary-blue'
              }`}
            >
              Tất cả
            </motion.button>
            {CATEGORIES.map(cat => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(cat.id)}
                data-category-id={cat.id}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-primary-blue to-blue-600 text-white border-transparent shadow-lg shadow-blue-500/20'
                    : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-300 border-slate-100 dark:border-slate-800 hover:border-primary-blue/30 hover:text-primary-blue'
                }`}
              >
                {cat.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} onClick={() => setSelected(p)} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-xl text-slate-400 font-medium mb-4">Không tìm thấy sản phẩm phù hợp.</p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
              className="text-primary-blue font-bold hover:underline"
            >
              Xem tất cả sản phẩm
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { setSelectedCategory('all'); setSearchTerm(''); }}
            className="px-10 py-4 bg-transparent text-primary-blue border-2 border-primary-blue/20 rounded-2xl font-bold hover:bg-primary-blue hover:text-white hover:border-primary-blue hover:shadow-xl hover:shadow-blue-500/15 transition-all duration-300 flex items-center gap-2"
          >
            Xem tất cả sản phẩm
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
