import bubbleWrapSrc from '../assets/images/bubble_wrap_1777124533441.png?w=800&format=webp';
import bubbleWrapSrcSet from '../assets/images/bubble_wrap_1777124533441.png?w=400;800;1200&format=webp&as=srcset';
import largeBubbleWrapSrc from '../assets/images/large_bubble_wrap_1777124551149.png?w=800&format=webp';
import clearTapeSrc from '../assets/images/clear_tape_1777124570250.png?w=800&format=webp';
import clearTapeSrcSet from '../assets/images/clear_tape_1777124570250.png?w=400;800;1200&format=webp&as=srcset';
import bubbleMailerSrc from '../assets/images/bubble_mailer_1777124601209.png?w=800&format=webp';
import bubbleMailerSrcSet from '../assets/images/bubble_mailer_1777124601209.png?w=400;800;1200&format=webp&as=srcset';
import peStretchFilmSrc from '../assets/images/pe_stretch_film_1777124638241.png?w=800&format=webp';
import peStretchFilmSrcSet from '../assets/images/pe_stretch_film_1777124638241.png?w=400;800;1200&format=webp&as=srcset';
import cartonBox3Src from '../assets/images/carton_box_3_1777124654049.png?w=800&format=webp';
import cartonBox3SrcSet from '../assets/images/carton_box_3_1777124654049.png?w=400;800;1200&format=webp&as=srcset';
import cartonBox5Src from '../assets/images/carton_box_5_1777124670911.png?w=800&format=webp';
import cartonBox5SrcSet from '../assets/images/carton_box_5_1777124670911.png?w=400;800;1200&format=webp&as=srcset';

// ── Types ──────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageSrcSet?: string;
  price?: string;
  unit: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// ── Categories ─────────────────────────────────────────
export const CATEGORIES = [
  { id: 'bubble-wrap', name: 'Bọc chống sốc', image: largeBubbleWrapSrc },
  { id: 'tape',        name: 'Băng dính',      image: clearTapeSrc },
  { id: 'bag',         name: 'Túi bóng',       image: bubbleMailerSrc },
  { id: 'pe-film',     name: 'Màng PE',        image: peStretchFilmSrc },
  { id: 'carton',      name: 'Thùng carton',   image: cartonBox3Src },
  { id: 'paper',       name: 'Giấy chèn hàng', image: cartonBox5Src },
] as const;

// ── Products ───────────────────────────────────────────
export const PRODUCTS: Product[] = [
  {
    id: '1', name: 'Xốp nổ 2 lớp', category: 'bubble-wrap',
    description: 'Cuộn 1m x 100m.', image: bubbleWrapSrc,
    imageSrcSet: bubbleWrapSrcSet, unit: 'Cuộn', price: '150.000đ',
  },
  {
    id: '3', name: 'Băng dính trong', category: 'tape',
    description: '48mm x 100y', image: clearTapeSrc,
    imageSrcSet: clearTapeSrcSet, unit: 'Cuộn', price: '15.000đ',
  },
  {
    id: '5', name: 'Túi bóng khí', category: 'bag',
    description: '20x30cm', image: bubbleMailerSrc,
    imageSrcSet: bubbleMailerSrcSet, unit: 'Túi', price: '300đ',
  },
  {
    id: '7', name: 'Màng PE quấn tay', category: 'pe-film',
    description: '17mic x 500mm', image: peStretchFilmSrc,
    imageSrcSet: peStretchFilmSrcSet, unit: 'Cuộn', price: '25.000đ',
  },
  {
    id: '8', name: 'Thùng carton 3 lớp', category: 'carton',
    description: '40x30x30cm', image: cartonBox3Src,
    imageSrcSet: cartonBox3SrcSet, unit: 'Thùng', price: '8.000đ',
  },
  {
    id: '9', name: 'Giấy chèn tổ ong', category: 'paper',
    description: '30cm x 100m', image: cartonBox5Src,
    imageSrcSet: cartonBox5SrcSet, unit: 'Cuộn', price: '45.000đ',
  },
];

// ── Hero image (export riêng cho Hero section) ─────────
export const HERO_IMAGE = largeBubbleWrapSrc;

// ── Mock reviews ───────────────────────────────────────
export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', productId: '1', authorName: 'Nguyễn Văn A', rating: 5,
    comment: 'Chất lượng xốp rất dẻo dai, đóng gói an tâm hẳn.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: 'r2', productId: '1', authorName: 'Trần Thị B', rating: 4,
    comment: 'Giao hàng nhanh, giá hợp lý. Sẽ ủng hộ shop thêm.',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: 'r3', productId: '3', authorName: 'Lê C', rating: 5,
    comment: 'Băng dính rất chắc chắn, không bị đứt ngang.',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString() },
];
