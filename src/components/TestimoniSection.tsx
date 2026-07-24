import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, MessageSquareQuote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const TestimoniSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex(prev => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setCurrentIndex(prev => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-400 text-xs font-bold uppercase tracking-wider">
            <MessageSquareQuote className="w-3.5 h-3.5" /> Testimoni Anggota
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Apa Kata Warga & <span className="text-red-600">Anggota Koperasi?</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Pengalaman nyata petani, pelaku UMKM, dan ibu rumah tangga di Kelurahan Derwati
          </p>
        </div>

        {/* Testimonial Card Slider */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-slate-700 shadow-lg relative">
          
          <Quote className="w-16 h-16 text-red-500/10 dark:text-red-500/20 absolute top-6 right-8 pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Stars */}
            <div className="flex items-center space-x-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
              ))}
            </div>

            {/* Quote Comment */}
            <p className="text-base sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed italic">
              "{current.comment}"
            </p>

            {/* Member Profile */}
            <div className="flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-red-500/30"
              />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{current.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{current.role}</p>
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Anggota Aktif Sejak {current.joinedYear}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-end space-x-2 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-red-600 hover:text-white transition"
              title="Testimoni Sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={nextTestimonial}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-red-600 hover:text-white transition"
              title="Testimoni Selanjutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
