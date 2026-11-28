import React from 'react';
import { ArrowRight, Calendar, Sparkles, Award, Star, Compass } from 'lucide-react';

export default function Hero({ onBookClick, onExploreServices }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 bg-navy-950">
      
      {/* Background Image with Deep Navy Luxury Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85"
          alt="Luxury Ballroom Event Production"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-1000"
          style={{ animationDuration: '10s' }}
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/85 to-navy-950/70"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-navy-950/50 to-navy-950"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Golden Emblem Pill */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gold-500/20 via-gold-400/20 to-gold-500/20 border border-gold-400/40 px-5 py-2 rounded-full mb-8 backdrop-blur-md shadow-gold-glow animate-fadeIn">
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-300">
            International Luxury Event Curators
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-5xl mx-auto font-serif">
          Creating Extraordinary Events, <br />
          <span className="gold-gradient-text italic font-normal">
            Making Unforgettable Memories.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed font-light">
          We transform your ideas into exceptional experiences through creativity, innovation, and flawless event execution across the world's most breathtaking venues.
        </p>

        {/* Dual Call-To-Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-10">
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold text-sm uppercase tracking-wider px-9 py-4 rounded-full shadow-gold-glow hover:shadow-2xl hover:scale-105 transition-all"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Event</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreServices}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-gold-500/30 hover:border-gold-400 text-sm font-semibold uppercase tracking-wider px-8 py-4 rounded-full backdrop-blur-sm transition-all"
          >
            <span>Explore Our Services</span>
          </button>
        </div>

        {/* Metric Badges / Stats Bar */}
        <div className="mt-20 pt-10 border-t border-gold-500/20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <span className="block text-3xl sm:text-4xl font-bold text-gold-400 font-serif">12+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 font-medium mt-1 block">Years of Mastery</span>
          </div>

          <div className="text-center">
            <span className="block text-3xl sm:text-4xl font-bold text-gold-400 font-serif">850+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 font-medium mt-1 block">Events Produced</span>
          </div>

          <div className="text-center">
            <span className="block text-3xl sm:text-4xl font-bold text-gold-400 font-serif">99.8%</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 font-medium mt-1 block">Client Satisfaction</span>
          </div>

          <div className="text-center">
            <span className="block text-3xl sm:text-4xl font-bold text-gold-400 font-serif">45+</span>
            <span className="text-xs uppercase tracking-wider text-gray-400 font-medium mt-1 block">Design & Gala Awards</span>
          </div>
        </div>

      </div>
    </section>
  );
}
