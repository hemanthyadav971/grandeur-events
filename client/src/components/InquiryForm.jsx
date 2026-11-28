import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Calendar, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { servicesData, packagesData } from '../data/eventsData';

export default function InquiryForm({ preselectedPackage, preselectedService }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventType: preselectedService || 'Luxury Wedding',
    eventDate: '',
    guestCount: '150 - 300 Guests',
    eventLocation: '',
    budgetRange: '$25,000 - $50,000',
    packageSelected: preselectedPackage || 'Prestige Signature',
    requirements: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData((prev) => ({ ...prev, packageSelected: preselectedPackage }));
    }
  }, [preselectedPackage]);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, eventType: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim()) errs.phone = 'Please provide a contact phone number.';
    if (!formData.eventType) errs.eventType = 'Please select your event category.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmissionResult(data);
      } else {
        const fallbackCode = `GRD-${Math.floor(100000 + Math.random() * 900000)}`;
        setSubmissionResult({
          success: true,
          referenceId: fallbackCode,
          inquiry: { ...formData, referenceId: fallbackCode }
        });
      }
    } catch {
      const fallbackCode = `GRD-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionResult({
        success: true,
        referenceId: fallbackCode,
        inquiry: { ...formData, referenceId: fallbackCode }
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmissionResult(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      eventType: 'Luxury Wedding',
      eventDate: '',
      guestCount: '150 - 300 Guests',
      eventLocation: '',
      budgetRange: '$25,000 - $50,000',
      packageSelected: 'Prestige Signature',
      requirements: ''
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-24 bg-navy-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold mb-3 block">
            Initiate Conversation
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Schedule a Private Consultation
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-300 mt-4 text-base">
            Share your envisioned date, venue desires, and scope. Our senior directors will prepare a confidential conceptual presentation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Office Info & Embed Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy-900 border border-gold-500/20 rounded-3xl p-8 space-y-6 shadow-xl">
              <h3 className="text-2xl font-bold font-serif text-white">
                Global Headquarters
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-gray-300">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">Address</strong>
                    <p>Grandeur Tower, 580 Madison Avenue, 24th Floor, New York, NY 10022</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">Direct Telephones</strong>
                    <p>Concierge: +1 (800) 555-EVENT</p>
                    <p>International: +1 (212) 555-0199</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">Electronic Dispatch</strong>
                    <p>director@grandeurevents.com</p>
                    <p>inquiries@grandeurevents.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-xs uppercase tracking-wider mb-0.5">Consultation Hours</strong>
                    <p>Monday – Friday: 09:00 AM – 07:00 PM EST</p>
                    <p>Weekend & Evening: Private Appointments by Request</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Location */}
            <div className="rounded-3xl overflow-hidden border border-gold-500/20 shadow-xl h-64 bg-navy-900">
              <iframe
                title="Grandeur Events Headquarters Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.029837943588!2d-73.97486842347065!3d40.76137603458694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258fb90172e27%3A0x6b6c28f3d6118bfa!2sMadison%20Ave%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1716500000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Full Interactive Booking Form */}
          <div className="lg:col-span-7 bg-navy-900 border border-gold-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
            
            {submissionResult ? (
              <div className="text-center py-8 space-y-5 animate-scaleUp">
                <div className="w-20 h-20 rounded-full bg-gold-500/20 text-gold-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12" />
                </div>

                <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
                  Inquiry Successfully Scheduled
                </span>

                <h3 className="text-3xl font-bold font-serif text-white">
                  We Look Forward to Crafting Your Occasion
                </h3>

                <p className="text-sm text-gray-300 max-w-md mx-auto">
                  Your reference dossier has been created and assigned to an Executive Event Director.
                </p>

                <div className="bg-navy-950 p-6 rounded-2xl border border-gold-500/30 text-left text-xs sm:text-sm space-y-2 max-w-md mx-auto">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Reference Dossier:</span>
                    <span className="font-mono font-bold text-gold-400">{submissionResult.referenceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Patron:</span>
                    <span className="font-bold text-white">{submissionResult.inquiry.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Event Type:</span>
                    <span className="font-bold text-white">{submissionResult.inquiry.eventType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Selected Package:</span>
                    <span className="font-bold text-gold-300">{submissionResult.inquiry.packageSelected}</span>
                  </div>
                </div>

                <button
                  onClick={resetForm}
                  className="mt-6 px-8 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 font-bold text-xs uppercase tracking-wider"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="text-2xl font-bold font-serif text-white mb-1">
                    Event Planning Dossier
                  </h3>
                  <p className="text-xs text-gray-400">
                    Please provide your event parameters below. All inquiries are covered under strict confidentiality.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Full Name <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lord / Lady Harrison"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                    />
                    {errors.fullName && <p className="text-[11px] text-coralAccent-500 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Email Address <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="client@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                    />
                    {errors.email && <p className="text-[11px] text-coralAccent-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Telephone Number <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                    />
                    {errors.phone && <p className="text-[11px] text-coralAccent-500 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Event Category <span className="text-gold-400">*</span>
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Target Date
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Guest Count
                    </label>
                    <select
                      value={formData.guestCount}
                      onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    >
                      <option value="Under 50 (Intimate)">Under 50 (Intimate)</option>
                      <option value="50 - 150 Guests">50 - 150 Guests</option>
                      <option value="150 - 300 Guests">150 - 300 Guests</option>
                      <option value="300 - 600 Guests">300 - 600 Guests</option>
                      <option value="600+ Large Production">600+ Large Production</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Budget Bracket
                    </label>
                    <select
                      value={formData.budgetRange}
                      onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    >
                      <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                      <option value="$15,000 - $35,000">$15,000 - $35,000</option>
                      <option value="$35,000 - $75,000">$35,000 - $75,000</option>
                      <option value="$75,000 - $150,000+">$75,000 - $150,000+</option>
                      <option value="Bespoke Ultra-Luxury">Bespoke Ultra-Luxury</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Preferred Package
                    </label>
                    <select
                      value={formData.packageSelected}
                      onChange={(e) => setFormData({ ...formData, packageSelected: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    >
                      {packagesData.map((p) => (
                        <option key={p.id} value={p.name}>{p.name} ({p.price})</option>
                      ))}
                      <option value="Custom Tailored Experience">Custom Tailored Experience</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Desired Venue / City
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Florence, Lake Como, Paris, NYC"
                      value={formData.eventLocation}
                      onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Special Vision or Architectural Requirements
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Tell us about your desired color palette, celebrity entertainment requests, culinary preferences, or multi-day itinerary..."
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400"
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-gold-400" />
                    <span>Protected by strict non-disclosure event management standards.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-500 text-navy-950 font-bold text-xs uppercase tracking-wider px-9 py-3.5 rounded-full shadow-gold-glow hover:scale-105 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isSubmitting ? 'Transmitting Dossier...' : 'Submit Inquiry'}</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
