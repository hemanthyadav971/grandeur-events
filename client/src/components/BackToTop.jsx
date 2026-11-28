import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-24 right-8 z-40 w-10 h-10 rounded-full bg-navy-900 border border-gold-500/40 text-gold-400 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center shadow-xl hover:scale-110 transition-all"
      aria-label="Scroll back to top"
      title="Back to Top"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
