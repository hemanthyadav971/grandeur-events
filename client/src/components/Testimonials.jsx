import React, { useState } from 'react';
import { testimonialsData } from '../data/eventsData';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((c) => (c === 0 ? testimonialsData.length - 1 : c - 1));
  };

  const next = () => {
    setCurrentIndex((c) => (c === testimonialsData.length - 1 ? 0 : c + 1));
  };

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold mb-3 block">
            Patron Acclaim
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-navy-950 tracking-tight">
            Words from Discerning Clients
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-600 mt-4 text-base">
            Honored to have shaped memories for nobility, corporate pioneers, and wonderful families worldwide.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="max-w-3xl mx-auto relative">
          <div className="bg-slateSubtle rounded-3xl p-8 sm:p-14 border border-gray-200 shadow-xl relative">
            <Quote className="w-14 h-14 text-gold-400/20 absolute top-8 right-8 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center gap-1.5 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
              ))}
            </div>

            {/* Quote Body */}
            <p className="text-lg sm:text-xl font-serif italic text-gray-800 leading-relaxed mb-8">
              "{current.feedback}"
            </p>

            {/* Client Signature */}
            <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
              <img
                src={current.avatar}
                alt={current.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gold-400 shadow-sm"
              />
              <div>
                <h4 className="text-base font-bold text-navy-950 font-serif">
                  {current.name}
                </h4>
                <p className="text-xs text-gold-700 font-semibold">
                  {current.eventType}
                </p>
              </div>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-between mt-6 px-4">
            <div className="flex gap-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === i ? 'w-8 bg-gold-500' : 'w-2 bg-gray-300'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-white border border-gray-300 text-navy-950 flex items-center justify-center hover:bg-gold-500 hover:text-white shadow-sm transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-white border border-gray-300 text-navy-950 flex items-center justify-center hover:bg-gold-500 hover:text-white shadow-sm transition-colors"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
