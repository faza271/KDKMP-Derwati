import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, Search, Filter, Star, Eye, MessageCircle, 
  Plus, Check, Sparkles, Tag, ArrowUpDown
} from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface ProdukKoperasiProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProdukKoperasi: React.FC<ProdukKoperasiProps> = ({
  onSelectProduct,
  onAddToCart
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const categories = [
    'Semua',
    'Sembako',
    'Hasil Pertanian',
    'Hasil Peternakan',
    'Produk Olahan',
    'Kerajinan',
    'Jasa'
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.producer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return (a.discountPrice || a.price) - (b.discountPrice || b.price);
      if (sortBy === 'price-high') return (b.discountPrice || b.price) - (a.discountPrice || a.price);
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const handleAddCartClick = (product: Product) => {
    onAddToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const handleWhatsAppOrder = (product: Product) => {
    const text = encodeURIComponent(
      `Halo Pengurus Koperasi Merah Putih Derwati,\nSaya ingin memesan:\n- Produk: ${product.name}\n- Harga: Rp ${(product.discountPrice || product.price).toLocaleString('id-ID')}\n- Produsen: ${product.producer}\n\nMohon info ketersediaan stok & cara pembayaran.`
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  return (
    <section id="produk" className="py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <ShoppingBag className="w-3.5 h-3.5" /> Etalase Produk
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Katalog Produk Unggulan <span className="text-emerald-700 dark:text-emerald-400">Koperasi Derwati</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Dukung UMKM lokal Derwati dengan membeli bahan pangan, olahan kuliner, kerajinan, dan layanan jasa berkualitas langsung dari warga.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 mb-10 space-y-4 shadow-2xs">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Cari beras, minyak, keripik..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-slate-700 pl-10 pr-4 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" /> Urutkan:
              </span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none"
              >
                <option value="default">Paling Sesuai</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
              </select>
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-800 dark:text-slate-200">Tidak ada produk ditemukan</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Coba gunakan kata kunci lain atau ubah kategori filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((p) => {
              const currentPrice = p.discountPrice || p.price;
              const isAdded = addedIds[p.id];

              return (
                <div
                  key={p.id}
                  className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xs card-hover flex flex-col justify-between group"
                >
                  {/* Image & Badges */}
                  <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-700">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {p.badge && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shadow-sm uppercase">
                        {p.badge}
                      </span>
                    )}

                    {p.isPromo && (
                      <span className="absolute top-3 right-3 bg-amber-500 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                        PROMO
                      </span>
                    )}

                    <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-lg flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{p.rating} ({p.soldCount} terjual)</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex justify-between items-start text-[11px] text-slate-500 dark:text-slate-400 font-semibold mb-1">
                        <span>{p.category}</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">Stok: {p.stock}</span>
                      </div>

                      <h3 
                        onClick={() => onSelectProduct(p)}
                        className="font-bold text-slate-900 dark:text-white text-sm hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer line-clamp-2"
                      >
                        {p.name}
                      </h3>

                      <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 line-clamp-1">
                        Produsen: {p.producer}
                      </p>
                    </div>

                    {/* Price Block */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700 space-y-3">
                      <div>
                        {p.discountPrice ? (
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-base font-extrabold text-red-600 dark:text-red-400">
                              Rp {p.discountPrice.toLocaleString('id-ID')}
                            </span>
                            <span className="text-[11px] text-slate-400 line-through">
                              Rp {p.price.toLocaleString('id-ID')}
                            </span>
                          </div>
                        ) : (
                          <span className="text-base font-extrabold text-slate-900 dark:text-white">
                            Rp {p.price.toLocaleString('id-ID')}
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 block font-normal">/ {p.unit}</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          onClick={() => onSelectProduct(p)}
                          className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2 rounded-xl flex items-center justify-center"
                          title="Detail Produk"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleAddCartClick(p)}
                          className={`text-xs font-semibold py-2 rounded-xl flex items-center justify-center transition-all ${
                            isAdded
                              ? 'bg-emerald-800 text-white'
                              : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200'
                          }`}
                          title="Tambah ke Keranjang"
                        >
                          {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => handleWhatsAppOrder(p)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 rounded-xl flex items-center justify-center"
                          title="Pesan via WhatsApp"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
