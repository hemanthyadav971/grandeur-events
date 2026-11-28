import React from 'react';
import { Award, Compass, HeartHandshake, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      title: 'Our Mission',
      desc: 'To design and execute bespoke, world-class events that transcend traditional celebrations—fusing sensory elegance, high-impact storytelling, and effortless precision.'
    },
    {
      title: 'Our Vision',
      desc: 'To remain the quintessential international partner for discerning couples, global corporations, and cultural institutions seeking unforgettable productions.'
    },
    {
      title: 'Our Philosophy',
      desc: 'Every detail is intentional. From floral geometry and custom fragrance design to acoustic harmony and discreet VIP logistics, we engineer pure wonder.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-navy-900 text-white relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Grandeur Story</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-serif">
            A Legacy of Designing the <br />
            <span className="gold-gradient-text italic font-normal">World's Most Celebrated Moments</span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-6"></div>
        </div>

        {/* Story & Visual Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80"
                  alt="Floral Wedding Stage"
                  className="rounded-2xl shadow-2xl object-cover h-64 w-full border border-gold-500/20"
                />
                <img
                  src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80"
                  alt="Luxury Dining Table"
                  className="rounded-2xl shadow-2xl object-cover h-48 w-full border border-gold-500/20"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80"
                  alt="Corporate Gala Stage"
                  className="rounded-2xl shadow-2xl object-cover h-48 w-full border border-gold-500/20"
                />
                <img
                  src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80"
                  alt="Concert Lighting"
                  className="rounded-2xl shadow-2xl object-cover h-64 w-full border border-gold-500/20"
                />
              </div>
            </div>

            {/* Overlaid Achievement Badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-navy-950/95 border border-gold-400/40 p-4 rounded-2xl shadow-gold-glow backdrop-blur-md flex items-center gap-4 min-w-[280px]">
              <div className="w-12 h-12 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center font-bold text-xl font-serif">
                12+
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-400 font-bold">Years of Excellence</p>
                <p className="text-[11px] text-gray-300">Over 850 Global Landmark Events</p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Story & Approach */}
          <div className="lg:col-span-6 space-y-6 pt-4">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-bold">
              Who We Are
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif leading-snug">
              Transforming Ambitious Visions into Flawless Reality
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Founded in 2014, Grandeur & Co. was built upon a single guiding tenet: that an event should never be merely attended—it should be felt, remembered, and talked about for decades.
            </p>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Our multidisciplinary collective of architects, set fabricators, lighting engineers, floral designers, and culinary curators works seamlessly across the globe. From private Tuscan villas to metropolitan convention centers, we navigate permits, acoustics, catering, and celebrity riders with calm, uncompromising mastery.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                'Single-point executive accountability from concept to breakdown',
                'Comprehensive 3D architectural rendering & acoustic simulations',
                'Global vendor network guaranteeing privileged pricing & priority',
                'Discreet non-disclosure protocols for high-profile clientele'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 3 Pillars: Mission, Vision, Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="bg-navy-950/70 border border-gold-500/20 rounded-2xl p-8 hover:border-gold-400/50 hover:shadow-gold-glow transition-all"
            >
              <h4 className="text-xl font-bold text-gold-400 font-serif mb-3">
                {p.title}
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
