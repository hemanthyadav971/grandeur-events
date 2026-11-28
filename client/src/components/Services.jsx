import React, { useState } from 'react';
import { servicesData } from '../data/eventsData';
import { ArrowRight, Check, X, Calendar, Sparkles } from 'lucide-react';

export default function Services({ onSelectServiceToBook }) {
  const [activeModalService, setActiveModalService] = useState(null);

  return (
    <section id="services" className="py-24 bg-slateSubtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Mastery Across Every Occasion</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-navy-950 tracking-tight font-serif">
            Our Event Services & Productions
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-600 mt-4 text-base sm:text-lg">
            Ten specialized disciplines covering full-cycle planning, custom stagecraft, gourmet catering, and seamless guest hospitality.
          </p>
        </div>

        {/* 10 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200/90 shadow-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col group"
            >
              {/* Image & Price */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"></div>
                
                <span className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur-md text-gold-400 border border-gold-500/30 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {service.category}
                </span>

                <span className="absolute bottom-4 left-4 text-white font-serif text-sm">
                  Starting from <strong className="text-gold-400 text-base">{service.startingPrice}</strong>
                </span>
              </div>

              {/* Card Content */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-navy-950 font-serif group-hover:text-gold-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm mt-3 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalService(service)}
                    className="text-xs uppercase font-bold tracking-wider text-navy-900 hover:text-gold-600 flex items-center gap-1.5 transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onSelectServiceToBook(service.title)}
                    className="bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Inquire</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gold-500/20 relative animate-scaleUp">
            
            <button
              onClick={() => setActiveModalService(null)}
              className="sticky top-4 float-right mr-4 z-20 w-9 h-9 rounded-full bg-navy-900/80 hover:bg-navy-900 text-white flex items-center justify-center shadow-lg transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-64 overflow-hidden">
              <img
                src={activeModalService.image}
                alt={activeModalService.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
                  {activeModalService.category} • From {activeModalService.startingPrice}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-serif text-white mt-1">
                  {activeModalService.title}
                </h3>
              </div>
            </div>

            <div className="p-8 sm:p-10 space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
                  Service Overview
                </h4>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {activeModalService.fullDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-navy-950 mb-3">
                  Comprehensive Inclusions & Execution
                </h4>
                <ul className="space-y-2.5">
                  {activeModalService.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                      <Check className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="flex-1 py-3 rounded-full border border-gray-300 text-gray-700 text-xs font-bold uppercase tracking-wider hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceToBook(title);
                  }}
                  className="flex-1 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider shadow-gold-glow hover:shadow-lg transition-all"
                >
                  Book This Experience
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
