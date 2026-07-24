import React from 'react';
import { UserPlus, Store, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';

interface CallToActionProps {
  onOpenRegisterModal: () => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({ onOpenRegisterModal }) => {
  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-red-700 via-red-800 to-emerald-900 rounded-3xl p-8 sm:p-12 shadow-2xl border border-white/20 grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <HeartHandshake className="w-3.5 h-3.5" /> Gabung Bersama Koperasi
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Mari Bergabung Menjadi Anggota Koperasi Merah Putih Derwati
            </h2>
            <p className="text-red-100 text-sm sm:text-base max-w-2xl leading-relaxed">
              Dapatkan berbagai keuntungan seperti akses sembako murah, fasilitasi pemasaran UMKM, simpan pinjam syariah, serta pembagian Sisa Hasil Usaha (SHU) tahunan.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <button
              onClick={onOpenRegisterModal}
              className="w-full bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-xs sm:text-sm py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <UserPlus className="w-4 h-4 text-red-600" />
              <span>Daftar Jadi Anggota</span>
            </button>

            <a
              href={`https://wa.me/6281234567890?text=${encodeURIComponent('Halo Pengurus Koperasi Merah Putih Derwati, saya pelaku UMKM Derwati ingin mendaftarkan produk usaha saya ke katalog Koperasi.')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-2xl border border-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Store className="w-4 h-4" />
              <span>Daftarkan UMKM Anda</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
