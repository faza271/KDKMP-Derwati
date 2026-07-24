import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Sun, Moon, ShoppingBag, Search, PhoneCall, 
  ShieldCheck, ArrowRight, UserPlus, Sparkles 
} from 'lucide-react';
import { COOPERATIVE_INFO } from '../data/mockData';
import { KopdeskelLogo } from './KopdeskelLogo';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenRegisterModal: () => void;
  onOpenWhatsAppModal: () => void;
  onOpenAdminModal: () => void;
  isAdminLoggedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenRegisterModal,
  onOpenWhatsAppModal,
  onOpenAdminModal,
  isAdminLoggedIn = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#hero' },
    { name: 'Tentang', href: '#tentang' },
    { name: 'Profil Kelurahan', href: '#profil' },
    { name: 'Potensi', href: '#potensi' },
    { name: 'Produk', href: '#produk' },
    { name: 'Promosi', href: '#promosi' },
    { name: 'Berita', href: '#berita' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md py-3' 
        : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-4 border-b border-slate-100 dark:border-slate-800'
    }`}>
      {/* Top Bar Announcement */}
      <div className="hidden lg:block bg-gradient-to-r from-red-700 via-emerald-800 to-red-800 text-white text-xs py-1.5 px-4 mb-2 -mt-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              Legritas Resmi: {COOPERATIVE_INFO.legalNo}
            </span>
            <span>•</span>
            <span className="text-slate-200">Kecamatan Rancasari, Kota Bandung</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenWhatsAppModal}
              className="hover:underline flex items-center gap-1 text-emerald-200 font-bold"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Kontak WA Pengurus
            </button>
            <span>•</span>
            <button 
              onClick={onOpenRegisterModal}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-0.5 rounded text-[11px] font-semibold transition"
            >
              Daftar Anggota Baru
            </button>
            <span>•</span>
            <button
              onClick={onOpenAdminModal}
              className={`px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1 transition ${
                isAdminLoggedIn 
                  ? 'bg-emerald-500 text-white animate-pulse' 
                  : 'bg-black/30 hover:bg-black/50 text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>{isAdminLoggedIn ? 'Admin Active' : 'Login Admin'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a href="#hero" className="flex items-center group py-1">
            <KopdeskelLogo className="h-10" showSubtitle={true} subtitleText="DERWATI - BANDUNG" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            {/* WhatsApp Contact Trigger */}
            <button
              onClick={onOpenWhatsAppModal}
              className="p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 rounded-xl transition flex items-center gap-1 font-bold text-xs"
              title="Kontak WhatsApp Resmi"
            >
              <PhoneCall className="w-5 h-5 fill-emerald-100 dark:fill-emerald-950" />
              <span className="hidden md:inline text-emerald-700 dark:text-emerald-400">WhatsApp</span>
            </button>

            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
              title="Cari Produk & Informasi"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
              title="Keranjang Pemesanan"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdminModal}
              className={`p-2 rounded-xl transition flex items-center gap-1 text-xs font-bold ${
                isAdminLoggedIn 
                  ? 'bg-emerald-600 text-white shadow-xs' 
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title={isAdminLoggedIn ? "Dashboard Admin Aktif" : "Login Admin"}
            >
              <ShieldCheck className="w-5 h-5" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
              title={darkMode ? "Mode Terang" : "Mode Gelap"}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenRegisterModal}
              className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Jadi Anggota</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-xl">
          <div className="grid grid-cols-2 gap-2 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenWhatsAppModal(); }}
              className="flex items-center justify-center gap-2 bg-emerald-600 text-white text-xs font-bold py-2 rounded-lg"
            >
              <PhoneCall className="w-4 h-4" /> Kontak WA
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenRegisterModal(); }}
              className="flex items-center justify-center gap-2 bg-red-600 text-white text-xs font-bold py-2 rounded-lg"
            >
              <UserPlus className="w-4 h-4" /> Daftar Anggota
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenSearch(); }}
              className="flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2 rounded-lg col-span-2"
            >
              <Search className="w-4 h-4 text-slate-500" /> Cari Informasi & Produk
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdminModal(); }}
              className="flex items-center justify-center gap-2 bg-slate-800 text-white text-xs font-semibold py-2 rounded-lg col-span-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Login Admin Pengurus
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-red-600 dark:hover:text-red-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 text-center text-[11px] text-slate-500">
            Kelurahan Derwati • Kec. Rancasari • Kota Bandung
          </div>
        </div>
      )}
    </header>
  );
};
