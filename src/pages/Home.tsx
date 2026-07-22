import React from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, ArrowRight, ShieldCheck, ThermometerSnowflake, HeartPulse, Pill, Activity, Baby, Truck, CheckCircle2, Star, ChevronDown, Send, Sparkles, Clock, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';
import MedicineStockChecker from '../components/MedicineStockChecker';
import { BUSINESS_DETAILS, SERVICES_LIST, WHY_CHOOSE_US, CUSTOMER_REVIEWS, FAQS_LIST, HEALTH_TIPS } from '../data/pharmacyData';

interface ContextType {
  openWhatsAppOrderModal: (medName?: string) => void;
}

export const Home: React.FC = () => {
  const { openWhatsAppOrderModal } = useOutletContext<ContextType>();
  const [openFaqId, setOpenFaqId] = React.useState<string | null>('faq-1');

  return (
    <div className="space-y-16 lg:space-y-24 pb-12">
      <SEO
        title="Genuine Medicines & Healthcare Store in Belaganj, Bihar"
        description="Tamim Medical Agency provides 100% genuine medicines, cold-chain insulin storage, surgical supplies, and baby care items on Main Road, Belaganj. Order via WhatsApp now!"
      />

      {/* 1. HERO BANNER SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white min-h-[85vh] flex items-center pt-8 pb-16">
        {/* Background Overlay Image */}
        <div className="absolute inset-0 z-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=1800&q=80')" }}></div>

        {/* Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A8F6A1A] border border-[#0A8F6A33] text-[#0A8F6A] dark:text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-wider backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-[#0A8F6A]" />
                <span>Your Trusted Local Pharmacy</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Your Trusted Medical Store for <span className="text-[#0A8F6A]">Genuine Medicines</span> & Healthcare Needs
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Providing genuine medicines, surgical supplies, baby care, and personal care essentials at affordable prices. Experience health and wellness with Tamim Medical Agency.
              </p>

              {/* CTA Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => openWhatsAppOrderModal()}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0A8F6A] hover:bg-[#087858] text-white font-bold text-sm shadow-xl flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95"
                >
                  <MessageSquare className="w-5 h-5" />
                  WhatsApp Order
                </button>

                <a
                  href={BUSINESS_DETAILS.googleMapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border-2 border-white/20 backdrop-blur-md flex items-center justify-center gap-2.5 transition-all"
                >
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  Get Directions
                </a>

                <a
                  href={`tel:${BUSINESS_DETAILS.phone}`}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700/80 flex items-center justify-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-[#0A8F6A]" />
                  Call Store
                </a>
              </div>

              {/* Quick Key Badges / Stats */}
              <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-6 text-center lg:text-left">
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-white">100%</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Genuine Medicine</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-white">24/7</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Call Support</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-white">15+ Yrs</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Experience</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Quick Order Card */}
            <div className="lg:col-span-5">
              <div className="relative bg-white/10 dark:bg-slate-900/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/20 dark:border-slate-800 shadow-2xl space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Pill className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">Prescription Quick Dispatch</h2>
                      <p className="text-xs text-emerald-300">Upload prescription & get instant WhatsApp confirmation</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Upload doctor memo or prescription photo</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Instant pricing & dosage confirmation</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Same-day doorstep delivery across Belaganj</span>
                  </div>
                </div>

                <button
                  onClick={() => openWhatsAppOrderModal()}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Order Medicine via WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHORT ABOUT PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative">
            <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=800&q=80"
                alt="Tamim Medical Agency Store Front Belaganj"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-emerald-600 text-white p-4 rounded-2xl shadow-lg font-bold text-xs">
              <p className="text-xl font-extrabold">Established 2015</p>
              <p className="text-emerald-100">Serving Belaganj for 10+ Yrs</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              About Tamim Medical Agency
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Dedicated to Genuine Healthcare & Patient Well-being in Belaganj
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Located on Main Road, Belaganj, Bihar, <strong>TAMIM MEDICAL AGENCY</strong> is a licensed healthcare retailer and surgical supplier. We are committed to offering 100% genuine pharmaceutical drugs, cold-chain insulins, pediatric care products, and medical monitoring equipment.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Licensed Pharmacists
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                <ThermometerSnowflake className="w-4 h-4 text-emerald-600" /> Cold-Chain Refrigeration
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                <Truck className="w-4 h-4 text-emerald-600" /> Express Doorstep Delivery
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                <HeartPulse className="w-4 h-4 text-emerald-600" /> Diagnostic Devices
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs hover:bg-emerald-700 dark:hover:bg-emerald-400 transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES PREVIEW (Max 6) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Our Key Services
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Comprehensive Pharmacy & Healthcare Services
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Explore our main healthcare product lines and specialized medical agency offerings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/50 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  {service.id === 'prescription' && <Pill className="w-6 h-6" />}
                  {service.id === 'otc' && <HeartPulse className="w-6 h-6" />}
                  {service.id === 'cold-chain' && <ThermometerSnowflake className="w-6 h-6" />}
                  {service.id === 'health-devices' && <Activity className="w-6 h-6" />}
                  {service.id === 'baby-care' && <Baby className="w-6 h-6" />}
                  {service.id === 'surgical-supplies' && <ShieldCheck className="w-6 h-6" />}
                </div>

                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100/60 dark:bg-emerald-950 px-2 py-0.5 rounded">
                  {service.itemCount}
                </span>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 mb-2">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => openWhatsAppOrderModal(service.title)}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Order Category
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
          >
            <span>View All Services & Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 4. EXCLUSIVE FEATURE: MEDICINE STOCK SEARCH PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MedicineStockChecker onOrderClick={(medName) => openWhatsAppOrderModal(medName)} compact={true} />
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-slate-100 dark:bg-slate-900/60 py-16 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Why Choose Tamim Medical Agency
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              The Preferred Healthcare Store in Belaganj
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Our core guarantees that make us the first choice for thousands of local families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. REVIEWS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Customer Feedback
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Trusted by Belaganj Residents & Physicians
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CUSTOMER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{rev.name}</h3>
                  <p className="text-xs text-slate-500">{rev.location}</p>
                </div>
                <div className="flex items-center text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 italic">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Got Questions? We Have Answers
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS_LIST.map((faq) => (
            <div
              key={faq.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                className="w-full p-4 sm:p-5 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between gap-4"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-emerald-600 transition-transform ${openFaqId === faq.id ? 'rotate-180' : ''}`} />
              </button>
              {openFaqId === faq.id && (
                <div className="px-4 pb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 8. HEALTH TIPS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Health & Wellness Advice
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Pharmacist Health Guidelines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HEALTH_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col"
            >
              <div className="h-40 overflow-hidden">
                <img src={tip.imageUrl} alt={tip.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                    {tip.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2 leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
                    {tip.excerpt}
                  </p>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>{tip.date}</span>
                  <span>{tip.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CTA BANNER & NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Emergency Medicine Needs?
            </span>
            <h2 className="text-2xl sm:text-4xl font-black">
              Order Your Prescriptions via WhatsApp Right Now
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100">
              Get 100% genuine medicines delivered directly to your doorstep in Belaganj, Bihar.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={() => openWhatsAppOrderModal()}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-slate-900 font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              WhatsApp Order Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
