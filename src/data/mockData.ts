import { Product, Article, PotentialItem, GalleryItem, Testimonial, FAQItem, TeamMember, WhatsAppContact } from '../types';

export const WHATSAPP_CONTACTS: WhatsAppContact[] = [
  {
    id: "wa-1",
    name: "Sekretariat & Keanggotaan",
    role: "Pendaftaran Anggota Baru & Informasi Umum",
    phone: "0812-3456-7890",
    waNumber: "6281234567890",
    availableHours: "Senin - Sabtu: 08.00 - 16.30 WIB",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    defaultMessage: "Halo Sekretariat KDKMP Derwati, saya ingin bertanya seputar pendaftaran anggota baru..."
  },
  {
    id: "wa-2",
    name: "Divisi Pemberdayaan UMKM",
    role: "Pendaftaran Produk & Pelatihan Usaha",
    phone: "0813-9876-5432",
    waNumber: "6281398765432",
    availableHours: "Senin - Jumat: 08.00 - 16.00 WIB",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    defaultMessage: "Halo Divisi UMKM KDKMP Derwati, saya pelaku UMKM Derwati ingin mendaftarkan produk usaha saya..."
  },
  {
    id: "wa-3",
    name: "Divisi Simpan Pinjam Syariah",
    role: "Konsultasi Permodalan & Pembiayaan",
    phone: "0819-2233-4455",
    waNumber: "6281922334455",
    availableHours: "Senin - Jumat: 08.30 - 15.30 WIB",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    defaultMessage: "Halo Divisi Simpan Pinjam KDKMP Derwati, saya mau konsultasi permodalan usaha..."
  },
  {
    id: "wa-4",
    name: "Layanan Sembako & Tani",
    role: "Pemesanan Beras, Sembako & Hasil Panen",
    phone: "0821-5566-7788",
    waNumber: "6282155667788",
    availableHours: "Setiap Hari: 07.00 - 17.00 WIB",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    defaultMessage: "Halo Layanan Sembako KDKMP Derwati, saya mau pesan sembako / hasil tani..."
  }
];

export const COOPERATIVE_INFO = {
  name: "Koperasi Desa/Kelurahan Merah Putih Derwati",
  shortName: "KDKMP Derwati",
  code: "KDKMP",
  abbreviation: "KDKMP",
  tagline: "Bersama Membangun Ekonomi Masyarakat Menuju Indonesia Maju",
  address: "Jl. Derwati No. 45, RT 02 / RW 03, Kelurahan Derwati, Kecamatan Rancasari, Kota Bandung, Jawa Barat 40292",
  phone: "+62 812-3456-7890",
  whatsapp: "6281234567890",
  email: "info@koperasiderwati.id",
  legalNo: "AHU-0012485.AH.01.26.TAHUN 2023",
  nikKoperasi: "3273050020001",
  establishedYear: 2021,
  totalMembers: 485,
  totalAssets: "Rp 1,85 Miliar",
  businessUnitsCount: 6,
  operatingHours: "Senin - Sabtu: 08.00 - 16.30 WIB",
  socials: {
    facebook: "https://facebook.com/koperasiderwati",
    instagram: "https://instagram.com/koperasiderwati",
    youtube: "https://youtube.com/@koperasiderwatibandung",
    whatsappGroup: "https://chat.whatsapp.com/sample group"
  }
};

export const DERWATI_PROFILE = {
  overview: "Kelurahan Derwati adalah salah satu kelurahan di Kecamatan Rancasari, Kota Bandung, Jawa Barat. Derwati dikenal sebagai wilayah strategis di Bandung Timur dengan perpaduan kawasan pemukiman, sentra UMKM kuliner & kerajinan, serta kawasan pertanian suburban yang subur.",
  areaSize: "2,15 km²",
  population: "14.280 Jiwa (3.920 KK)",
  livelihoods: ["Pedagang & UMKM (38%)", "Petani & Peternak (22%)", "Karyawan Swasta & Jasa (28%)", "Lainnya (12%)"],
  boundaries: {
    north: "Kelurahan Manhayar & Cisaranten Endah",
    south: "Kelurahan Cipamokolan & Sapan (Kab. Bandung)",
    east: "Desa Tegalluar (Kec. Bojongsoang)",
    west: "Kelurahan Rancabolang & Margasari"
  },
  facilities: [
    { title: "Pendidikan", count: "8 Sekolah (SD, SMP, SMA, Pesantren)", icon: "GraduationCap" },
    { title: "Kesehatan", count: "1 Puskesmas Pembantu, 12 Posyandu", icon: "HeartPulse" },
    { title: "Ibadah", count: "14 Masjid & Musala", icon: "Building2" },
    { title: "Ekonomi", count: "1 Pasar Tradisional, 85+ Lapak UMKM", icon: "Store" }
  ]
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "H. Asep Saifullah, S.E.",
    position: "Ketua Koperasi",
    roleType: "Pengurus",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    phone: "+62 812-1111-2222"
  },
  {
    name: "Hj. Nenden Rahmawati",
    position: "Wakil Ketua & Pemberdayaan UMKM",
    roleType: "Pengurus",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dedi Suhendar, S.T.",
    position: "Sekretaris",
    roleType: "Pengurus",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Rina Marlina, A.Md.",
    position: "Bendahara",
    roleType: "Pengurus",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Drs. H. Maman Abdurrahman",
    position: "Ketua Dewan Pengawas",
    roleType: "Pengawas",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Ir. Kurnia Wijaya",
    position: "Anggota Pengawas Audit & Keuangan",
    roleType: "Pengawas",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Beras Merah Putih Derwati Super (5kg)",
    category: "Hasil Pertanian",
    price: 68000,
    unit: "Karung 5kg",
    stock: 85,
    rating: 4.9,
    soldCount: 342,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600",
    description: "Beras wangi organik kualitas medium-super dipanen langsung dari persawahan Derwati Rancasari. Tanpa pemutih, pengawet, atau pewangi buatan.",
    producer: "Kelompok Tani Mekar Bakti Derwati",
    badge: "Terlaris",
    isPromo: true,
    discountPrice: 62000
  },
  {
    id: "p2",
    name: "Minyak Goreng Kita Merah Putih (2L)",
    category: "Sembako",
    price: 32000,
    unit: "Pouch 2 Liter",
    stock: 120,
    rating: 4.8,
    soldCount: 512,
    image: "https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&q=80&w=600",
    description: "Minyak goreng kelapa sawit murni kualitas premium subsidi koperasid khusus anggota dan warga Kelurahan Derwati.",
    producer: "Unit Distribusi Koperasi Merah Putih",
    badge: "Subsidi Anggota"
  },
  {
    id: "p3",
    name: "Keripik Tempe Renyah Khas Derwati",
    category: "Produk Olahan",
    price: 18000,
    unit: "Bungkus 250gr",
    stock: 45,
    rating: 4.9,
    soldCount: 210,
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&q=80&w=600",
    description: "Keripik tempe kedelai segar bumbu rempah Sunda gurih dan renyah. Diproduksi higienis oleh pengrajin UMKM binaan RW 04.",
    producer: "UMKM Tempe Barokah Derwati",
    badge: "UMKM Unggulan"
  },
  {
    id: "p4",
    name: "Telur Ayam Negeri Segar Derwati (1kg)",
    category: "Hasil Peternakan",
    price: 28000,
    unit: "1 kg (16-18 butir)",
    stock: 60,
    rating: 4.7,
    soldCount: 180,
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&q=80&w=600",
    description: "Telur ayam segar langsung dari peternakan rakyat Derwati. Kaya protein, cangkang tebal, dan kuning telur cerah alami.",
    producer: "Peternakan Ayam Mandiri RW 02",
    isPromo: true,
    discountPrice: 26000
  },
  {
    id: "p5",
    name: "Batik Tulis Motif Derwati Rancasari",
    category: "Kerajinan",
    price: 175000,
    unit: "Kain 2m x 1.15m",
    stock: 15,
    rating: 5.0,
    soldCount: 42,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600",
    description: "Kain batik karya ibu-ibu PKK Kelurahan Derwati dengan motif khas padi dan bunga melati air Rancasari. Bahan katun primisima halus.",
    producer: "Sanggar Batik Ibu Derwati",
    badge: "Eksklusif"
  },
  {
    id: "p6",
    name: "Sambal Cumi Asin Jeletot Derwati",
    category: "Kuliner",
    price: 25000,
    unit: "Botol 150gr",
    stock: 30,
    rating: 4.9,
    soldCount: 195,
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&q=80&w=600",
    description: "Sambal cumi pedas gurih garapan dapur UMKM kuliner Derwati. Tanpa pengawet sintesis, siap santap tahan hingga 3 bulan.",
    producer: "Dapur Dapoer Teh Nining Derwati",
    isPromo: true,
    discountPrice: 22000
  },
  {
    id: "p7",
    name: "Layanan Pembersihan & Perawatan AC Rumah",
    category: "Jasa",
    price: 75000,
    unit: "Per Unit AC",
    stock: 99,
    rating: 4.8,
    soldCount: 88,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600",
    description: "Jasa perbaikan & cuci AC profesional oleh pemuda Karang Taruna terlatih Derwati bersertifikasi resmi. Garansi 30 hari.",
    producer: "Unit Jasa Tekno Karang Taruna Derwati",
    badge: "Layanan Koperasi"
  },
  {
    id: "p8",
    name: "Madu Murni Hutan Multiflora (350ml)",
    category: "Produk Olahan",
    price: 85000,
    unit: "Botol Kaca 350ml",
    stock: 25,
    rating: 5.0,
    soldCount: 95,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=600",
    description: "Madu murni asli tanpa campuran gula, dipanen dari pembudidayaan lebah binaan koperasi Rancasari.",
    producer: "Kelompok Lebah Madu Rancasari"
  }
];

export const POTENTIALS: PotentialItem[] = [
  {
    id: "pot-1",
    title: "Sentra UMKM Kuliner Tradisional",
    category: "Kuliner & Industri",
    iconName: "Utensils",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600",
    description: "Derwati memiliki puluhan produsen makanan olahan khas Sunda mulai dari keripik tempe, batagor vacuum, olahan cumi, hingga kue basah tradisional.",
    highlights: ["85+ Pelaku UMKM Aktif", "Pasar Online Koperasi", "Sertifikasi Halal & PIRT Gratis"]
  },
  {
    id: "pot-2",
    title: "Pertanian Padi & Perkebunan Suburban",
    category: "Pertanian",
    iconName: "Sprout",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600",
    description: "Sawah produktif Derwati memasok padi bermutu tinggi bagi kawasan Kota Bandung dan sekitarnya dengan sistem irigasi teknis.",
    highlights: ["42 Hektar Sawah Produktif", "Kelompok Tani Mekar Bakti", "Pupuk Organik Binaan Koperasi"]
  },
  {
    id: "pot-3",
    title: "Peternakan Unggas & Perikanan Air Tawar",
    category: "Peternakan",
    iconName: "Egg",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=600",
    description: "Budidaya ayam petelur, lele, serta gurame dalam kolam terpal bioflok yang dikelola kelompok warga secara mandiri.",
    highlights: ["25 Kolam Bioflok Lele", "Peternakan Ayam Bertelur Harian", "Suplai Rutin ke Koperasi"]
  },
  {
    id: "pot-4",
    title: "Kerajinan Kriya & Batik Tulis",
    category: "Ekonomi Kreatif",
    iconName: "Palette",
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=600",
    description: "Kerajinan tangan daur ulang, anyaman bambu modern, serta kain batik tulis motif Derwati yang diminati pasar lokal dan nasional.",
    highlights: ["Kelompok Ibu Kreatif PKK", "Pameran Kerajinan Daerah", "Produksi Ramah Lingkungan"]
  },
  {
    id: "pot-5",
    title: "Pasar & Perdagangan Kelurahan",
    category: "Perdagangan",
    iconName: "ShoppingBag",
    image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=600",
    description: "Pusat aktivitas ekonomi warga yang menjual berbagai kebutuhan pokok, sayuran segar, sembako, dan alat rumah tangga.",
    highlights: ["Grosir Sembako Murah", "Layanan Pesan Antar Koperasi", "Kredit Modal Usaha"]
  },
  {
    id: "pot-6",
    title: "Jasa & Layanan Tekno Koperasi",
    category: "Jasa & Inovasi",
    iconName: "Wrench",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600",
    description: "Unit jasa pemeliharaan rumah, kelistrikan, servicing AC, bengkel motor, dan logistik lokal yang diberdayakan dari tenaga lokal.",
    highlights: ["Teknisi Karang Taruna", "Respon Cepat Layanan", "Harga Terjangkau Standar Koperasi"]
  }
];

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "Koperasi Merah Putih Derwati Resmikan Unit Layanan Sembako Murah bagi Anggota",
    slug: "peresmian-unit-sembako-murah-derwati",
    category: "Berita",
    date: "20 Juli 2026",
    author: "Tim Humas Koperasi",
    readTime: "3 menit",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600",
    summary: "Program pendaftaran toko sembako murah resmi dibuka untuk membantu menjaga stabilitas harga kebutuhan pokok warga Kelurahan Derwati.",
    content: `Kelurahan Derwati kini memiliki fasilitas sentra sembako murah yang dikelola oleh Koperasi Desa/Kelurahan Merah Putih Derwati. Acara peresmian dihadiri oleh Camat Rancasari, Lurah Derwati, serta tokoh masyarakat setempat.\n\nDalam sambutannya, Ketua Koperasi H. Asep Saifullah menyampaikan bahwa unit ini bertujuan untuk menekan angka inflasi bahan pokok serta memberikan kemudahan akses bahan makanan berkualitas tinggi dengan harga produsen bagi seluruh anggota dan masyarakat.`,
    tags: ["Sembako", "Program Koperasi", "Ekonomi Kerakyatan"]
  },
  {
    id: "art-2",
    title: "Pelatihan Digital Marketing & Sertifikasi Halal Gratis bagi 50 Pelaku UMKM Derwati",
    slug: "pelatihan-digital-marketing-umkm-derwati",
    category: "Pelatihan",
    date: "14 Juli 2026",
    author: "Rina Marlina",
    readTime: "4 menit",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600",
    summary: "Kolaborasi Koperasi dengan Dinas Koperasi & UMKM Kota Bandung dalam memperluas jangkauan pasar produk lokal Derwati secara digital.",
    content: `Sebanyak 50 pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) dari berbagai RW di Kelurahan Derwati mengikuti pelatihan kewirausahaan digital dan pendampingan sertifikasi Halal PIRT gratis. Peserta diajarkan teknik potret produk, manajemen media sosial, hingga pencatatan keuangan sederhana.`,
    tags: ["UMKM", "Pelatihan", "Digital Marketing"]
  },
  {
    id: "art-3",
    title: "Panen Raya Padi Organik Derwati: Koperasi Siap Tampung Hasil Panen Petani Lokal",
    slug: "panen-raya-padi-organik-derwati",
    category: "Pertanian",
    date: "02 Juli 2026",
    author: "Dedi Suhendar",
    readTime: "3 menit",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=600",
    summary: "Koperasi menjamin harga serapan gabah petani Derwati di atas standar rata-rata pasar untuk menjaga kesejahteraan petani.",
    content: `Musim panen padi organik di areal persawahan Derwati berjalan sukses dengan estimasi hasil panen mencapai 180 ton gabah kering panen. Melalui sistem *off-taker*, Koperasi Merah Putih Derwati membeli hasil panen langsung dari petani tanpa perantara calo.`,
    tags: ["Panen Raya", "Pertanian", "Beras Derwati"]
  },
  {
    id: "art-4",
    title: "Laporan Rapat Anggota Tahunan (RAT) 2025: Pembagian SHU Meningkat 24%",
    slug: "laporan-rat-2025-pembagian-shu",
    category: "Keuangan",
    date: "18 Juni 2026",
    author: "Tim Pengawas Koperasi",
    readTime: "5 menit",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
    summary: "Hasil audit independen menunjukkan pertumbuhan aset positif serta pembagian Sisa Hasil Usaha (SHU) yang meningkat signifikan.",
    content: `Pelaksanaan Rapat Anggota Tahunan (RAT) Koperasi Merah Putih Derwati menetapkan laporan keuangan tahun buku 2025 disahkan dengan predikat Sehat Tanpa Pengecualian. Total SHU yang dibagikan kepada anggota meningkat 24% berkat kinerja unit usaha sembako dan simpan pinjam.`,
    tags: ["RAT", "SHU", "Keuangan Transparent"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Rapat Anggota Tahunan (RAT) Koperasi",
    category: "Musyawarah",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    date: "18 Juni 2026",
    caption: "Suasana musyawarah kekeluargaan anggota Koperasi Merah Putih Derwati dalam RAT."
  },
  {
    id: "gal-2",
    title: "Panen Padi Organik Sawah Derwati",
    category: "Panen",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800",
    date: "02 Juli 2026",
    caption: "Momen kebersamaan kelompok tani saat melangsungkan panen raya beras Derwati."
  },
  {
    id: "gal-3",
    title: "Pameran Produk UMKM Unggulan",
    category: "UMKM",
    image: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800",
    date: "10 Mei 2026",
    caption: "Stand produk makanan olahan & kerajinan tangan binaan koperasi di festival Rancasari."
  },
  {
    id: "gal-4",
    title: "Pelatihan Kewirausahaan Ibu-Ibu PKK",
    category: "Pelatihan",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
    date: "14 Juli 2026",
    caption: "Pelatihan pembukuan keuangan mandiri dan pengemasan produk UMKM."
  },
  {
    id: "gal-5",
    title: "Penyaluran Bantuan Sembako Murah",
    category: "Kegiatan",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800",
    date: "20 Juli 2026",
    caption: "Antrean teratur warga Derwati saat pengambilan paket beras dan minyak murah."
  },
  {
    id: "gal-6",
    title: "Katalog Produk Olahan & Kerajinan Batik",
    category: "Produk",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800",
    date: "05 April 2026",
    caption: "Hasil karya batik tulis dan kerajinan tangan berkualitas ekspor buatan warga."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Ibu Imas Rohayati",
    role: "Pemilik UMKM Keripik Tempe (RW 04)",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    comment: "Sejak bergabung menjadi anggota Koperasi Merah Putih Derwati, produk keripik tempe saya dibantu pemasaran hingga masuk ritel. Modal usaha dan pelatihan sertifikasi Halal juga didampingi penuh!",
    rating: 5,
    joinedYear: "2022"
  },
  {
    id: "t2",
    name: "Pak Mang Oded",
    role: "Petani Padi (Kelompok Tani Mekar)",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
    comment: "Alhamdulillah panen padi kami dibeli langsung oleh Koperasi dengan harga adil tanpa tengkulak. Pupuk murah juga selalu tersedia tepat waktu waktu masa tanam.",
    rating: 5,
    joinedYear: "2021"
  },
  {
    id: "t3",
    name: "Bu Ceceh Kurniawati",
    role: "Ibu Rumah Tangga & Anggota Aktif",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=300",
    comment: "Sangat terbantu dengan unit sembako Koperasi. Harga beras, minyak, dan gula jauh lebih murah dibanding toko umum, ditambah tiap akhir tahun dapat Sisa Hasil Usaha (SHU).",
    rating: 5,
    joinedYear: "2023"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Keanggotaan",
    question: "Siapa saja yang bisa menjadi anggota Koperasi Merah Putih Derwati?",
    answer: "Seluruh warga yang berdomisili atau memiliki usaha di wilayah Kelurahan Derwati, Kecamatan Rancasari, Kota Bandung dapat mendaftar menjadi anggota dengan melampirkan fotokopi KTP dan KK."
  },
  {
    id: "faq-2",
    category: "Keanggotaan",
    question: "Berapa simpanan pokok dan simpanan wajib di Koperasi?",
    answer: "Simpanan Pokok sebesar Rp 100.000,- (dibayarkan sekali saat awal mendaftar) dan Simpanan Wajib sebesar Rp 20.000,- per bulan. Seluruh simpanan merupakan modal bersama yang akan diperhitungkan dalam pembagian SHU tahunan."
  },
  {
    id: "faq-3",
    category: "Produk",
    question: "Bagaimana cara memesan produk UMKM atau Sembako melalui website ini?",
    answer: "Anda dapat memilih produk pada menu 'Katalog Produk', klik tombol 'Detail' atau 'Pesan via WhatsApp'. Sistem akan mengarahkan pesan pemesanan langsung ke pengurus koperasi / produsen UMKM terkait."
  },
  {
    id: "faq-4",
    category: "Simpan Pinjam",
    question: "Apakah Koperasi menyediakan fasilitasi permodalan bagi UMKM?",
    answer: "Ya, Koperasi menyediakan program Simpan Pinjam Syariah / Produktif khusus anggota aktif untuk tambahan modal kerja UMKM dengan margin terjangkau dan proses mudah tanpa jaminan rumit."
  },
  {
    id: "faq-5",
    category: "Legalitas",
    question: "Apakah Koperasi Merah Putih Derwati memiliki izin resmi?",
    answer: "Tentu saja. Koperasi terdaftar resmi di Kementerian Hukum dan HAM RI (No. AHU-0012485.AH.01.26.TAHUN 2023) dan memiliki Nomor Induk Koperasi (NIK) terverifikasi Kementerian Koperasi & UMKM."
  }
];

export const MEMBER_SUBMISSIONS: import('../types').MemberSubmission[] = [
  {
    id: "sub-101",
    fullName: "Ahmad Subagja",
    nik: "3273181203890002",
    phone: "081234567891",
    address: "Jl. Derwati No. 45, RT 02 / RW 03",
    rw: "03",
    occupation: "Pelaku UMKM Kuliner",
    submittedAt: "22 Mei 2026, 09.30 WIB",
    status: "Menunggu"
  },
  {
    id: "sub-102",
    fullName: "Siti Maryam",
    nik: "3273185507920005",
    phone: "085721345678",
    address: "Gang Masjid Al-Hikmah, RT 01 / RW 05",
    rw: "05",
    occupation: "Ibu Rumah Tangga",
    submittedAt: "20 Mei 2026, 14.15 WIB",
    status: "Disetujui"
  }
];

export const MESSAGE_SUBMISSIONS: import('../types').MessageSubmission[] = [
  {
    id: "msg-201",
    name: "Budi Santoso",
    phone: "081322114455",
    subject: "Kemitraan UMKM Sembako",
    message: "Saya pemilik warung kelontong di RW 04, ingin menanyakan syarat kulakan beras Merah Putih dalam jumlah besar untuk dijual kembali.",
    submittedAt: "23 Mei 2026, 10.05 WIB",
    status: "Baru"
  },
  {
    id: "msg-202",
    name: "Dewi Kartika",
    phone: "087899001122",
    subject: "Konsultasi Pinjaman Modal",
    message: "Mohon informasi jam pelayanan kantor untuk konsultasi pengajuan simpan pinjam syariah modal usaha katering.",
    submittedAt: "21 Mei 2026, 16.40 WIB",
    status: "Dibalas"
  }
];
