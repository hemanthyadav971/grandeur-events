import React from 'react';
import { teamData } from '../data/eventsData';
import { Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Team() {
  return (
    <section id="team" className="py-24 bg-slateSubtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-semibold mb-3 block">
            Executive Leadership
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-navy-950 tracking-tight">
            Meet the Masters Behind the Magic
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-600 mt-4 text-base">
            An elite cohort of visionary directors, architectural floral designers, and production logistics specialists.
          </p>
        </div>

        {/* 6 Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamData.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col group"
            >
              <div className="relative h-72 overflow-hidden bg-navy-950">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>
                <span className="absolute bottom-3 right-4 bg-navy-900/90 text-gold-400 border border-gold-500/30 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {member.experience}
                </span>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-serif text-navy-950 group-hover:text-gold-600 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs uppercase font-bold tracking-wider text-gold-600 mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-gray-100 flex items-center gap-3 text-gray-400">
                  <a href="#" className="hover:text-gold-600 transition-colors" aria-label="LinkedIn">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="hover:text-gold-600 transition-colors" aria-label="Instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="#" className="hover:text-gold-600 transition-colors" aria-label="Twitter">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
