import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, MessageSquare, 
  CheckCircle2, Globe, Facebook, Instagram, Youtube, ExternalLink 
} from 'lucide-react';
import { COOPERATIVE_INFO } from '../data/mockData';
import { WhatsAppContact } from '../types';

interface KontakSectionProps {
  whatsappContacts?: WhatsAppContact[];
  onNewMessageSubmission?: (msg: { name: string; phone: string; subject: string; message: string; submittedAt: string }) => void;
}

export const KontakSection: React.FC<KontakSectionProps> = ({ 
  whatsappContacts = [],
  onNewMessageSubmission 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: 'Pendaftaran Anggota',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onNewMessageSubmission) {
      onNewMessageSubmission({
        name: formData.name,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        submittedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
      });
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', subject: 'Pendaftaran Anggota', message: '' });
    }, 4000);
  };

  return (
    <section id="kontak" className="py-20 bg-slate-50 dark:bg-slate-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5" /> Pusat Layanan & Informasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Hubungi Pengurus <span className="text-red-600">Koperasi Merah Putih</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Kami siap melayani pertanyaan seputar keanggotaan, kemitraan UMKM, pemesanan produk, dan konsultasi usaha.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Info Cards & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-3">
                Sekretariat & Alamat Kantor
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Alamat Kantor Koperasi</h4>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {COOPERATIVE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">WhatsApp & Telepon Resmi</h4>
                    <p className="text-emerald-700 dark:text-emerald-400 font-bold mt-0.5">
                      {COOPERATIVE_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Email Resmi</h4>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                      {COOPERATIVE_INFO.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Jam Operasional Kantor</h4>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                      {COOPERATIVE_INFO.operatingHours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Buttons */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Media Sosial Resmi:</p>
                <div className="flex items-center space-x-2">
                  <a href={COOPERATIVE_INFO.socials.facebook} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-100 dark:bg-slate-700 text-blue-600 rounded-xl hover:bg-blue-50 transition">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href={COOPERATIVE_INFO.socials.instagram} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-100 dark:bg-slate-700 text-pink-600 rounded-xl hover:bg-pink-50 transition">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href={COOPERATIVE_INFO.socials.youtube} target="_blank" rel="noreferrer" className="p-2.5 bg-slate-100 dark:bg-slate-700 text-red-600 rounded-xl hover:bg-red-50 transition">
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>

            {/* Direct WhatsApp Contact Persons Card */}
            {whatsappContacts && whatsappContacts.length > 0 && (
              <div className="bg-gradient-to-br from-emerald-900 to-slate-900 rounded-3xl p-6 text-white border border-emerald-800 shadow-lg space-y-4">
                <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                      <MessageSquare className="w-4 h-4 fill-white" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-white">Contact Person WhatsApp</h4>
                      <p className="text-[10px] text-emerald-300">Hubungi langsung via aplikasi WhatsApp</p>
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="space-y-2.5">
                  {whatsappContacts.map((contact) => (
                    <a
                      key={contact.id}
                      href={`https://wa.me/${contact.waNumber}?text=${encodeURIComponent(contact.defaultMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/10 flex items-center justify-between gap-3 transition group"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white group-hover:text-emerald-300 transition truncate">
                          {contact.name}
                        </p>
                        <p className="text-[10px] text-emerald-200 truncate">{contact.role}</p>
                      </div>

                      <span className="bg-emerald-500 text-emerald-950 font-black text-[10px] px-2.5 py-1 rounded-xl flex items-center gap-1 shrink-0 group-hover:bg-emerald-400 transition">
                        <span>Chat WA</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Contact Interactive Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Kirim Pesan atau Pertanyaan
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Pengurus Koperasi akan membalas pesan Anda melalui WhatsApp / Email secepatnya.
            </p>

            {submitted && (
              <div className="mb-6 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 p-4 rounded-2xl border border-emerald-300 flex items-center gap-3 animate-fadeIn">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs sm:text-sm">Pesan Berhasil Terkirim!</p>
                  <p className="text-[11px] opacity-90">Terima kasih, tim pengurus Koperasi Merah Putih Derwati akan segera menghubungi Anda.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nomor WhatsApp / HP *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="081234567890"
                    className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Kategori Pesan
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Pendaftaran Anggota">Pendaftaran Anggota Baru</option>
                  <option value="Pendaftaran UMKM">Daftar Produk UMKM ke Koperasi</option>
                  <option value="Pemesanan Produk">Pemesanan Sembako / Hasil Tani</option>
                  <option value="Simpan Pinjam">Info Simpan Pinjam Syariah</option>
                  <option value="Lainnya">Pertanyaan Umum / Saran</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Isi Pesan / Pertanyaan *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tuliskan pertanyaan atau informasi singkat..."
                  className="w-full bg-slate-50 dark:bg-slate-700 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs font-medium focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Pesan Sekarang</span>
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
