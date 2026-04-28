import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

// ── Hero slide images ──────────────────────────────────
import heroSlide1 from '../assets/images/large_bubble_wrap_1777124551149.png?w=900&format=webp';
import heroSlide2 from '../assets/images/hero_slide_tape.png?w=900&format=webp';
import heroSlide3 from '../assets/images/hero_slide_carton.png?w=900&format=webp';
import heroSlide4 from '../assets/images/hero_slide_pe_film.png?w=900&format=webp';

// ── Slide data ─────────────────────────────────────────
interface Slide {
  image: string;
  title: React.ReactNode;
  description: string;
  badge?: string;
  alt: string;
}

const SLIDES: Slide[] = [
  {
    image: heroSlide1,
    badge: 'Bán chạy nhất',
    alt: 'Xốp nổ bọc chống sốc cuộn lớn tại kho Customer GEP',
    title: (
      <>
        Chuyên cung cấp <br />
        vật liệu đóng gói <br />
        và <span className="text-accent-orange">bọc chống sốc</span>
      </>
    ),
    description:
      'Đầy đủ băng dính, túi bóng, xốp nổ, màng PE và nhiều vật liệu đóng gói khác.',
  },
  {
    image: heroSlide2,
    badge: 'Đa dạng sản phẩm',
    alt: 'Băng dính trong suốt cao cấp dùng đóng gói hàng hóa',
    title: (
      <>
        Băng dính <span className="text-accent-orange">cao cấp</span> <br />
        cho mọi nhu cầu <br />
        đóng gói
      </>
    ),
    description:
      'Băng dính trong, băng dính nâu, băng keo 2 mặt — chất lượng vượt trội, giá cả cạnh tranh.',
  },
  {
    image: heroSlide3,
    badge: 'Giá sỉ tốt nhất',
    alt: 'Thùng carton 3 lớp 5 lớp chất lượng cao đa kích thước',
    title: (
      <>
        Thùng carton <br />
        <span className="text-accent-orange">chất lượng cao</span> <br />
        đủ mọi kích cỡ
      </>
    ),
    description:
      'Thùng carton 3 lớp, 5 lớp, thùng chuyên dụng — đáp ứng mọi yêu cầu vận chuyển & lưu kho.',
  },
  {
    image: heroSlide4,
    badge: 'Hàng công nghiệp',
    alt: 'Màng PE quấn hàng bảo vệ sản phẩm khi vận chuyển',
    title: (
      <>
        Màng PE & <br />
        vật liệu <span className="text-accent-orange">bảo vệ hàng hóa</span> <br />
        chuyên nghiệp
      </>
    ),
    description:
      'Màng PE quấn tay, quấn máy, màng co nhiệt — bảo vệ tối ưu cho hàng hóa khi vận chuyển.',
  },
];

// ── Swipe threshold (px) ───────────────────────────────
const SWIPE_THRESHOLD = 50;
const AUTO_PLAY_MS = 6000;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');

  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (index: number, dir?: number) => {
      setDirection(dir ?? (index > current ? 1 : -1));
      setCurrent(index);
    },
    [current],
  );

  const next = useCallback(() => {
    goTo((current + 1) % SLIDES.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length, -1);
  }, [current, goTo]);

  // ── Auto-play ────────────────────────────────────────
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  // ── Pointer events (mouse + touch) ──────────────────
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
    setIsPaused(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const diff = e.clientX - dragStartX.current;
    if (diff < -SWIPE_THRESHOLD) next();
    else if (diff > SWIPE_THRESHOLD) prev();
    setTimeout(() => setIsPaused(false), 3000);
  };

  const handlePointerCancel = () => {
    isDragging.current = false;
    setTimeout(() => setIsPaused(false), 3000);
  };

  // ── Search handler — scroll to product section and set search ──
  const handleHeroSearch = () => {
    const productSection = document.getElementById('san-pham');
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth' });
      // Find the product search input and set its value
      setTimeout(() => {
        const searchInput = productSection.querySelector<HTMLInputElement>('input[type="text"]');
        if (searchInput) {
          // Trigger React-compatible input change
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype, 'value'
          )?.set;
          nativeInputValueSetter?.call(searchInput, heroSearch);
          searchInput.dispatchEvent(new Event('input', { bubbles: true }));
          searchInput.focus();
        }
      }, 600);
    }
  };

  const scrollToProducts = () => {
    document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth' });
  };

  // ── Animation variants ──────────────────────────────
  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  const slide = SLIDES[current];

  return (
    <section
      id="trang-chu"
      className="relative min-h-[85vh] flex flex-col justify-center pt-20 overflow-hidden bg-[#0a2e5c] select-none"
      aria-label="Trang chủ Customer GEP"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a2e5c] to-[#124285] -z-10" />

      <div
        ref={containerRef}
        className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center w-full my-auto touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {/* ── Left: text content ─────────────────────── */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`text-${current}`}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="text-white pt-10 lg:pt-0"
          >
            {slide.badge && (
              <span className="inline-block px-4 py-1.5 mb-5 text-sm font-semibold rounded-full bg-accent-orange/20 text-accent-orange border border-accent-orange/30 backdrop-blur-sm">
                {slide.badge}
              </span>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] mb-6">
              {slide.title}
            </h1>

            <p className="text-lg md:text-xl text-blue-100 max-w-lg mb-10 leading-relaxed font-light">
              {slide.description}
            </p>

            {/* Search bar */}
            <div className="flex bg-white rounded-md p-1.5 mb-10 w-full max-w-md shadow-lg">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={heroSearch}
                onChange={e => setHeroSearch(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleHeroSearch(); }}
                className="flex-grow px-4 outline-none text-slate-800 placeholder-slate-400 bg-transparent"
                aria-label="Tìm kiếm sản phẩm"
              />
              <button
                onClick={handleHeroSearch}
                className="bg-[#1a56db] text-white p-3 rounded hover:bg-blue-600 transition-colors"
                aria-label="Tìm kiếm"
              >
                <Search size={20} />
              </button>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={scrollToProducts}
                className="px-8 py-3 bg-accent-orange text-white rounded-md font-bold hover:bg-orange-600 transition-colors shadow-lg"
              >
                Xem sản phẩm
              </button>
              <a
                href="#lien-he"
                className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-md font-bold hover:bg-white hover:text-[#0a2e5c] transition-colors"
              >
                Liên hệ tư vấn
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Right: carousel image ──────────────────── */}
        <div className="relative hidden lg:flex justify-end items-center h-[480px] overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.img
              key={`img-${current}`}
              src={slide.image}
              alt={slide.alt}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="sync"
              draggable={false}
            />
          </AnimatePresence>

          {/* Overlay gradient for polish */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e5c]/30 to-transparent rounded-2xl pointer-events-none" />
        </div>
      </div>

      {/* ── Navigation arrows ────────────────────────── */}
      <button
        onClick={() => { prev(); setIsPaused(true); setTimeout(() => setIsPaused(false), 3000); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 hover:scale-110 z-10"
        aria-label="Slide trước"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={() => { next(); setIsPaused(true); setTimeout(() => setIsPaused(false), 3000); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-sm flex items-center justify-center text-white transition-all duration-200 hover:scale-110 z-10"
        aria-label="Slide tiếp"
      >
        <ChevronRight size={22} />
      </button>

      {/* ── Dot indicators ───────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i); setIsPaused(true); setTimeout(() => setIsPaused(false), 3000); }}
            aria-label={`Chuyển đến slide ${i + 1}`}
            className="group relative w-3 h-3 rounded-full transition-all duration-300 focus:outline-none"
          >
            <span
              className={`block w-full h-full rounded-full transition-all duration-300 ${
                i === current
                  ? 'bg-accent-orange scale-125 shadow-lg shadow-orange-500/40'
                  : 'bg-white/40 hover:bg-white/70'
              }`}
            />
            {i === current && (
              <motion.span
                layoutId="dot-ring"
                className="absolute -inset-1 rounded-full border-2 border-accent-orange/50"
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Progress bar (autoplay indicator) ────────── */}
      {!isPaused && (
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10">
          <motion.div
            key={`progress-${current}`}
            className="h-full bg-accent-orange/60"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: AUTO_PLAY_MS / 1000, ease: 'linear' }}
          />
        </div>
      )}
    </section>
  );
}
