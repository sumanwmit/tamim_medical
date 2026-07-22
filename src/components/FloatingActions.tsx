import React, { useState, useEffect } from 'react';
import { Phone, ArrowUp, MessageSquare } from 'lucide-react';
import { BUSINESS_DETAILS } from '../data/pharmacyData';

interface FloatingActionsProps {
  onOpenWhatsAppModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenWhatsAppModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Back To Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to Top"
          className="pointer-events-auto p-3 rounded-full bg-slate-900/90 dark:bg-slate-100 text-white dark:text-slate-900 shadow-xl hover:bg-slate-800 dark:hover:bg-white transition-all transform hover:scale-110 active:scale-90 border border-slate-700/30"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Direct Call Floating Button */}
      <a
        href={`tel:${BUSINESS_DETAILS.phone}`}
        aria-label="Call Tamim Medical Agency"
        className="pointer-events-auto group flex items-center gap-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white p-3.5 rounded-full shadow-2xl hover:shadow-sky-500/30 transition-all transform hover:scale-105 active:scale-95 border border-white/20"
      >
        <Phone className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold pr-1">
          Call {BUSINESS_DETAILS.phone}
        </span>
      </a>

      {/* WhatsApp Floating Order Button */}
      <button
        onClick={onOpenWhatsAppModal}
        aria-label="WhatsApp Medicine Order"
        className="pointer-events-auto group flex items-center gap-2.5 bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl shadow-emerald-600/40 hover:shadow-emerald-600/60 transition-all transform hover:scale-105 active:scale-95 border border-white/30"
      >
        <MessageSquare className="w-6 h-6 shrink-0 fill-white/20" />
        <div className="text-left hidden sm:block">
          <div className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-100 leading-none">
            WhatsApp Order
          </div>
          <div className="text-xs font-bold leading-tight">Order Medicine Now</div>
        </div>
        <span className="sm:hidden text-xs font-bold">Order</span>
      </button>
    </div>
  );
};

export default FloatingActions;
