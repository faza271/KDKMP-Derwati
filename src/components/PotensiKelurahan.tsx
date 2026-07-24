import React from 'react';
import { 
  Utensils, Sprout, Egg, Palette, ShoppingBag, Wrench, 
  Sparkles, ArrowRight, Lightbulb, Factory, Compass
} from 'lucide-react';
import { POTENTIALS } from '../data/mockData';
import { PotentialItem } from '../types';

interface PotensiKelurahanProps {
  onSelectPotential: (item: PotentialItem) => void;
}

export const PotensiKelurahan: React.FC<PotensiKelurahanProps> = ({ onSelectPotential }) => {
  const iconComponents: Record<string, any> = {
    Utensils,
    Sprout,
    Egg,
    Palette,
    ShoppingBag,
    Wrench,
    Factory,
    Compass
  };

  return (
    <section id="potensi" className="py-20 bg-slate-50 dark:bg-slate-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
            <Lightbulb className="w-3.5 h-3.5" /> Keunggulan Wilayah
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Potensi Ekonomi <span className="text-red-600">Kelurahan Derwati</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Sektor-sektor unggulan masyarakat yang terus dikembangkan bersama Koperasi Merah Putih
          </p>
        </div>

        {/* Potential Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {POTENTIALS.map((item) => {
            const IconComponent = iconComponents[item.iconName] || Sparkles;

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xs card-hover flex flex-col group"
              >
                {/* Image & Badge Header */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-bold text-slate-800 dark:text-slate-200 shadow-sm flex items-center gap-1.5">
                    <IconComponent className="w-3.5 h-3.5 text-red-600" />
                    <span>{item.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Highlights Pill */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex flex-wrap gap-1.5">
                      {item.highlights.map((h, i) => (
                        <span key={i} className="text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-md">
                          ✓ {h}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => onSelectPotential(item)}
                      className="w-full mt-3 inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-700/70 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 text-slate-800 dark:text-slate-100 text-xs font-bold py-2.5 rounded-xl transition-all"
                    >
                      <span>Selengkapnya</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
