import React from 'react';
import { ShieldCheck, ArrowRight, ShoppingBag, Users, Sprout, Store, HeartHandshake, Award, CheckCircle2 } from 'lucide-react';
import { COOPERATIVE_INFO } from '../data/mockData';

interface HeroSectionProps {
  onOpenRegisterModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenRegisterModal }) => {
  return (
    <section id="hero" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-red-50/50 via-white to-emerald-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      
      {/* Background Decorative Pattern & Glow */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-100 to-emerald-100 dark:from-red-950/60 dark:to-emerald-950/60 border border-red-200 dark:border-red-900/50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
              <span className="text-red-700 dark:text-red-400 font-bold">Portal Resmi:</span>
              <span>Kelurahan Derwati, Rancasari Bandung</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              <span className="block text-red-600 dark:text-red-500">Koperasi Desa/Kelurahan</span>
              <span className="bg-gradient-to-r from-red-600 via-slate-900 to-emerald-700 dark:from-red-400 dark:via-white dark:to-emerald-400 bg-clip-text text-transparent">
                Merah Putih Derwati
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              "{COOPERATIVE_INFO.tagline}"
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
              <span className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-lg shadow-2xs">
                <HeartHandshake className="w-3.5 h-3.5 text-red-600" /> Gotong Royong
              </span>
              <span className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-lg shadow-2xs">
                <Store className="w-3.5 h-3.5 text-emerald-600" /> Pemberdayaan UMKM
              </span>
              <span className="flex items-center gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-lg shadow-2xs">
                <Sprout className="w-3.5 h-3.5 text-emerald-600" /> Hasil Tani & Ternak
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#tentang"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <span>Lihat Profil</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#produk"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Produk Koperasi</span>
              </a>

              <button
                onClick={onOpenRegisterModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm px-5 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 transition"
              >
                <Users className="w-4 h-4 text-red-600" />
                <span>Daftar Anggota</span>
              </button>
            </div>

            {/* Trust Stats Bar */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-2xl font-extrabold text-red-600 dark:text-red-500">485+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Anggota Terdaftar</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">85+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">UMKM Binaan</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-200">100%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Pengelolaan Lokal</p>
              </div>
            </div>

          </div>

          {/* Right Column Illustration & Cards Grid */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 group">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=900"
                  alt="Kegiatan Gotong Royong dan Pasar Koperasi Derwati"
                  className="w-full h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                  <p className="text-xs font-semibold text-emerald-300">Gotong Royong Ekonomi</p>
                  <p className="text-sm font-bold">Pemberdayaan Masyarakat Kelurahan Derwati</p>
                  <p className="text-[11px] text-slate-200 mt-0.5">Kecamatan Rancasari • Kota Bandung</p>
                </div>
              </div>

              {/* Floating Badge Top Left: Legalitas Kemenkumham */}
              <div className="absolute -top-4 -left-4 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Legalitas Resmi</p>
                  <p className="text-[10px] text-emerald-600 font-semibold">AHU Kemenkumham RI</p>
                </div>
              </div>

              {/* Floating Badge Bottom Right: Sembako & UMKM */}
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 p-3.5 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 flex items-center justify-center font-bold">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Koperasi Desa</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Bandung Juara</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
