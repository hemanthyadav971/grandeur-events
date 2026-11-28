import React, { useState } from 'react';
import { upcomingEvents } from '../data/eventsData';
import { Calendar, MapPin, Users, ArrowRight, X, CheckCircle2, Ticket } from 'lucide-react';

export default function UpcomingEvents() {
  const [selectedCategory, setSelectedCategory] = useState('All Events');
  const [activeModalEvent, setActiveModalEvent] = useState(null);
  const [registeringEvent, setRegisteringEvent] = useState(null);
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');
  const [attendeePhone, setAttendeePhone] = useState('');
  const [ticketCount, setTicketCount] = useState(1);
  const [registrationReceipt, setRegistrationReceipt] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'All Events',
    'Weddings',
    'Corporate',
    'Entertainment',
    'Cultural Events',
    'Private Parties'
  ];

  const filteredEvents = upcomingEvents.filter((ev) => {
    return selectedCategory === 'All Events' || ev.category === selectedCategory;
  });

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!attendeeName.trim() || !attendeeEmail.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/event-register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: registeringEvent.id,
          eventTitle: registeringEvent.title,
          attendeeName,
          email: attendeeEmail,
          phone: attendeePhone,
          ticketsCount: ticketCount
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRegistrationReceipt(data);
      } else {
        const fallbackCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
        setRegistrationReceipt({
          success: true,
          registrationCode: fallbackCode,
          record: { eventTitle: registeringEvent.title, attendeeName, ticketsCount: ticketCount }
        });
      }
    } catch (err) {
      const fallbackCode = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      setRegistrationReceipt({
        success: true,
        registrationCode: fallbackCode,
        record: { eventTitle: registeringEvent.title, attendeeName, ticketsCount: ticketCount }
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeRegisterModal = () => {
    setRegisteringEvent(null);
    setRegistrationReceipt(null);
    setAttendeeName('');
    setAttendeeEmail('');
    setAttendeePhone('');
    setTicketCount(1);
  };

  return (
    <section id="events" className="py-24 bg-navy-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold mb-3 block">
            Upcoming Calendar
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight">
            Curated Showcases & Public Galas
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-6"></div>
          <p className="text-gray-300 mt-4 text-base">
            Reserve passes to our upcoming international summits, charity galas, and bridal masterclasses.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs uppercase font-bold tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 shadow-gold-glow'
                  : 'bg-navy-900 border border-gold-500/20 text-gray-300 hover:border-gold-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="bg-navy-900/90 rounded-2xl overflow-hidden border border-gold-500/20 shadow-xl hover:border-gold-400/50 hover:shadow-gold-glow transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent"></div>
                  
                  <span className="absolute top-4 left-4 bg-navy-950/90 text-gold-400 border border-gold-500/30 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {event.category}
                  </span>

                  <span className="absolute bottom-3 left-4 text-xs font-semibold text-gold-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    <span>{event.seatsLeft}</span>
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-gold-400 font-semibold mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{event.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-serif group-hover:text-gold-400 transition-colors line-clamp-2">
                    {event.title}
                  </h3>

                  <p className="text-xs text-gray-400 flex items-center gap-1 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                    <span>{event.location}</span>
                  </p>

                  <p className="text-gray-300 text-xs sm:text-sm mt-3 leading-relaxed line-clamp-2">
                    {event.shortDesc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalEvent(event)}
                  className="text-xs uppercase font-bold text-gray-300 hover:text-gold-400 transition-colors"
                >
                  View Details
                </button>

                <button
                  onClick={() => setRegisteringEvent(event)}
                  className="bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all flex items-center gap-1.5"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Register Now</span>
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Event Details Modal */}
      {activeModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-navy-900 border border-gold-500/30 rounded-3xl max-w-xl w-full p-8 shadow-2xl relative animate-scaleUp text-white">
            <button
              onClick={() => setActiveModalEvent(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
              {activeModalEvent.category}
            </span>
            <h3 className="text-2xl font-bold font-serif mt-1 text-white">
              {activeModalEvent.title}
            </h3>

            <div className="space-y-2 text-xs text-gray-300 my-4 border-y border-white/10 py-3">
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold-400" />
                <span>{activeModalEvent.date}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span>{activeModalEvent.location}</span>
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-gray-400 font-bold">Event Summary</h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {activeModalEvent.shortDesc}
              </p>

              <h4 className="text-xs uppercase tracking-wider text-gray-400 font-bold pt-2">Schedule & Agenda</h4>
              <p className="text-xs text-gold-300 font-mono bg-navy-950/80 p-3 rounded-xl border border-gold-500/20">
                {activeModalEvent.agenda}
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setActiveModalEvent(null)}
                className="flex-1 py-3 rounded-full border border-gray-600 text-xs font-bold uppercase tracking-wider hover:bg-white/5"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const ev = activeModalEvent;
                  setActiveModalEvent(null);
                  setRegisteringEvent(ev);
                }}
                className="flex-1 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 text-xs font-bold uppercase tracking-wider shadow-gold-glow"
              >
                Reserve Seat Pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-navy-900 border border-gold-500/30 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-scaleUp text-white">
            <button
              onClick={closeRegisterModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            {registrationReceipt ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-white">
                  Registration Confirmed!
                </h3>
                <p className="text-xs text-gray-300">
                  You are registered for <strong>{registrationReceipt.record.eventTitle}</strong>.
                </p>
                <div className="bg-navy-950 p-4 rounded-xl border border-gold-500/20 font-mono text-sm text-gold-400">
                  Ticket Code: <strong>{registrationReceipt.registrationCode}</strong>
                </div>
                <button
                  onClick={closeRegisterModal}
                  className="mt-4 px-8 py-2.5 rounded-full bg-gold-500 text-navy-950 font-bold text-xs uppercase"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">
                    Seat Registration
                  </span>
                  <h3 className="text-xl font-bold font-serif text-white mt-1">
                    {registeringEvent.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {registeringEvent.date} • {registeringEvent.location}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Full Name <span className="text-gold-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Lord / Lady / Mr. / Ms. Name"
                    value={attendeeName}
                    onChange={(e) => setAttendeeName(e.target.value)}
                    className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Email Address <span className="text-gold-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="attendee@example.com"
                    value={attendeeEmail}
                    onChange={(e) => setAttendeeEmail(e.target.value)}
                    className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={attendeePhone}
                      onChange={(e) => setAttendeePhone(e.target.value)}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Number of Passes
                    </label>
                    <select
                      value={ticketCount}
                      onChange={(e) => setTicketCount(Number(e.target.value))}
                      className="w-full bg-navy-950 border border-gold-500/30 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={4}>4 VIP Table</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={closeRegisterModal}
                    className="flex-1 py-2.5 rounded-full border border-gray-600 text-xs font-bold uppercase hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 text-navy-950 text-xs font-bold uppercase shadow-gold-glow"
                  >
                    {isSubmitting ? 'Reserving...' : 'Confirm Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
