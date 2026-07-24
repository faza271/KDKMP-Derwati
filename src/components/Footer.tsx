import React, { useState } from 'react';
import { 
  ShieldCheck, Phone, Mail, MapPin, Send, Facebook, 
  Instagram, Youtube, Eye, Users, Activity, Check 
} from 'lucide-react';
import { COOPERATIVE_INFO } from '../data/mockData';
import { KopdeskelLogo } from './KopdeskelLogo';

interface FooterProps {
  onOpenAdminModal?: () => void;
  onOpenWhatsAppModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminModal, onOpenWhatsAppModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 inline-block">
              <KopdeskelLogo className="h-11" lightText={true} showSubtitle={true} subtitleText="DERWATI - BANDUNG" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Koperasi Desa/Kelurahan Merah Putih Derwati adalah wadah pemberdayaan ekonomi kerakyatan berbasis gotong royong, pengembangan potensi lokal, serta pendampingan UMKM di Kecamatan Rancasari, Kota Bandung.
            </p>

            <div className="pt-2 space-y-1 text-xs">
              <p className="text-slate-400"><strong>Badan Hukum:</strong> {COOPERATIVE_INFO.legalNo}</p>
              <p className="text-slate-400"><strong>NIK Koperasi:</strong> {COOPERATIVE_INFO.nikKoperasi}</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-white text-sm">Navigasi Utama</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#hero" className="hover:text-red-400 transition">Beranda</a></li>
              <li><a href="#tentang" className="hover:text-red-400 transition">Tentang Koperasi</a></li>
              <li><a href="#profil" className="hover:text-red-400 transition">Profil Derwati</a></li>
              <li><a href="#potensi" className="hover:text-red-400 transition">Potensi Ekonomi</a></li>
              <li><a href="#produk" className="hover:text-red-400 transition">Katalog Produk</a></li>
              <li><a href="#berita" className="hover:text-red-400 transition">Kabar & Berita</a></li>
            </ul>
          </div>

          {/* Col 3: Visitor Stats Widget */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-sm">Statistik Pengunjung</h4>
            <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-2.5 text-xs">
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Hari Ini:</span>
                <span className="font-bold text-white">248 Pengunjung</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-blue-400" /> Total Pengunjung:</span>
                <span className="font-bold text-white">14.820 Hits</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5 text-amber-400" /> Online Saat Ini:</span>
                <span className="font-bold text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> 18 Warga
                </span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-sm">Buletin & Info Promo</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dapatkan berita kegiatan terbaru, info pasar sembako murah, dan promo produk UMKM Derwati.
            </p>

            {subscribed ? (
              <div className="bg-emerald-950 text-emerald-300 p-3 rounded-xl border border-emerald-800 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Terima kasih telah berlangganan buletin!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email Anda..."
                  className="w-full bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800 text-xs font-medium text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Berlangganan
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright & Accreditation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Koperasi Desa/Kelurahan Merah Putih Derwati. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center space-x-3">
            {onOpenWhatsAppModal && (
              <button onClick={onOpenWhatsAppModal} className="text-emerald-400 hover:underline font-bold flex items-center gap-1">
                <Phone className="w-3 h-3" /> WhatsApp Official
              </button>
            )}
            <span>•</span>
            {onOpenAdminModal && (
              <button onClick={onOpenAdminModal} className="hover:underline flex items-center gap-1 text-slate-400 hover:text-white">
                <ShieldCheck className="w-3 h-3 text-red-500" /> Portal Admin
              </button>
            )}
            <span>•</span>
            <span className="text-emerald-500 font-semibold">Derwati Rancasari Bandung</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
