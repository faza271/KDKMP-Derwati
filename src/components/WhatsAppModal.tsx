import React, { useState } from 'react';
import { X, MessageSquare, ExternalLink, Clock, PhoneCall, Check, Send, Sparkles } from 'lucide-react';
import { WhatsAppContact } from '../types';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  contacts: WhatsAppContact[];
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose, contacts }) => {
  const [selectedContact, setSelectedContact] = useState<WhatsAppContact | null>(null);
  const [customMsg, setCustomMsg] = useState('');

  if (!isOpen) return null;

  const handleOpenWA = (contact: WhatsAppContact, msgText?: string) => {
    const textToSend = msgText || contact.defaultMessage;
    const cleanNumber = contact.waNumber.replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white dark:bg-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0 shadow-inner">
              <MessageSquare className="w-6 h-6 fill-white/20" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black">Kontak WhatsApp Resmi</h2>
                <span className="bg-emerald-400 text-emerald-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-950 animate-ping" /> Online
                </span>
              </div>
              <p className="text-xs text-emerald-100 mt-0.5">
                Pilih bidang divisi pengurus KDKMP Derwati untuk layanan cepat
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Daftar Contact Person (Klik untuk Chat Langsung):
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-slate-50 dark:bg-slate-700/50 hover:bg-emerald-50/60 dark:hover:bg-slate-700 p-4 rounded-2xl border border-slate-200 dark:border-slate-600 transition-all group flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start gap-3">
                  {contact.avatar ? (
                    <img
                      src={contact.avatar}
                      alt={contact.name}
                      className="w-11 h-11 rounded-xl object-cover border-2 border-emerald-500 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                      WA
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {contact.name}
                    </h3>
                    <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold leading-tight">
                      {contact.role}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                      <Clock className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate">{contact.availableHours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-600/60 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                    {contact.phone}
                  </span>
                  
                  <button
                    onClick={() => handleOpenWA(contact)}
                    className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs transition"
                  >
                    <span>Chat WA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Preset Custom Message Helper */}
          <div className="bg-slate-100 dark:bg-slate-700/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-600 space-y-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" /> Bantuan Format Pesan Singkat
              </span>
              <span className="text-[10px] text-slate-500">Opsional</span>
            </div>

            <textarea
              rows={2}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Ketik salam atau isi pertanyaan pesan Anda di sini untuk otomatis terisi saat aplikasi WhatsApp terbuka..."
              className="w-full bg-white dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            {customMsg && (
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                Pesan khusus ini akan dikirimkan saat Anda menekan tombol "Chat WA" di atas.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
          <span>KDKMP Derwati • Pelayanan Terpadu</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
