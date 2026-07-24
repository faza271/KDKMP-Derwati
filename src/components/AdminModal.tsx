import React, { useState } from 'react';
import { 
  X, Lock, Key, LogOut, CheckCircle2, ShieldCheck, 
  Plus, Trash2, Edit3, Save, Phone, MessageSquare, 
  ShoppingBag, Newspaper, Users, Settings, Clock, Sparkles, ExternalLink 
} from 'lucide-react';
import { WhatsAppContact, Product, Article, MemberSubmission, MessageSubmission } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
  whatsappContacts: WhatsAppContact[];
  setWhatsappContacts: React.Dispatch<React.SetStateAction<WhatsAppContact[]>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  memberSubmissions: MemberSubmission[];
  setMemberSubmissions: React.Dispatch<React.SetStateAction<MemberSubmission[]>>;
  messageSubmissions: MessageSubmission[];
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  isAdminLoggedIn,
  setIsAdminLoggedIn,
  whatsappContacts,
  setWhatsappContacts,
  products,
  setProducts,
  articles,
  setArticles,
  memberSubmissions,
  setMemberSubmissions,
  messageSubmissions
}) => {
  // Login Form States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Admin Dashboard Active Tab
  const [activeTab, setActiveTab] = useState<'whatsapp' | 'products' | 'articles' | 'submissions' | 'messages'>('whatsapp');

  // Edit / Add States for WhatsApp Contact
  const [editingWa, setEditingWa] = useState<WhatsAppContact | null>(null);
  const [newWa, setNewWa] = useState<Partial<WhatsAppContact>>({
    name: '',
    role: '',
    phone: '',
    waNumber: '',
    availableHours: '08.00 - 16.00 WIB',
    defaultMessage: 'Halo KDKMP Derwati...'
  });
  const [showAddWa, setShowAddWa] = useState(false);

  // Add Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Sembako' as const,
    price: 15000,
    unit: 'kg',
    stock: 50,
    producer: 'Kelompok Tani Derwati',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    description: 'Produk unggulan KDKMP Derwati...'
  });

  if (!isOpen) return null;

  // Handle Login Logic
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((username.trim().toLowerCase() === 'admin' && password === 'admin123') || username === 'demo') {
      setIsAdminLoggedIn(true);
      setLoginError('');
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Username atau Password salah! (Petunjuk: admin / admin123)');
    }
  };

  const handleDemoLogin = () => {
    setIsAdminLoggedIn(true);
    setLoginError('');
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  // WhatsApp Contact Handlers
  const handleSaveEditWa = () => {
    if (!editingWa) return;
    setWhatsappContacts((prev) =>
      prev.map((item) => (item.id === editingWa.id ? editingWa : item))
    );
    setEditingWa(null);
  };

  const handleAddWa = () => {
    if (!newWa.name || !newWa.phone) return;
    const cleanWaNumber = (newWa.phone || '').replace(/[^0-9]/g, '');
    const formattedWa = cleanWaNumber.startsWith('0') ? '62' + cleanWaNumber.slice(1) : cleanWaNumber;

    const itemToAdd: WhatsAppContact = {
      id: 'wa-' + Date.now(),
      name: newWa.name || 'Kontak Pengurus',
      role: newWa.role || 'Petugas Layanan',
      phone: newWa.phone || '08123456789',
      waNumber: formattedWa,
      availableHours: newWa.availableHours || '08.00 - 16.00 WIB',
      defaultMessage: newWa.defaultMessage || 'Halo KDKMP Derwati...'
    };

    setWhatsappContacts((prev) => [...prev, itemToAdd]);
    setShowAddWa(false);
    setNewWa({
      name: '',
      role: '',
      phone: '',
      waNumber: '',
      availableHours: '08.00 - 16.00 WIB',
      defaultMessage: 'Halo KDKMP Derwati...'
    });
  };

  const handleDeleteWa = (id: string) => {
    if (confirm('Hapus kontak WhatsApp ini?')) {
      setWhatsappContacts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  // Product Handlers
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const createdProduct: Product = {
      id: 'prod-' + Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      unit: newProduct.unit,
      stock: Number(newProduct.stock),
      rating: 5,
      soldCount: 0,
      image: newProduct.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
      description: newProduct.description,
      producer: newProduct.producer
    };
    setProducts((prev) => [createdProduct, ...prev]);
    setShowAddProduct(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Hapus produk dari katalog?')) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // Member Submission status update
  const handleUpdateMemberStatus = (id: string, status: 'Disetujui' | 'Ditolak') => {
    setMemberSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status } : sub))
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 relative flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600 text-white flex items-center justify-center font-bold shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black tracking-tight">Portal Pengurus & Admin KDKMP</h2>
                <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Internal System
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {isAdminLoggedIn 
                  ? 'Panel Kelola Kontak WA, Produk, & Anggota Koperasi' 
                  : 'Silakan login untuk mengelola sistem Koperasi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdminLoggedIn && (
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-800 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!isAdminLoggedIn ? (
            /* --- LOGIN FORM --- */
            <div className="max-w-md mx-auto py-8 space-y-6">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-950/80 text-red-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                  <Lock className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                  Login Admin Pengurus
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Masukkan kredensial pengurus untuk mengakses panel administrasi.
                </p>
              </div>

              {loginError && (
                <div className="bg-red-100 text-red-800 dark:bg-red-950/90 dark:text-red-300 text-xs p-3 rounded-xl border border-red-300 text-center font-semibold">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Username Admin
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Contoh: admin"
                    className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold text-xs py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  <span>Masuk Dashboard Admin</span>
                </button>
              </form>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 text-center space-y-3">
                <div className="bg-amber-50 dark:bg-slate-700/60 p-3 rounded-xl border border-amber-200 dark:border-slate-600 text-[11px] text-amber-900 dark:text-amber-300">
                  <p className="font-bold">🔐 Demo Kredensial:</p>
                  <p>Username: <code className="font-bold underline">admin</code> | Password: <code className="font-bold underline">admin123</code></p>
                </div>

                <button
                  onClick={handleDemoLogin}
                  type="button"
                  className="w-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Masuk Cepat Mode Demo 1-Klik</span>
                </button>
              </div>
            </div>
          ) : (
            /* --- LOGGED IN ADMIN DASHBOARD --- */
            <div className="space-y-6">
              {/* Tab Navigation */}
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-3 overflow-x-auto scrollbar-none">
                <button
                  onClick={() => setActiveTab('whatsapp')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                    activeTab === 'whatsapp'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Kontak WhatsApp ({whatsappContacts.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                    activeTab === 'products'
                      ? 'bg-red-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Produk Koperasi ({products.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('submissions')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                    activeTab === 'submissions'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Pendaftaran Anggota ({memberSubmissions.length})</span>
                </button>

                <button
                  onClick={() => setActiveTab('messages')}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 whitespace-nowrap transition ${
                    activeTab === 'messages'
                      ? 'bg-amber-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                  <span>Pesan Masuk ({messageSubmissions.length})</span>
                </button>
              </div>

              {/* TAB 1: WHATSAPP MANAGEMENT */}
              {activeTab === 'whatsapp' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Kelola Person Kontak WhatsApp Resmi
                      </h3>
                      <p className="text-xs text-slate-500">
                        Nomor kontak ini tampil secara publik untuk memudahkan warga dan anggota menghubungi pengurus.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddWa(!showAddWa)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{showAddWa ? 'Batal' : 'Tambah Kontak WA'}</span>
                    </button>
                  </div>

                  {/* Add WA Form */}
                  {showAddWa && (
                    <div className="bg-emerald-50 dark:bg-slate-700/80 p-4 rounded-2xl border border-emerald-200 dark:border-slate-600 space-y-3 animate-fadeIn">
                      <h4 className="text-xs font-black text-emerald-900 dark:text-emerald-300 uppercase">
                        Tambah Person Kontak WhatsApp Baru
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Nama Person / Divisi (ex: Sekretariat Umum)"
                          value={newWa.name || ''}
                          onChange={(e) => setNewWa({ ...newWa, name: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="Jabatan / Peran (ex: Layanan Simpan Pinjam)"
                          value={newWa.role || ''}
                          onChange={(e) => setNewWa({ ...newWa, role: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="Nomor Telepon/WA (ex: 08123456789)"
                          value={newWa.phone || ''}
                          onChange={(e) => setNewWa({ ...newWa, phone: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="Jam Operasional (ex: 08.00 - 16.00 WIB)"
                          value={newWa.availableHours || ''}
                          onChange={(e) => setNewWa({ ...newWa, availableHours: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <button
                        onClick={handleAddWa}
                        className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
                      >
                        Simpan Kontak Baru
                      </button>
                    </div>
                  )}

                  {/* List WA Contacts */}
                  <div className="grid gap-3">
                    {whatsappContacts.map((contact) => (
                      <div
                        key={contact.id}
                        className="bg-slate-50 dark:bg-slate-700/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        {editingWa?.id === contact.id ? (
                          <div className="w-full space-y-3">
                            <div className="grid sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={editingWa.name}
                                onChange={(e) => setEditingWa({ ...editingWa, name: e.target.value })}
                                className="bg-white dark:bg-slate-800 p-2 rounded-xl text-xs font-bold"
                              />
                              <input
                                type="text"
                                value={editingWa.role}
                                onChange={(e) => setEditingWa({ ...editingWa, role: e.target.value })}
                                className="bg-white dark:bg-slate-800 p-2 rounded-xl text-xs"
                              />
                              <input
                                type="text"
                                value={editingWa.phone}
                                onChange={(e) => setEditingWa({ ...editingWa, phone: e.target.value, waNumber: e.target.value.replace(/[^0-9]/g, '') })}
                                className="bg-white dark:bg-slate-800 p-2 rounded-xl text-xs"
                              />
                              <input
                                type="text"
                                value={editingWa.availableHours}
                                onChange={(e) => setEditingWa({ ...editingWa, availableHours: e.target.value })}
                                className="bg-white dark:bg-slate-800 p-2 rounded-xl text-xs"
                              />
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={handleSaveEditWa}
                                className="bg-emerald-600 text-white px-3 py-1.5 rounded-xl text-xs font-bold"
                              >
                                Simpan Perubahan
                              </button>
                              <button
                                onClick={() => setEditingWa(null)}
                                className="bg-slate-200 text-slate-700 px-3 py-1.5 rounded-xl text-xs font-bold"
                              >
                                Batal
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                                WA
                              </div>
                              <div>
                                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                                  {contact.name}
                                </h4>
                                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                                  {contact.role} • <span className="font-mono">{contact.phone}</span>
                                </p>
                                <p className="text-[10px] text-slate-500">{contact.availableHours}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                onClick={() => setEditingWa(contact)}
                                className="p-2 rounded-xl bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 transition"
                                title="Edit Kontak"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteWa(contact.id)}
                                className="p-2 rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300 hover:bg-red-200 transition"
                                title="Hapus Kontak"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS MANAGEMENT */}
              {activeTab === 'products' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Kelola Katalog Produk Koperasi & UMKM
                      </h3>
                      <p className="text-xs text-slate-500">
                        Tambah, ubah harga, atau atur ketersediaan stok barang Sembako & UMKM.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddProduct(!showAddProduct)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 transition"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{showAddProduct ? 'Batal' : 'Tambah Produk Baru'}</span>
                    </button>
                  </div>

                  {showAddProduct && (
                    <form onSubmit={handleAddProductSubmit} className="bg-red-50 dark:bg-slate-700/80 p-4 rounded-2xl border border-red-200 dark:border-slate-600 space-y-3 animate-fadeIn">
                      <h4 className="text-xs font-black text-red-900 dark:text-red-300 uppercase">
                        Form Tambah Produk Baru
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Nama Produk (ex: Beras Pandan Wangi)"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <select
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        >
                          <option value="Sembako">Sembako</option>
                          <option value="Produk UMKM">Produk UMKM</option>
                          <option value="Hasil Pertanian">Hasil Pertanian</option>
                          <option value="Hasil Peternakan">Hasil Peternakan</option>
                          <option value="Produk Olahan">Produk Olahan</option>
                          <option value="Kuliner">Kuliner</option>
                        </select>
                        <input
                          type="number"
                          required
                          placeholder="Harga (Rp)"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: Number(e.target.value) })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="Satuan (ex: kg, bungkus, botol)"
                          value={newProduct.unit}
                          onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="Produsen / Mitra UMKM"
                          value={newProduct.producer}
                          onChange={(e) => setNewProduct({ ...newProduct, producer: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                        <input
                          type="text"
                          placeholder="URL Foto Gambar (Unsplash/Img)"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                          className="bg-white dark:bg-slate-800 p-2.5 rounded-xl border text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <button
                        type="submit"
                        className="bg-red-600 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs"
                      >
                        Simpan Ke Katalog
                      </button>
                    </form>
                  )}

                  <div className="grid gap-3">
                    {products.map((p) => (
                      <div
                        key={p.id}
                        className="bg-slate-50 dark:bg-slate-700/60 p-3 rounded-2xl border border-slate-200 dark:border-slate-600 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white">{p.name}</h4>
                            <p className="text-[11px] text-red-600 font-extrabold">
                              Rp {p.price.toLocaleString('id-ID')} / {p.unit}
                            </p>
                            <span className="text-[10px] text-slate-500">{p.category} • {p.producer}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-2 rounded-xl bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300 hover:bg-red-200 transition"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: MEMBER SUBMISSIONS */}
              {activeTab === 'submissions' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Pendaftaran Anggota Baru Terdaftar
                    </h3>
                    <p className="text-xs text-slate-500">
                      Permohonan anggota Koperasi Merah Putih yang diajukan lewat portal online.
                    </p>
                  </div>

                  {memberSubmissions.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-6 text-center">
                      Belum ada pendaftaran anggota baru via portal online.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {memberSubmissions.map((sub) => (
                        <div
                          key={sub.id}
                          className="bg-slate-50 dark:bg-slate-700/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-600 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-600 pb-2">
                            <div>
                              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                {sub.fullName}
                              </h4>
                              <p className="text-[10px] text-slate-500">
                                NIK: <span className="font-mono">{sub.nik}</span> • RW: {sub.rw} • {sub.occupation}
                              </p>
                            </div>

                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              sub.status === 'Disetujui' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : sub.status === 'Ditolak'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              Status: {sub.status}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-xs pt-1">
                            <span className="text-[10px] text-slate-400">
                              Tgl Didaftarkan: {sub.submittedAt}
                            </span>

                            <div className="flex items-center gap-2">
                              <a
                                href={`https://wa.me/${sub.phone.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(sub.fullName)},%20pendaftaran%20anggota%20KDKMP%20Derwati%20Anda...`}
                                target="_blank"
                                rel="noreferrer"
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1"
                              >
                                <span>Hubungi WA</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>

                              {sub.status === 'Pending' && (
                                <>
                                  <button
                                    onClick={() => handleUpdateMemberStatus(sub.id, 'Disetujui')}
                                    className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-lg text-[10px]"
                                  >
                                    Setujui
                                  </button>
                                  <button
                                    onClick={() => handleUpdateMemberStatus(sub.id, 'Ditolak')}
                                    className="bg-red-100 text-red-800 font-bold px-2.5 py-1 rounded-lg text-[10px]"
                                  >
                                    Tolak
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: MESSAGES */}
              {activeTab === 'messages' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Pesan Masuk dari Formulir Kontak
                    </h3>
                    <p className="text-xs text-slate-500">
                      Pesan dan pertanyaan dari masyarakat & pengusaha setempat.
                    </p>
                  </div>

                  {messageSubmissions.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-6 text-center">
                      Belum ada pesan masuk dari pengunjung web.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {messageSubmissions.map((msg) => (
                        <div
                          key={msg.id}
                          className="bg-slate-50 dark:bg-slate-700/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-600 space-y-2"
                        >
                          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-600 pb-2">
                            <div>
                              <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                                {msg.name} ({msg.phone})
                              </h4>
                              <p className="text-[10px] text-red-600 font-bold">{msg.subject}</p>
                            </div>
                            <span className="text-[10px] text-slate-400">{msg.submittedAt}</span>
                          </div>

                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-100 dark:border-slate-700">
                            "{msg.message}"
                          </p>

                          <div className="flex justify-end pt-1">
                            <a
                              href={`https://wa.me/${msg.phone.replace(/[^0-9]/g, '')}?text=Halo%20${encodeURIComponent(msg.name)},%20menindaklanjuti%20pesan%20Anda%20mengenai%20${encodeURIComponent(msg.subject)}...`}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
                            >
                              <span>Balas via WhatsApp</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
          <span>KDKMP Derwati • Management Portal v2.0</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 font-bold text-slate-700 dark:text-slate-200"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
