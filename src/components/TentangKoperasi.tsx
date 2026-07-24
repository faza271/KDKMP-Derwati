import React, { useState } from 'react';
import { 
  Building, Target, Compass, Award, ShieldCheck, Users, 
  FileCheck, HeartHandshake, Eye, CheckCircle, Scale, Sparkles, Phone
} from 'lucide-react';
import { COOPERATIVE_INFO, TEAM_MEMBERS } from '../data/mockData';
import { KopdeskelLogo } from './KopdeskelLogo';

export const TentangKoperasi: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visi-misi' | 'pengurus' | 'legalitas'>('visi-misi');

  const values = [
    {
      title: "Gotong Royong",
      desc: "Prinsip utama kebersamaan dalam membangun kesejahteraan warga Derwati.",
      icon: HeartHandshake,
      color: "from-red-500 to-red-600"
    },
    {
      title: "Kekeluargaan",
      desc: "Mengedepankan musyawarah mufakat dan semangat persaudaraan anggota.",
      icon: Users,
      color: "from-emerald-600 to-emerald-700"
    },
    {
      title: "Transparansi",
      desc: "Laporan keuangan dan kegiatan terbuka untuk diaudit seluruh anggota.",
      icon: Eye,
      color: "from-slate-700 to-slate-800"
    },
    {
      title: "Akuntabilitas",
      desc: "Pengelolaan dana dan unit usaha yang bertanggung jawab secara hukum & profesional.",
      icon: Scale,
      color: "from-amber-600 to-amber-700"
    },
    {
      title: "Inovasi",
      desc: "Pemanfaatan teknologi digital untuk memperluas pemasaran UMKM Derwati.",
      icon: Sparkles,
      color: "from-blue-600 to-blue-700"
    }
  ];

  return (
    <section id="tentang" className="py-20 bg-slate-50 dark:bg-slate-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
            <Building className="w-3.5 h-3.5" /> Profil Koperasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Mengenal Lebih Dekat <span className="text-red-600">Koperasi Merah Putih</span> Derwati
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Wadah kolaborasi ekonomi masyarakat berbasis gotong royong di bawah payung hukum yang sah dan profesional.
          </p>
        </div>

        {/* History Banner Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full pointer-events-none" />
          
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-widest">
                Sejarah Singkat
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Berdiri Sejak Tahun {COOPERATIVE_INFO.establishedYear} di Jantung Derwati Rancasari
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                Koperasi Desa/Kelurahan Merah Putih Derwati didirikan atas inisiatif para tokoh masyarakat, kelompok tani, pengrajin UMKM, dan aparatur kelurahan untuk menjawab tantangan pemulihan ekonomi warga. Bermula dari unit simpan pinjam skala RW, kini berkembang menjadi wadah koperasi serba usaha yang mengelola distribusi sembako, penyerapan hasil pertanian, hingga fasilitasi permodalan digital bagi ratusan anggota.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/60 px-3 py-1.5 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Terdaftar Kementerian Koperasi
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700/60 px-3 py-1.5 rounded-lg">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Pengelolaan Berbasis Transparansi
                </div>
              </div>
            </div>

            <div className="md:col-span-4 bg-gradient-to-br from-red-600 via-red-700 to-emerald-800 text-white rounded-2xl p-6 shadow-md text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-white/20 mx-auto flex items-center justify-center font-bold">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-bold text-lg">Legalitas Terverifikasi</h4>
              <div className="space-y-1.5 text-xs text-red-100">
                <p><strong className="text-white">No. SK AHU:</strong><br />{COOPERATIVE_INFO.legalNo}</p>
                <p><strong className="text-white">NIK Koperasi:</strong><br />{COOPERATIVE_INFO.nikKoperasi}</p>
              </div>
              <div className="pt-2 border-t border-white/20 text-xs font-semibold text-emerald-200">
                Status: AKTIF & TERKREDITASI
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs for Details */}
        <div className="flex justify-center mb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex space-x-2 sm:space-x-4">
            <button
              onClick={() => setActiveTab('visi-misi')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'visi-misi'
                  ? 'border-red-600 text-red-600 dark:text-red-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              Visi, Misi & Nilai
            </button>

            <button
              onClick={() => setActiveTab('pengurus')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'pengurus'
                  ? 'border-red-600 text-red-600 dark:text-red-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              Pengurus & Pengawas
            </button>

            <button
              onClick={() => setActiveTab('legalitas')}
              className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'legalitas'
                  ? 'border-red-600 text-red-600 dark:text-red-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400'
              }`}
            >
              Legalitas & Landasan
            </button>
          </div>
        </div>

        {/* Tab Content 1: Visi & Misi & Values */}
        {activeTab === 'visi-misi' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Vision Card */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-700 relative">
                <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/80 text-red-600 flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Visi Koperasi</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  "Menjadi Koperasi Desa/Kelurahan percontohan yang mandiri, akuntabel, dan terdepan dalam memberdayakan potensi UMKM serta meningkatkan kesejahteraan ekonomi warga Kelurahan Derwati menuju masyarakat yang sejahtera dan berdaya saing."
                </p>
              </div>

              {/* Mission Card */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 flex items-center justify-center mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Misi Koperasi</h3>
                <ul className="space-y-2 text-slate-600 dark:text-slate-300 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Menyediakan produk kebutuhan pokok berkualitas dengan harga terjangkau bagi warga.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Mendampingi & mempromosikan produk UMKM olahan, kuliner, dan kerajinan anggota.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Menyerap dan memasok hasil pertanian & peternakan lokal dengan harga adil.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Mengembangkan layanan keuangan simpan pinjam yang amanah dan transparan.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Values Grid */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                Nilai-Nilai Utama Koperasi Merah Putih
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {values.map((v, i) => {
                  const Icon = v.icon;
                  return (
                    <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 text-center hover:shadow-md transition">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${v.color} text-white flex items-center justify-center mx-auto mb-3 shadow-sm`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">{v.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{v.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: Pengurus & Pengawas */}
        {activeTab === 'pengurus' && (
          <div className="space-y-10 animate-fadeIn">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 text-center">
                Struktur Pengurus & Pengawas Koperasi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center mb-8">
                Masa Bakti 2023 - 2028 • Ditetapkan dalam RAT Anggota
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEAM_MEMBERS.map((member, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-xs flex items-center space-x-4 hover:border-red-300 transition">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-red-500/30"
                    />
                    <div>
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase mb-1 ${
                        member.roleType === 'Pengurus' 
                          ? 'bg-red-100 text-red-700 dark:bg-red-950/80 dark:text-red-300' 
                          : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                      }`}>
                        {member.roleType}
                      </span>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">{member.name}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{member.position}</p>
                      {member.phone && (
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {member.phone}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 3: Legalitas */}
        {activeTab === 'legalitas' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 space-y-6 animate-fadeIn max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileCheck className="w-6 h-6 text-red-600" /> Payung Hukum & Sertifikasi Koperasi
                </h3>
                <p className="text-xs text-slate-500">
                  Resmi terdaftar di Kementerian Koperasi & UKM RI
                </p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 shrink-0">
                <KopdeskelLogo className="h-10" showSubtitle={true} subtitleText="DERWATI" />
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300">
              Koperasi Desa/Kelurahan Merah Putih Derwati berdiri secara sah di mata hukum Republik Indonesia dan terdaftar di Kementerian Koperasi dan UKM serta Dinas Koperasi Kota Bandung.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Akte Pendirian & SK Kemenkumham</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{COOPERATIVE_INFO.legalNo}</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nomor Induk Koperasi (NIK)</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{COOPERATIVE_INFO.nikKoperasi}</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nomor Pokok Wajib Pajak (NPWP)</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">42.891.302.4-429.000</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl border border-slate-200 dark:border-slate-600">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Wilayah Kerja Resmi</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">Kelurahan Derwati, Rancasari Bandung</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
