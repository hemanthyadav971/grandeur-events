import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingWhatsApp() {
  const [tooltipVisible, setTooltipVisible] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-end flex-col gap-2">
      {tooltipVisible && (
        <div className="bg-navy-950 text-white text-xs py-2 px-3.5 rounded-2xl shadow-2xl border border-gold-500/30 flex items-center gap-2 animate-bounce">
          <span className="font-semibold text-gold-300">Direct VIP WhatsApp Line 💬</span>
          <button
            onClick={() => setTooltipVisible(false)}
            className="text-gray-400 hover:text-white"
            aria-label="Dismiss chat tip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <a
        href="https://wa.me/18005553836?text=Hello%20Grandeur%20%26%20Co.!%20I%20would%20like%20to%20inquire%20about%20event%20management%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-tr from-[#25D366] to-[#128C7E] text-white rounded-full flex items-center justify-center shadow-gold-glow hover:scale-110 transition-transform focus:outline-none"
        aria-label="Contact Event Concierge on WhatsApp"
        title="Direct VIP WhatsApp Line"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
