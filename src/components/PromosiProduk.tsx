import React, { useState, useEffect } from 'react';
import { 
  Flame, Tag, Clock, ArrowRight, ShieldCheck, Gift, Zap, Sparkles 
} from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';

interface PromosiProdukProps {
  onSelectProduct: (product: Product) => void;
}

export const PromosiProduk: React.FC<PromosiProdukProps> = ({ onSelectProduct }) => {
  // Flash Sale Timer logic (Countdown to midnight)
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 24, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const promoProducts = PRODUCTS.filter(p => p.isPromo || p.badge);

  return (
    <section id="promosi" className="py-16 bg-gradient-to-br from-red-600 via-red-700 to-emerald-900 text-white relative overflow-hidden">
      
      {/* Decorative Glow Circle */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Banner Header with Flash Sale Countdown */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-white/20">
          
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5 fill-slate-950" /> Program Diskon Koperasi
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Promo Spesial Anggota & Warga Derwati
            </h2>
            <p className="text-red-100 text-sm max-w-xl">
              Nikmati harga khusus subsidi koperasi, voucer diskon sembako, dan penawaran hemat terbatas dari UMKM lokal.
            </p>
          </div>

          {/* Flash Sale Countdown Timer Widget */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
              <Clock className="w-4 h-4 animate-spin-slow" />
              <span>FLASH SALE BERAKHIR:</span>
            </div>
            <div className="flex items-center space-x-1 font-mono font-black text-lg">
              <span className="bg-slate-900 px-2 py-1 rounded-md text-amber-300">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span>:</span>
              <span className="bg-slate-900 px-2 py-1 rounded-md text-amber-300">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span>:</span>
              <span className="bg-slate-900 px-2 py-1 rounded-md text-amber-300">{String(timeLeft.seconds).padStart(2, '0')}</span>
            </div>
          </div>

        </div>

        {/* Promo Grid Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {promoProducts.map((p) => {
            const savings = p.price - (p.discountPrice || p.price);

            return (
              <div
                key={p.id}
                className="bg-white text-slate-900 rounded-3xl p-5 shadow-xl border border-white/40 flex flex-col justify-between hover:scale-[1.02] transition-all duration-300 group"
              >
                <div>
                  {/* Top Image Frame */}
                  <div className="relative h-44 rounded-2xl overflow-hidden mb-4 bg-slate-100">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase shadow-md flex items-center gap-1">
                      <Flame className="w-3 h-3 fill-white" /> Promo Hemat
                    </div>
                    {savings > 0 && (
                      <div className="absolute bottom-3 right-3 bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-lg shadow-md">
                        Hemat Rp {savings.toLocaleString('id-ID')}
                      </div>
                    )}
                  </div>

                  {/* Title & Category */}
                  <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">{p.category}</p>
                  <h3 className="font-extrabold text-base text-slate-900 line-clamp-1 mt-0.5">{p.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{p.description}</p>
                </div>

                {/* Price & Action */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    {p.discountPrice ? (
                      <div>
                        <span className="text-xs text-slate-400 line-through block">
                          Rp {p.price.toLocaleString('id-ID')}
                        </span>
                        <span className="text-lg font-black text-red-600">
                          Rp {p.discountPrice.toLocaleString('id-ID')}
                        </span>
                      </div>
                    ) : (
                      <span className="text-lg font-black text-slate-900">
                        Rp {p.price.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectProduct(p)}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                  >
                    <span>Ambil Promo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Promo Categories Banners */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Diskon Anggota Koperasi</h4>
              <p className="text-[11px] text-red-100">Potongan harga hingga 15%</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400 text-slate-950 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Voucer Sembako Murah</h4>
              <p className="text-[11px] text-red-100">Khusus warga Kelurahan Derwati</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-400 text-slate-950 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Produk Terlaris Minggu Ini</h4>
              <p className="text-[11px] text-red-100">Beras Merah Putih & Olahan Tempe</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-400 text-slate-950 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-white">Bebas Ongkir Lokal</h4>
              <p className="text-[11px] text-red-100">Untuk area Kelurahan Derwati</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
