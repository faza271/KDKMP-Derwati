import React, { useState } from 'react';
import { Camera, Eye, Calendar, Tag, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';

export const GaleriKegiatan: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = ['Semua', 'Kegiatan', 'Produk', 'Pelatihan', 'Musyawarah', 'Panen', 'UMKM'];

  const filteredGallery = selectedCategory === 'Semua' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  return (
    <section id="galeri" className="py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Camera className="w-3.5 h-3.5" /> Dokumentasi Foto
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Galeri Kegiatan & <span className="text-emerald-700 dark:text-emerald-400">Potensi Derwati</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Momen kebersamaan, panen raya, pelatihan UMKM, dan musyawarah anggota Koperasi Merah Putih.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center items-center space-x-2 overflow-x-auto no-scrollbar pb-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Masonry Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="relative h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer card-hover group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Badge Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" />
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="inline-block bg-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase mb-1">
                  {item.category}
                </span>
                <h3 className="font-bold text-sm leading-snug group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-300 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-emerald-400" /> {item.date}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-12">
              <div className="md:col-span-8 h-80 md:h-[450px] bg-black flex items-center justify-center">
                <img
                  src={activeLightbox.image}
                  alt={activeLightbox.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="md:col-span-4 p-6 flex flex-col justify-between text-white space-y-4">
                <div className="space-y-3">
                  <span className="bg-red-600 text-[10px] font-bold px-2.5 py-1 rounded uppercase">
                    {activeLightbox.category}
                  </span>
                  <h3 className="text-xl font-bold">{activeLightbox.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeLightbox.caption}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
                  Tanggal: <span className="text-white font-semibold">{activeLightbox.date}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
