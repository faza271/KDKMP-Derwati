import React from 'react';
import { 
  MapPin, Users, LandPlot, Briefcase, GraduationCap, HeartPulse, 
  Building2, Store, Compass, Map, ExternalLink 
} from 'lucide-react';
import { DERWATI_PROFILE } from '../data/mockData';

export const ProfilDerwati: React.FC = () => {
  return (
    <section id="profil" className="py-20 bg-white dark:bg-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> Wilayah Kelurahan
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Profil Kelurahan <span className="text-emerald-700 dark:text-emerald-400">Derwati</span> Bandung
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Kecamatan Rancasari, Kota Bandung, Provinsi Jawa Barat, Indonesia
          </p>
        </div>

        {/* Overview & Key Stats Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16 items-stretch">
          
          {/* Main Description */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-800/80 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">
                Gambaran Umum
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Wilayah Strategis Bandung Timur Berbasis Pertanian Suburban & Sentra UMKM
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {DERWATI_PROFILE.overview}
              </p>
            </div>

            {/* Livelihoods Progress Bars */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-emerald-600" /> Mata Pencaharian Utama Penduduk
              </p>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                {DERWATI_PROFILE.livelihoods.map((lh, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-700 p-3 rounded-xl border border-slate-200 dark:border-slate-600 font-semibold text-slate-800 dark:text-slate-200">
                    {lh}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-red-600 to-red-700 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold mb-4">
                <LandPlot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-red-100 uppercase">Luas Wilayah</p>
                <p className="text-3xl font-extrabold mt-1">{DERWATI_PROFILE.areaSize}</p>
                <p className="text-[11px] text-red-200 mt-1">215 Hektar Daratan</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-700 to-emerald-800 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center font-bold mb-4">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-medium text-emerald-100 uppercase">Jumlah Penduduk</p>
                <p className="text-2xl sm:text-3xl font-extrabold mt-1">{DERWATI_PROFILE.population}</p>
                <p className="text-[11px] text-emerald-200 mt-1">Tersebar di 12 RW</p>
              </div>
            </div>

            <div className="sm:col-span-2 bg-slate-900 text-white rounded-3xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-bl-full pointer-events-none" />
              <div className="space-y-2">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                  <Compass className="w-4 h-4" /> Letak Geografis
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Berada di koordinat <strong className="text-white">6°57'13" LS & 107°40'44" BT</strong> dengan ketinggian rata-rata 670 meter di atas permukaan laut. Topografi relatif datar cocok untuk pemukiman & pertanian irigasi.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Boundaries & Map Section */}
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Geographical Boundaries */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-red-600" /> Batas Wilayah Kelurahan
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600">
                <span className="font-bold text-red-600 dark:text-red-400 uppercase">Utara</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{DERWATI_PROFILE.boundaries.north}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600">
                <span className="font-bold text-emerald-600 dark:text-emerald-400 uppercase">Selatan</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{DERWATI_PROFILE.boundaries.south}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600">
                <span className="font-bold text-amber-600 dark:text-amber-400 uppercase">Timur</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{DERWATI_PROFILE.boundaries.east}</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-white dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600">
                <span className="font-bold text-blue-600 dark:text-blue-400 uppercase">Barat</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{DERWATI_PROFILE.boundaries.west}</span>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Embed Container */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-3 border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden">
              <iframe
                title="Peta Lokasi Kelurahan Derwati Rancasari Bandung"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15842.123!2d107.675!3d-6.953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c2ee34b2f15d%3A0x501e8f1fc297120!2sDerwati%2C%20Kec.%20Rancasari%2C%20Kota%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1650000000000!5m2!1sid!2sid"
                className="w-full h-full border-0 rounded-2xl"
                loading="lazy"
              />
              <a
                href="https://maps.google.com/?q=Derwati+Rancasari+Bandung"
                target="_blank"
                rel="noreferrer"
                className="absolute bottom-3 right-3 bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-xl backdrop-blur-md flex items-center gap-1 hover:bg-slate-900 transition"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Public Facilities Stats Bar */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 text-center">
            Fasilitas Umum & Sarana Kelurahan Derwati
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DERWATI_PROFILE.facilities.map((fac, idx) => {
              const iconsMap: Record<string, any> = {
                GraduationCap, HeartPulse, Building2, Store
              };
              const IconComp = iconsMap[fac.icon] || Building2;
              return (
                <div key={idx} className="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950/80 text-red-600 flex items-center justify-center shrink-0">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{fac.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{fac.count}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
