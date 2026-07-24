import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, ArrowUp, Bot, X, Send, Sparkles, User, 
  HelpCircle, Building2, ShoppingBag, PhoneCall 
} from 'lucide-react';
import { COOPERATIVE_INFO, PRODUCTS, FAQS } from '../data/mockData';

interface FloatingControlsProps {
  onOpenWhatsAppModal?: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({ onOpenWhatsAppModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: 'Sampurasun! Saya Asisten AI Koperasi Merah Putih Derwati. Ada yang bisa saya bantu seputar pendaftaran anggota, produk UMKM, atau alamat kantor?'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    // Add User Message
    const updatedMessages = [...chatMessages, { sender: 'user' as const, text: userText }];
    setChatMessages(updatedMessages);
    setInputMessage('');
    setIsTyping(true);

    // Smart Local AI Response Logic for Koperasi Derwati
    setTimeout(() => {
      let reply = "";
      const query = userText.toLowerCase();

      if (query.includes('daftar') || query.includes('anggota') || query.includes('syarat')) {
        reply = "Untuk menjadi anggota Koperasi Merah Putih Derwati, Anda cukup berdomisili atau berlokasi usaha di Kelurahan Derwati. Siapkan FC KTP & KK, Simpanan Pokok Rp 100.000 (1x) dan Simpanan Wajib Rp 20.000/bulan. Klik tombol 'Jadi Anggota' di navbar untuk formulir!";
      } else if (query.includes('produk') || query.includes('sembako') || query.includes('beras') || query.includes('harga')) {
        reply = "Koperasi menyediakan Beras Merah Putih Super, Minyak Goreng Subsidi, Keripik Tempe, Telur Ayam Segar, Batik Derwati, dan Sambal Cumi. Anda dapat melihat seluruh item di menu 'Produk Koperasi' dan pesan via WhatsApp!";
      } else if (query.includes('alamat') || query.includes('lokasi') || query.includes('jam') || query.includes('buka')) {
        reply = `Kantor Koperasi berlokasi di ${COOPERATIVE_INFO.address}. Jam operasional: ${COOPERATIVE_INFO.operatingHours}.`;
      } else if (query.includes('legalitas') || query.includes('resmi') || query.includes('ahu')) {
        reply = `Koperasi resmi terdaftar di Kemenkumham RI dengan No. SK ${COOPERATIVE_INFO.legalNo} dan NIK Koperasi ${COOPERATIVE_INFO.nikKoperasi}.`;
      } else if (query.includes('pinjam') || query.includes('simpan') || query.includes('modal')) {
        reply = "Koperasi menyediakan fasilitasi Simpan Pinjam Syariah / Produktif bagi anggota aktif untuk permodalan UMKM dengan margin terjangkau dan tanpa jaminan rumit.";
      } else {
        reply = "Terima kasih telah menghubungi Asisten Koperasi Derwati. Anda dapat langsung bertanya seputar produk, pendaftaran anggota, atau menghubungi pengurus via WA 0812-3456-7890.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Floating Buttons Container (pointer-events-auto) */}
      <div className="flex flex-col items-end space-y-3 pointer-events-auto">
        
        {/* Back to top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition flex items-center justify-center"
            title="Kembali ke Atas"
          >
            <ArrowUp className="w-5 h-5 text-red-600" />
          </button>
        )}

        {/* Floating AI Assistant Chat Trigger Button */}
        <button
          onClick={() => setAiChatOpen(!aiChatOpen)}
          className="relative w-14 h-14 rounded-2xl bg-gradient-to-r from-red-600 to-emerald-700 text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-all group"
          title="Tanya AI Asisten Koperasi"
        >
          <Bot className="w-7 h-7" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-ping" />
        </button>

        {/* Floating WhatsApp Direct Chat Button */}
        {onOpenWhatsAppModal ? (
          <button
            onClick={onOpenWhatsAppModal}
            className="w-14 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-all"
            title="Daftar Kontak WhatsApp Koperasi"
          >
            <MessageCircle className="w-7 h-7" />
          </button>
        ) : (
          <a
            href={`https://wa.me/${COOPERATIVE_INFO.whatsapp}?text=${encodeURIComponent('Halo Pengurus Koperasi Merah Putih Derwati, saya ingin bertanya seputar layanan Koperasi.')}`}
            target="_blank"
            rel="noreferrer"
            className="w-14 h-14 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl flex items-center justify-center hover:scale-105 transition-all"
            title="Chat WhatsApp Koperasi"
          >
            <MessageCircle className="w-7 h-7" />
          </a>
        )}

      </div>

      {/* Floating AI Chat Assistant Window */}
      {aiChatOpen && (
        <div className="pointer-events-auto w-[90vw] sm:w-96 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[460px] animate-fadeIn">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-red-600 to-emerald-800 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm">Asisten AI Koperasi Derwati</h4>
                <p className="text-[10px] text-emerald-200">Online • Siap Melayani 24 Jam</p>
              </div>
            </div>
            <button
              onClick={() => setAiChatOpen(false)}
              className="p-1 rounded-lg hover:bg-white/20 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-900/50 text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.sender === 'user'
                      ? 'bg-red-600 text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-none shadow-2xs'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-bl-none border border-slate-200 dark:border-slate-700 text-slate-400 italic">
                  Sedang mengetik balasan...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Question Chips */}
          <div className="p-2 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
            <button
              onClick={() => handleSendMessage('Cara daftar anggota?')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-semibold rounded-lg whitespace-nowrap hover:bg-slate-200"
            >
              Cara Daftar Anggota
            </button>
            <button
              onClick={() => handleSendMessage('Produk sembako apa saja?')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-semibold rounded-lg whitespace-nowrap hover:bg-slate-200"
            >
              Produk Sembako
            </button>
            <button
              onClick={() => handleSendMessage('Dimana lokasi kantor?')}
              className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-semibold rounded-lg whitespace-nowrap hover:bg-slate-200"
            >
              Lokasi Kantor
            </button>
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
              placeholder="Ketik pertanyaan Anda..."
              className="flex-1 bg-slate-50 dark:bg-slate-700 px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500 text-slate-900 dark:text-white"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-xl transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
