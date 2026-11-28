import React, { useState } from 'react';
import { galleryData } from '../data/eventsData';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filters = ['All', 'Weddings', 'Corporate', 'Concerts', 'Private Parties', 'Cultural'];

  const filteredItems = galleryData.filter((item) => {
    return selectedFilter === 'All' || item.category === selectedFilter;
  });

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-navy-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold mb-3 block">
            Visual Storytelling
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Our Portfolio & Production Gallery
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-300 mt-4 text-base">
            A glimpse into the celebrations, architectural stages, and lavish ballroom installations we have brought to life.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-14">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-5 py-2 rounded-full text-xs uppercase font-bold tracking-wider transition-all ${
                selectedFilter === f
                  ? 'bg-gold-500 text-navy-950 shadow-gold-glow'
                  : 'bg-navy-950 border border-gold-500/20 text-gray-300 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Modern Masonry/Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="relative group rounded-2xl overflow-hidden cursor-pointer h-72 border border-gold-500/20 shadow-xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">
                  {item.category}
                </span>
                <h4 className="text-base font-bold font-serif text-white mt-1">
                  {item.title}
                </h4>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-gold-300">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Fullsize</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/95 backdrop-blur-md animate-fadeIn">
          
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-gold-400 p-2 z-20"
            aria-label="Close Lightbox"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-white flex items-center justify-center z-20 transition-all"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-white flex items-center justify-center z-20 transition-all"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center animate-scaleUp">
            <img
              src={filteredItems[lightboxIndex].image}
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-gold-500/20"
            />
            <div className="text-center mt-4">
              <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="text-xl font-bold font-serif text-white mt-1">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-gray-300 max-w-lg mx-auto mt-1">
                {filteredItems[lightboxIndex].description}
              </p>
            </div>
          </div>

        </div>
      )}
    </section>
  );
}
