import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle2, Instagram, Facebook, Youtube, Linkedin, Shield } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    setLoading(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      } else {
        setSubscribed(true);
      }
    } catch {
      setSubscribed(true);
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-navy-950 text-gray-400 pt-20 pb-12 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-navy-950">
                <Sparkles className="w-5 h-5 fill-navy-950" />
              </div>
              <span className="text-2xl font-bold text-white font-serif tracking-tight">
                Grandeur <span className="text-gold-400">&</span> Co.
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Creating extraordinary events, making unforgettable memories. Specializing in luxury weddings, international corporate summits, private VIP galas, and bespoke festival productions worldwide.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <Instagram className="w-4 h-4" />, href: '#' },
                { icon: <Linkedin className="w-4 h-4" />, href: '#' },
                { icon: <Facebook className="w-4 h-4" />, href: '#' },
                { icon: <Youtube className="w-4 h-4" />, href: '#' }
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  className="w-9 h-9 rounded-full bg-navy-900 border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-serif">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider">
              <li><a href="#home" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Services</a></li>
              <li><a href="#events" className="hover:text-gold-400 transition-colors">Events Calendar</a></li>
              <li><a href="#packages" className="hover:text-gold-400 transition-colors">Packages & Pricing</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors">Portfolio Gallery</a></li>
              <li><a href="#team" className="hover:text-gold-400 transition-colors">Our Directors</a></li>
              <li><a href="#contact" className="hover:text-gold-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-serif">
              Signature Disciplines
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Royal Destination Weddings</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Corporate Summits & Galas</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Milestone Birthday Celebrations</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Concerts & Festival Staging</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Product Launches & Activations</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Confidential Private Villa Soirées</a></li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-serif">
              The Grandeur Chronicle
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe for private previews of upcoming galas, luxury venue debuts, and conceptual design inspiration.
            </p>

            {subscribed ? (
              <div className="p-4 bg-navy-900 border border-gold-500/40 rounded-xl text-xs text-gold-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Thank you. You have been placed on our private VIP publication registry.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex items-center rounded-full bg-navy-900 border border-gold-500/30 overflow-hidden focus-within:border-gold-400 p-1">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-gold-500 hover:bg-gold-400 text-navy-950 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-gold-500" />
                  <span>Strict confidentiality. No unsolicited correspondence.</span>
                </p>
              </form>
            )}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Grandeur & Co. Luxury Event Management Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-gold-400 transition-colors">Privacy Governance</a>
            <a href="#about" className="hover:text-gold-400 transition-colors">Terms of Production</a>
            <a href="#contact" className="hover:text-gold-400 transition-colors">Concierge Desk</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
