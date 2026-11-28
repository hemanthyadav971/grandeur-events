import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Menu, X, Phone, ArrowRight } from 'lucide-react';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Events', href: '#events' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Our Team', href: '#team' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/95 backdrop-blur-md py-3 border-b border-gold-500/20 shadow-2xl'
          : 'bg-gradient-to-b from-navy-950/80 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-950 font-bold shadow-gold-glow group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-navy-950 fill-navy-950" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-1 font-serif">
                Grandeur <span className="text-gold-400">&</span> Co.
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gold-300 font-semibold block -mt-1">
                Luxury Event Productions
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase font-medium tracking-wider text-gray-300 hover:text-gold-400 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-gold-400 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Button & Hotline */}
          <div className="hidden sm:flex items-center gap-5">
            <a
              href="tel:+18005553836"
              className="hidden md:flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>+1 (800) 555-EVENT</span>
            </a>

            <button
              onClick={onBookClick}
              className="flex items-center gap-2 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full shadow-gold-glow hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book an Event</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex xl:hidden items-center gap-3">
            <button
              onClick={onBookClick}
              className="sm:hidden text-xs font-bold uppercase tracking-wider bg-gold-500 text-navy-950 px-3.5 py-1.5 rounded-full"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-200 hover:text-gold-400 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-navy-950/98 border-b border-gold-500/20 px-6 pt-4 pb-8 space-y-4 animate-fadeIn shadow-2xl">
          <div className="grid grid-cols-2 gap-3 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase font-medium tracking-wider text-gray-300 hover:text-gold-400 py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-gold-500/20 flex flex-col gap-3">
            <a
              href="tel:+18005553836"
              className="flex items-center justify-center gap-2 text-xs font-semibold text-gray-300 py-2 bg-white/5 rounded-xl"
            >
              <Phone className="w-4 h-4 text-gold-400" />
              <span>Concierge: +1 (800) 555-EVENT</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider py-3 rounded-full shadow-gold-glow"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Event Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
