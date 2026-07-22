import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Heart, ExternalLink, Plus, MessageSquare, ChevronRight, X } from 'lucide-react';
import { BUSINESS_DETAILS } from '../data/pharmacyData';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'disclaimer' | null>(null);

  // Global Tracking Hook Integration
  useEffect(() => {
    const TRACKING_ENDPOINT = 'https://tools.cprajapati.com/tracker/track.php';
    const urlParams = new URLSearchParams(window.location.search);
    let cid = urlParams.get('cid') || localStorage.getItem('wmit_active_cid');
    if (urlParams.get('cid')) {
      localStorage.setItem('wmit_active_cid', urlParams.get('cid') || '');
    }
    if (!cid) return;
    let visitorId = localStorage.getItem('wmit_visitor_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('wmit_visitor_id', visitorId);
    let sessionId = sessionStorage.getItem('wmit_session_id') || 'wmit_' + Math.random().toString(36).substring(2, 15);
    sessionStorage.setItem('wmit_session_id', sessionId);

    const getPageName = () => {
      const path = window.location.pathname;
      const segment = path.replace(/\/$/, '').split('/').pop();
      return segment ? segment.split('?')[0] : 'Home';
    };

    const sendInitPayload = () => {
      const payload = {
        cid: cid,
        visitor_id: visitorId,
        session_id: sessionId,
        page_name: getPageName(),
        referrer: document.referrer || '',
        device: window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        browser: navigator.userAgent,
        action: 'init'
      };
      fetch(TRACKING_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    const sendExitPayload = () => {
      const payload = {
        cid: cid,
        session_id: sessionId,
        page_name: getPageName(),
        action: 'page_change'
      };

      if (navigator.sendBeacon) {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(TRACKING_ENDPOINT, blob);
      } else {
        fetch(TRACKING_ENDPOINT, {
          method: 'POST',
          mode: 'cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true
        }).catch(() => {});
      }
    };

    sendInitPayload();

    const handleLocationChange = () => {
      sendExitPayload();
      setTimeout(sendInitPayload, 100);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('pagehide', sendExitPayload);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        sendExitPayload();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('pagehide', sendExitPayload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Plus className="w-5 h-5 text-emerald-400 font-black" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-white leading-tight">
                  TAMIM <span className="text-emerald-400">MEDICAL</span> AGENCY
                </h3>
                <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                  Belaganj, Bihar 804403
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Your trusted partner for 100% genuine prescription medicines, cold-chain insulins, pediatric care, surgical dressings, and health monitoring devices in Belaganj.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>DL No: <strong className="text-slate-200">{BUSINESS_DETAILS.dlNumber}</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>GSTIN: <strong className="text-slate-200">{BUSINESS_DETAILS.gstNumber}</strong></span>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Home Page', path: '/' },
                { label: 'About Our Store', path: '/about' },
                { label: 'Services & Products', path: '/services' },
                { label: 'Live Stock Checker', path: '/services#stock' },
                { label: 'Store Photo Gallery', path: '/gallery' },
                { label: 'Contact & Map Location', path: '/contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Contact & Hours
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_DETAILS.address}</span>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${BUSINESS_DETAILS.phone}`} className="hover:text-emerald-400 transition-colors font-medium">
                  {BUSINESS_DETAILS.phone}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-300">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${BUSINESS_DETAILS.whatsappFormatted}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors font-medium"
                >
                  WhatsApp: {BUSINESS_DETAILS.whatsapp}
                </a>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold mb-1">
                  <Clock className="w-3.5 h-3.5" /> Working Hours:
                </div>
                {BUSINESS_DETAILS.workingHours.map((wh, i) => (
                  <p key={i} className="flex justify-between">
                    <span>{wh.days}:</span>
                    <span className="text-slate-200 font-medium">{wh.time}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Column 4: Map & Directions */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Store Location
            </h4>
            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900 h-36 relative group">
              <iframe
                title="Tamim Medical Agency Google Map Location"
                src={BUSINESS_DETAILS.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-80 group-hover:opacity-100 transition-opacity"
              ></iframe>
            </div>
            <a
              href={BUSINESS_DETAILS.googleMapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 font-semibold group"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} TAMIM MEDICAL AGENCY. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveModal('disclaimer')}
              className="hover:text-slate-300 transition-colors"
            >
              Medical Disclaimer
            </button>
          </div>

          {/* Developed By WMIT mandatory credit */}
          <p className="flex items-center gap-1.5 text-slate-400 font-medium">
            Developed by{' '}
            <a
              href="https://main.webmakerit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-bold hover:underline inline-flex items-center gap-1"
            >
              WMIT
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>

      {/* Legal Content Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 text-slate-200 rounded-2xl p-6 border border-slate-800 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacy' && (
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Privacy Policy</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Tamim Medical Agency respects your health data privacy. Personal details, phone numbers, and prescription images shared for medicine orders are strictly used for verification and local delivery fulfillment only. We do not sell or share customer health records with third parties.
                </p>
              </div>
            )}

            {activeModal === 'terms' && (
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Terms & Conditions</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  All prescription drugs (Schedule H / X) require a valid registered medical practitioner memo before dispensation. Prices listed on the inventory checker are subject to manufacturer MRP updates and stock availability.
                </p>
              </div>
            )}

            {activeModal === 'disclaimer' && (
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Medical & Pharmacological Disclaimer</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  Information provided on this website is for educational and inventory checking purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician for health concerns.
                </p>
              </div>
            )}

            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl transition-colors"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
