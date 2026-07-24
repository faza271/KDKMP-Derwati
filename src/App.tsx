import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TentangKoperasi } from './components/TentangKoperasi';
import { ProfilDerwati } from './components/ProfilDerwati';
import { PotensiKelurahan } from './components/PotensiKelurahan';
import { ProdukKoperasi } from './components/ProdukKoperasi';
import { PromosiProduk } from './components/PromosiProduk';
import { ArtikelBerita } from './components/ArtikelBerita';
import { GaleriKegiatan } from './components/GaleriKegiatan';
import { TestimoniSection } from './components/TestimoniSection';
import { FaqSection } from './components/FaqSection';
import { KontakSection } from './components/KontakSection';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { Modals } from './components/Modals';
import { WhatsAppModal } from './components/WhatsAppModal';
import { AdminModal } from './components/AdminModal';

import { Product, Article, PotentialItem, CartItem, WhatsAppContact, MemberSubmission, MessageSubmission } from './types';
import { WHATSAPP_CONTACTS, PRODUCTS, MEMBER_SUBMISSIONS, MESSAGE_SUBMISSIONS } from './data/mockData';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  
  // Selection states for Modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedPotential, setSelectedPotential] = useState<PotentialItem | null>(null);
  
  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  
  // Search & Register Modal states
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [registerModalOpen, setRegisterModalOpen] = useState<boolean>(false);

  // Admin & WhatsApp Modal states
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState<boolean>(false);
  const [adminModalOpen, setAdminModalOpen] = useState<boolean>(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  // Dynamic Managed State for Admin Panel
  const [whatsappContacts, setWhatsappContacts] = useState<WhatsAppContact[]>(WHATSAPP_CONTACTS);
  const [productList, setProductList] = useState<Product[]>(PRODUCTS);
  const [memberSubmissions, setMemberSubmissions] = useState<MemberSubmission[]>(MEMBER_SUBMISSIONS);
  const [messageSubmissions, setMessageSubmissions] = useState<MessageSubmission[]>(MESSAGE_SUBMISSIONS);

  // Apply dark mode class to HTML root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Cart actions
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Submission Handlers
  const handleNewMemberSubmission = (sub: { fullName: string; nik: string; phone: string; address: string; rw: string; occupation: string }) => {
    const newSub: MemberSubmission = {
      id: `sub-${Date.now()}`,
      ...sub,
      submittedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Menunggu'
    };
    setMemberSubmissions(prev => [newSub, ...prev]);
  };

  const handleNewMessage = (msg: { name: string; phone: string; subject: string; message: string; submittedAt: string }) => {
    const newSubmission: MessageSubmission = {
      id: `msg-${Date.now()}`,
      ...msg,
      status: 'Baru'
    };
    setMessageSubmissions(prev => [newSubmission, ...prev]);
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenRegisterModal={() => setRegisterModalOpen(true)}
        onOpenWhatsAppModal={() => setWhatsAppModalOpen(true)}
        onOpenAdminModal={() => setAdminModalOpen(true)}
        isAdminLoggedIn={isAdminLoggedIn}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection onOpenRegisterModal={() => setRegisterModalOpen(true)} />

        {/* 2. Tentang Koperasi */}
        <TentangKoperasi />

        {/* 3. Profil Kelurahan Derwati */}
        <ProfilDerwati />

        {/* 4. Potensi Kelurahan */}
        <PotensiKelurahan onSelectPotential={(p) => setSelectedPotential(p)} />

        {/* 5. Produk Koperasi */}
        <ProdukKoperasi
          onSelectProduct={(prod) => setSelectedProduct(prod)}
          onAddToCart={handleAddToCart}
        />

        {/* 6. Promosi Produk */}
        <PromosiProduk onSelectProduct={(prod) => setSelectedProduct(prod)} />

        {/* 7. Artikel & Berita */}
        <ArtikelBerita onSelectArticle={(art) => setSelectedArticle(art)} />

        {/* 8. Galeri Kegiatan */}
        <GaleriKegiatan />

        {/* 9. Testimoni Anggota */}
        <TestimoniSection />

        {/* 10. FAQ Accordion */}
        <FaqSection />

        {/* 11. Kontak & Lokasi */}
        <KontakSection 
          whatsappContacts={whatsappContacts}
          onNewMessageSubmission={handleNewMessage}
        />

        {/* Call To Action */}
        <CallToAction onOpenRegisterModal={() => setRegisterModalOpen(true)} />
      </main>

      {/* 12. Footer */}
      <Footer 
        onOpenAdminModal={() => setAdminModalOpen(true)}
        onOpenWhatsAppModal={() => setWhatsAppModalOpen(true)}
      />

      {/* Floating Controls (WA Chat, Back to top, AI Assistant) */}
      <FloatingControls 
        onOpenWhatsAppModal={() => setWhatsAppModalOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <Modals
        selectedProduct={selectedProduct}
        onCloseProduct={() => setSelectedProduct(null)}
        selectedArticle={selectedArticle}
        onCloseArticle={() => setSelectedArticle(null)}
        selectedPotential={selectedPotential}
        onClosePotential={() => setSelectedPotential(null)}
        cart={cart}
        cartOpen={cartOpen}
        onCloseCart={() => setCartOpen(false)}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveCartItem={handleRemoveCartItem}
        searchOpen={searchOpen}
        onCloseSearch={() => setSearchOpen(false)}
        registerModalOpen={registerModalOpen}
        onCloseRegisterModal={() => setRegisterModalOpen(false)}
        onAddToCart={handleAddToCart}
        onNewMemberSubmission={handleNewMemberSubmission}
      />

      {/* Dedicated WhatsApp Contact Modal */}
      <WhatsAppModal 
        isOpen={whatsAppModalOpen}
        onClose={() => setWhatsAppModalOpen(false)}
        contacts={whatsappContacts}
      />

      {/* Admin Dashboard & Login Modal */}
      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
        whatsappContacts={whatsappContacts}
        setWhatsappContacts={setWhatsappContacts}
        productList={productList}
        setProductList={setProductList}
        memberSubmissions={memberSubmissions}
        setMemberSubmissions={setMemberSubmissions}
        messageSubmissions={messageSubmissions}
        setMessageSubmissions={setMessageSubmissions}
      />

    </div>
  );
}

