import React from 'react';
import { packagesData } from '../data/eventsData';
import { Check, Star, Sparkles, ArrowRight } from 'lucide-react';

export default function Packages({ onSelectPackage }) {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold mb-3 block">
            Event Packages & Investment
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-navy-950 tracking-tight">
            Transparent, Curated Tiers of Luxury
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-600 mt-4 text-base">
            Choose from three calibrated foundations, or partner with our directors to fabricate a 100% custom experience.
          </p>
        </div>

        {/* 3 Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packagesData.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 sm:p-10 transition-all duration-300 flex flex-col justify-between relative ${
                pkg.popular
                  ? 'bg-navy-950 text-white shadow-2xl border-2 border-gold-400 scale-105 z-10'
                  : 'bg-slateSubtle text-gray-800 border border-gray-200 hover:shadow-xl hover:border-gold-400/40'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 text-[10px] font-extrabold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-gold-glow flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-navy-950" />
                  <span>Most Selected Signature Tier</span>
                </div>
              )}

              <div>
                <span className={`text-xs uppercase tracking-widest font-bold ${pkg.popular ? 'text-gold-400' : 'text-gold-700'}`}>
                  {pkg.tag}
                </span>

                <h3 className={`text-2xl font-bold font-serif mt-1 ${pkg.popular ? 'text-white' : 'text-navy-950'}`}>
                  {pkg.name}
                </h3>

                <p className={`text-xs mt-2 leading-relaxed ${pkg.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                  {pkg.subtitle}
                </p>

                <div className="my-6 pb-6 border-b border-gray-200/20">
                  <span className={`text-4xl font-bold font-serif ${pkg.popular ? 'text-gold-400' : 'text-navy-950'}`}>
                    {pkg.price}
                  </span>
                  <span className={`text-xs ml-2 ${pkg.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                    Starting base investment
                  </span>
                </div>

                <div className="space-y-3 mb-8">
                  <p className={`text-[11px] uppercase tracking-wider font-bold ${pkg.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                    Package Inclusions:
                  </p>
                  <ul className="space-y-3">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs leading-relaxed">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-gold-400' : 'text-gold-600'}`} />
                        <span className={pkg.popular ? 'text-gray-200' : 'text-gray-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className={`p-4 rounded-xl text-xs mb-6 ${pkg.popular ? 'bg-white/5 border border-white/10 text-gray-300' : 'bg-white border border-gray-200 text-gray-600'}`}>
                  <strong className="block text-gold-500 mb-0.5">Ideal For:</strong>
                  {pkg.idealFor}
                </div>

                <button
                  onClick={() => onSelectPackage(pkg.name)}
                  className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 text-navy-950 shadow-gold-glow hover:shadow-2xl hover:scale-[1.02]'
                      : 'bg-navy-950 text-white hover:bg-gold-500 hover:text-navy-950 shadow-md'
                  }`}
                >
                  <span>Choose {pkg.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Package Callout */}
        <div className="mt-16 bg-navy-950 text-white rounded-3xl p-8 sm:p-12 border border-gold-500/20 text-center max-w-4xl mx-auto shadow-xl">
          <Sparkles className="w-8 h-8 text-gold-400 mx-auto mb-3" />
          <h3 className="text-2xl font-bold font-serif text-white">
            Need a Fully Bespoke Production?
          </h3>
          <p className="text-gray-300 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
            From multi-day destination wedding weekends to global brand activations, our executive directors build completely custom scopes tailored to your exact budget and ambitions.
          </p>
          <button
            onClick={() => onSelectPackage('Custom Tailored Experience')}
            className="mt-6 inline-flex items-center gap-2 bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-gold-300 border border-gold-500/40 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all"
          >
            <span>Request Custom Scope</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
