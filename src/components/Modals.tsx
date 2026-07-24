import React, { useState } from 'react';
import { 
  X, ShoppingBag, Star, MessageCircle, Plus, Minus, Trash2, 
  Share2, Calendar, User, ArrowRight, Search, CheckCircle2, 
  Send, ShieldCheck, Tag, ExternalLink 
} from 'lucide-react';
import { Product, Article, PotentialItem, CartItem } from '../types';
import { PRODUCTS, ARTICLES, POTENTIALS, COOPERATIVE_INFO } from '../data/mockData';

interface ModalsProps {
  selectedProduct: Product | null;
  onCloseProduct: () => void;
  selectedArticle: Article | null;
  onCloseArticle: () => void;
  selectedPotential: PotentialItem | null;
  onClosePotential: () => void;
  cart: CartItem[];
  cartOpen: boolean;
  onCloseCart: () => void;
  onUpdateCartQty: (productId: string, qty: number) => void;
  onRemoveCartItem: (productId: string) => void;
  searchOpen: boolean;
  onCloseSearch: () => void;
  registerModalOpen: boolean;
  onCloseRegisterModal: () => void;
  onAddToCart: (product: Product) => void;
  onNewMemberSubmission?: (submission: { fullName: string; nik: string; phone: string; address: string; rw: string; occupation: string }) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  selectedProduct,
  onCloseProduct,
  selectedArticle,
  onCloseArticle,
  selectedPotential,
  onClosePotential,
  cart,
  cartOpen,
  onCloseCart,
  onUpdateCartQty,
  onRemoveCartItem,
  searchOpen,
  onCloseSearch,
  registerModalOpen,
  onCloseRegisterModal,
  onAddToCart,
  onNewMemberSubmission
}) => {
  // Local Search state
  const [globalQuery, setGlobalQuery] = useState('');

  // Local Member Registration form
  const [regData, setRegData] = useState({
    fullName: '',
    nik: '',
    address: '',
    rw: 'RW 01',
    phone: '',
    occupation: 'Pelaku UMKM / Pedagang'
  });
  const [regSubmitted, setRegSubmitted] = useState(false);

  const cartTotal = cart.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;
    let text = `Halo Pengurus Koperasi Merah Putih Derwati,\nSaya ingin memesan beberapa produk dari website:\n\n`;
    cart.forEach((item, idx) => {
      const price = item.product.discountPrice || item.product.price;
      text += `${idx + 1}. ${item.product.name} (${item.quantity} ${item.product.unit}) - Rp ${(price * item.quantity).toLocaleString('id-ID')}\n`;
    });
    text += `\n*Total Tagihan:* Rp ${cartTotal.toLocaleString('id-ID')}\n\nMohon informasi pengiriman ke alamat saya. Terima kasih.`;
    
    window.open(`https://wa.me/${COOPERATIVE_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onNewMemberSubmission) {
      onNewMemberSubmission({
        fullName: regData.fullName,
        nik: regData.nik,
        phone: regData.phone,
        address: regData.address,
        rw: regData.rw,
        occupation: regData.occupation
      });
    }
    setRegSubmitted(true);
    setTimeout(() => {
      const text = `Halo Pengurus Koperasi Merah Putih Derwati,\nSaya mendaftar sebagai ANGGOTA BARU:\n- Nama: ${regData.fullName}\n- NIK: ${regData.nik}\n- Alamat: ${regData.address} (${regData.rw})\n- No HP: ${regData.phone}\n- Pekerjaan: ${regData.occupation}\n\nMohon instruksi selanjutnya untuk pembayaran Simpanan Pokok & Wajib.`;
      window.open(`https://wa.me/${COOPERATIVE_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
      setRegSubmitted(false);
      onCloseRegisterModal();
    }, 1500);
  };

  return (
    <>
      {/* 1. PRODUCT DETAIL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={onCloseProduct}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full bg-slate-100 dark:bg-slate-800">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                {selectedProduct.badge && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {selectedProduct.badge}
                  </span>
                )}
              </div>

              <div className="p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {selectedProduct.name}
                  </h3>

                  <div className="flex items-center space-x-2 text-xs">
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-4 h-4 fill-amber-400" />
                      <span>{selectedProduct.rating}</span>
                    </div>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">Stok: {selectedProduct.stock} {selectedProduct.unit}</span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
                    <p className="text-slate-500 dark:text-slate-400">Produsen / Binaan:</p>
                    <p className="font-bold text-slate-900 dark:text-white">{selectedProduct.producer}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    {selectedProduct.discountPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-black text-red-600">
                          Rp {selectedProduct.discountPrice.toLocaleString('id-ID')}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          Rp {selectedProduct.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-black text-slate-900 dark:text-white">
                        Rp {selectedProduct.price.toLocaleString('id-ID')}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { onAddToCart(selectedProduct); onCloseProduct(); }}
                      className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Keranjang
                    </button>

                    <button
                      onClick={() => {
                        const text = encodeURIComponent(`Halo, saya pesan ${selectedProduct.name}`);
                        window.open(`https://wa.me/${COOPERATIVE_INFO.whatsapp}?text=${text}`, '_blank');
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" /> Pesan WA
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. ARTICLE READER MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-3xl w-full max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
            <button
              onClick={onCloseArticle}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3">
              <span className="bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center space-x-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-red-600" /> {selectedArticle.date}</span>
                <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-emerald-600" /> {selectedArticle.author}</span>
              </div>
            </div>

            <div className="h-72 rounded-2xl overflow-hidden">
              <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
            </div>

            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line space-y-4">
              <p className="font-bold text-slate-900 dark:text-white text-base">{selectedArticle.summary}</p>
              <p>{selectedArticle.content}</p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs">
              <span className="font-bold text-slate-500">Bagikan artikel ini ke warga</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Tautan artikel disalin!');
                }}
                className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg text-slate-700 dark:text-slate-200 font-bold flex items-center gap-1"
              >
                <Share2 className="w-3.5 h-3.5" /> Salin Tautan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. POTENSI DETAIL MODAL */}
      {selectedPotential && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
            <button
              onClick={onClosePotential}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-48 rounded-2xl overflow-hidden">
              <img src={selectedPotential.image} alt={selectedPotential.title} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">{selectedPotential.category}</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedPotential.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selectedPotential.description}</p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs font-bold text-slate-900 dark:text-white">Keunggulan Utama:</p>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {selectedPotential.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${COOPERATIVE_INFO.whatsapp}?text=${encodeURIComponent(`Halo Pengurus, saya tertarik bermitra seputar potensi ${selectedPotential.title}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4" /> Konsultasi Potensi via WA
            </a>
          </div>
        </div>
      )}

      {/* 4. SHOPPING CART DRAWER / MODAL */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end animate-fadeIn">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 h-full p-6 flex flex-col justify-between shadow-2xl border-l border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Keranjang Pemesanan</h3>
                </div>
                <button onClick={onCloseCart} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Keranjang masih kosong</p>
                  <p className="text-xs text-slate-500">Pilih produk sembako atau UMKM pada etalase untuk ditambahkan.</p>
                </div>
              ) : (
                <div className="py-4 space-y-3 max-h-[60vh] overflow-y-auto no-scrollbar">
                  {cart.map((item) => {
                    const price = item.product.discountPrice || item.product.price;
                    return (
                      <div key={item.product.id} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                        <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">{item.product.name}</h4>
                          <p className="text-[11px] text-emerald-600 font-bold">Rp {price.toLocaleString('id-ID')}</p>
                          
                          <div className="flex items-center space-x-2 mt-1">
                            <button
                              onClick={() => onUpdateCartQty(item.product.id, item.quantity - 1)}
                              className="p-1 bg-slate-200 dark:bg-slate-700 rounded-md"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateCartQty(item.product.id, item.quantity + 1)}
                              className="p-1 bg-slate-200 dark:bg-slate-700 rounded-md"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveCartItem(item.product.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-slate-700 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex justify-between items-center text-sm font-extrabold text-slate-900 dark:text-white">
                  <span>Total Tagihan:</span>
                  <span className="text-emerald-600 text-lg">Rp {cartTotal.toLocaleString('id-ID')}</span>
                </div>
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-2xl shadow-md transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Checkout Order via WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. SEARCH SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4 animate-fadeIn">
          <div className="relative max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2 w-full">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  autoFocus
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Cari berita, produk sembako, UMKM, pengurus..."
                  className="w-full bg-transparent text-sm font-bold text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
              <button onClick={onCloseSearch} className="p-1 hover:bg-slate-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto space-y-2 text-xs">
              {globalQuery.trim() === '' ? (
                <p className="text-slate-400 text-center py-6">Ketikkan kata kunci untuk mencari di portal Koperasi.</p>
              ) : (
                <>
                  <p className="font-bold text-slate-400 uppercase text-[10px]">Hasil Produk:</p>
                  {PRODUCTS.filter(p => p.name.toLowerCase().includes(globalQuery.toLowerCase())).map(p => (
                    <div key={p.id} className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl flex justify-between items-center">
                      <span className="font-bold text-slate-900 dark:text-white">{p.name}</span>
                      <span className="text-emerald-600 font-bold">Rp {p.price.toLocaleString('id-ID')}</span>
                    </div>
                  ))}

                  <p className="font-bold text-slate-400 uppercase text-[10px] pt-2">Hasil Artikel:</p>
                  {ARTICLES.filter(a => a.title.toLowerCase().includes(globalQuery.toLowerCase())).map(a => (
                    <div key={a.id} className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      <p className="font-bold text-slate-900 dark:text-white">{a.title}</p>
                      <p className="text-[10px] text-slate-400">{a.date}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. MEMBER REGISTRATION MODAL */}
      {registerModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="relative max-w-lg w-full bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5">
            <button
              onClick={onCloseRegisterModal}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Pendaftaran Mandiri</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Formulir Anggota Baru Koperasi</h3>
              <p className="text-xs text-slate-500">Isi data calon anggota warga Kelurahan Derwati di bawah ini.</p>
            </div>

            {regSubmitted ? (
              <div className="p-6 bg-emerald-100 text-emerald-800 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-bold text-sm">Data Berhasil Diolah!</p>
                <p className="text-xs">Membuka WhatsApp Sekretariat Koperasi...</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold mb-1">Nama Lengkap Sesuai KTP *</label>
                  <input
                    type="text"
                    required
                    value={regData.fullName}
                    onChange={(e) => setRegData({ ...regData, fullName: e.target.value })}
                    placeholder="Contoh: Haji Asep Supriatna"
                    className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">NIK KTP (16 Digit) *</label>
                    <input
                      type="text"
                      required
                      maxLength={16}
                      value={regData.nik}
                      onChange={(e) => setRegData({ ...regData, nik: e.target.value })}
                      placeholder="3273..."
                      className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">Pilihan RW Derwati *</label>
                    <select
                      value={regData.rw}
                      onChange={(e) => setRegData({ ...regData, rw: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white focus:outline-none"
                    >
                      {[...Array(12)].map((_, i) => (
                        <option key={i} value={`RW ${String(i + 1).padStart(2, '0')}`}>
                          RW {String(i + 1).padStart(2, '0')} Derwati
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold mb-1">Nomor WhatsApp Aktif *</label>
                  <input
                    type="tel"
                    required
                    value={regData.phone}
                    onChange={(e) => setRegData({ ...regData, phone: e.target.value })}
                    placeholder="0812..."
                    className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">Alamat Lengkap *</label>
                  <input
                    type="text"
                    required
                    value={regData.address}
                    onChange={(e) => setRegData({ ...regData, address: e.target.value })}
                    placeholder="Jl. Derwati No. RT/RW..."
                    className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-medium text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4" /> Kirim Pendaftaran via WA
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </>
  );
};
