export interface Product {
  id: string;
  name: string;
  category: 'Sembako' | 'Produk UMKM' | 'Hasil Pertanian' | 'Hasil Peternakan' | 'Produk Olahan' | 'Kerajinan' | 'Jasa' | 'Kuliner';
  price: number;
  unit: string;
  stock: number;
  rating: number;
  soldCount: number;
  image: string;
  description: string;
  producer: string;
  isPromo?: boolean;
  discountPrice?: number;
  badge?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'Berita' | 'Kegiatan' | 'UMKM' | 'Pertanian' | 'Pelatihan' | 'Keuangan';
  date: string;
  author: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface PotentialItem {
  id: string;
  title: string;
  category: string;
  iconName: string;
  image: string;
  description: string;
  highlights: string[];
  contactPerson?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kegiatan' | 'Produk' | 'Pelatihan' | 'Musyawarah' | 'Panen' | 'UMKM';
  image: string;
  date: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  businessName?: string;
  avatar: string;
  comment: string;
  rating: number;
  joinedYear: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Keanggotaan' | 'Simpan Pinjam' | 'Produk' | 'Legalitas';
}

export interface TeamMember {
  name: string;
  position: string;
  roleType: 'Pengurus' | 'Pengawas';
  avatar: string;
  phone?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WhatsAppContact {
  id: string;
  name: string;
  role: string;
  phone: string; // e.g. "081234567890" or "+62 812-3456-7890"
  waNumber: string; // e.g. "6281234567890"
  availableHours: string;
  avatar?: string;
  defaultMessage: string;
}

export interface MemberSubmission {
  id: string;
  fullName: string;
  nik: string;
  address: string;
  rw: string;
  phone: string;
  occupation: string;
  submittedAt: string;
  status: 'Pending' | 'Disetujui' | 'Ditolak' | 'Menunggu';
}

export interface MessageSubmission {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  submittedAt: string;
  status?: 'Baru' | 'Dibalas' | 'Selesai';
}
